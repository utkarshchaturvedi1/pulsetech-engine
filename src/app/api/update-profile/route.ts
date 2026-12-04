import { NextRequest, NextResponse } from "next/server";
import { BusinessProfile } from "../../../types/business";
import { sanitizeDemoId } from "../../../lib/demoRepository";
import {
  buildOwnerUpdateReply,
  summarizeOwnerProfileChanges,
} from "../../../lib/ownerProfileUpdate";
import {
  commitSharedProfile,
  loadSharedProfile,
  ProfileUpdateConflict,
} from "../../../lib/sharedProfileStore";
import { applyOwnerFeedbackToProfile } from "../../../lib/updateBusinessProfile";
import { removeSavedProfileEntry } from "../../../lib/savedProfileEntries";
import { authorizeProfileAccess } from "../../../lib/authorizeProfileAccess";

function isBusinessProfile(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const profile = value as Record<string, unknown>;
  return (
    typeof profile.businessName === "string" &&
    typeof profile.website === "string" &&
    typeof profile.systemPrompt === "string"
  );
}

export async function POST(request: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "Update service is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const demoId = sanitizeDemoId(
      typeof body.demoId === "string" ? body.demoId : ""
    );
    const feedback =
      typeof body.feedback === "string" ? body.feedback.trim() : "";
    const clientProfile = body.business;

    if (!demoId) {
      return NextResponse.json(
        { error: "A valid demoId is required." },
        { status: 400 }
      );
    }

    if (!feedback) {
      return NextResponse.json(
        { error: "Feedback is required." },
        { status: 400 }
      );
    }

    const access = await authorizeProfileAccess(demoId, "write");
    if (!access.allowed) return NextResponse.json({ error: access.error }, { status: access.status });
    const stored = await loadSharedProfile(demoId);
    const base = stored?.profile;
    if (!base) {
      if (!isBusinessProfile(clientProfile)) {
        return NextResponse.json(
          { error: "A valid business profile is required." },
          { status: 400 }
        );
      }
    }

    const current = base || (clientProfile as BusinessProfile);
    const result = await applyOwnerFeedbackToProfile(current, feedback);
    if (result.needsConfirmation) {
      return NextResponse.json({ profile: current, reply: result.reply, changes: [], persisted: false });
    }
    const commit = await commitSharedProfile(demoId, result.profile, stored ? stored.durableVersion || "" : undefined);
    const changes = summarizeOwnerProfileChanges(current, commit.demo.profile);
    const reply = commit.persisted
      ? result.reply || buildOwnerUpdateReply(changes, true)
      : buildOwnerUpdateReply(changes, false);

    return NextResponse.json({
      profile: commit.demo.profile,
      reply,
      changes,
      persisted: commit.persisted,
      durable: commit.durable,
      backend: commit.backend,
      demoId: commit.demo.id,
    });
  } catch (error) {
    if (error instanceof ProfileUpdateConflict) {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }
    console.error("POST /api/update-profile failed:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to update the business profile.",
      },
      { status: 500 }
    );
  }
}

/** Remove one saved entry using the same access and version checks as Peter. */
export async function PATCH(request: NextRequest) {
  try {
    const { demoId, field, key } = await request.json();
    const id = sanitizeDemoId(typeof demoId === "string" ? demoId : "");
    if (!id) return NextResponse.json({ error: "A valid demo ID is required." }, { status: 400 });
    const access = await authorizeProfileAccess(id, "write");
    if (!access.allowed) return NextResponse.json({ error: access.error }, { status: access.status });
    const stored = await loadSharedProfile(id);
    if (!stored) return NextResponse.json({ error: "The saved business profile was not found." }, { status: 404 });
    const profile = removeSavedProfileEntry(stored.profile, field, key);
    if (!profile) return NextResponse.json({ error: "This entry has changed. Reload to see the latest profile." }, { status: 409 });
    const commit = await commitSharedProfile(id, profile, stored.durableVersion || "");
    if (!commit.persisted) return NextResponse.json({ error: "The removal could not be saved. Please try again." }, { status: 503 });
    return NextResponse.json({ profile: commit.demo.profile });
  } catch (error) {
    if (error instanceof ProfileUpdateConflict) {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }
    console.error("Unable to remove saved profile entry", error);
    return NextResponse.json({ error: "Unable to remove this entry." }, { status: 500 });
  }
}

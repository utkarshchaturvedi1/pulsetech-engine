"use client";

import { useRef, useState } from "react";
import type { BusinessProfile } from "../types/business";
import { savedProfileEntries, type SavedProfileEntry } from "../lib/savedProfileEntries";

export default function PeterSavedProfile({ profile, demoId, onSaved }: {
  profile: BusinessProfile;
  demoId: string;
  onSaved: (profile: BusinessProfile) => void;
}) {
  const [selection, setSelection] = useState<SavedProfileEntry | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const [hasMore, setHasMore] = useState(true);
  const entries = savedProfileEntries(profile);
  const groups = new Map<string, SavedProfileEntry[]>();
  for (const entry of entries) {
    const group = groups.get(entry.label) ?? [];
    group.push(entry);
    groups.set(entry.label, group);
  }

  async function remove() {
    if (!selection || busy) return;
    setBusy(true);
    setError("");
    setStatus("");
    try {
      const response = await fetch("/api/update-profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ demoId, field: selection.field, key: selection.key }),
      });
      const result = await response.json();
      if (!response.ok || !result.profile) throw new Error(result.error || "The entry could not be removed.");
      onSaved(result.profile);
      setSelection(null);
      setStatus("Entry removed.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "The entry could not be removed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <details id="saved-with-peter" open className="mb-4 mt-4 scroll-mt-4 rounded-xl border border-slate-200 bg-white text-sm text-slate-900">
      <summary className="cursor-pointer px-4 py-3 font-semibold">Saved with Peter</summary>
      {(status || error || selection) && <div className="border-t border-slate-100 px-4 pt-3">
        {status && <p role="status" className="mb-2 text-emerald-700">{status}</p>}
        {error && <p role="alert" className="mb-2 text-red-700">{error}</p>}
        {selection && (
          <div className="mb-4 rounded-lg border border-amber-300 p-3">
            <p className="font-semibold">Remove this saved entry?</p>
            <p className="my-2 whitespace-pre-wrap break-words">{selection.text}</p>
            {selection.field.startsWith("leadNotification") && <p className="mb-2">The customer demo may require a replacement alert destination before accepting messages.</p>}
            <button type="button" disabled={busy} onClick={remove} className="mr-4 font-semibold text-red-700 underline">{busy ? "Removing…" : "Confirm removal"}</button>
            <button type="button" disabled={busy} onClick={() => setSelection(null)} className="underline">Cancel</button>
          </div>
        )}
      </div>}
      <div ref={listRef} className="max-h-80 overflow-y-auto border-t border-slate-100 p-4"
        onScroll={({ currentTarget }) => setHasMore(currentTarget.scrollTop + currentTarget.clientHeight < currentTarget.scrollHeight - 2)}>
        <p className="mb-3 font-semibold">{profile.businessName} · {profile.website}</p>
        {!profile.leadNotificationEmail && <p>Lead-alert email isn’t set.</p>}
        {!profile.leadNotificationPhone && <p>Lead-alert mobile isn’t set.</p>}
        {[...groups].map(([label, items]) => (
          <section key={label} className="mb-3">
            <h2 className="font-semibold">{label}</h2>
            <ul>
              {items.map((entry) => (
                <li key={entry.key} className="flex items-start justify-between gap-3 border-b border-slate-100 py-2">
                  <span className="min-w-0 whitespace-pre-wrap break-words">{entry.text}</span>
                  <button type="button" disabled={busy} onClick={() => { setSelection(entry); setStatus(""); setError(""); }}
                    aria-label={`Remove ${entry.label}: ${entry.key}`} className="shrink-0 text-red-700 underline">Remove</button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {hasMore && <div className="flex justify-center border-t border-slate-100 py-2">
        <button type="button" className="rounded-full px-3 py-2 font-semibold text-blue-700 hover:bg-blue-50"
          onClick={() => {
            const list = listRef.current;
            if (!list) return;
            list.scrollTop += Math.max(1, list.clientHeight - 28);
            setHasMore(list.scrollTop + list.clientHeight < list.scrollHeight - 2);
          }}>
          <span aria-hidden="true">↓</span> Scroll for more
        </button>
      </div>}
    </details>
  );
}

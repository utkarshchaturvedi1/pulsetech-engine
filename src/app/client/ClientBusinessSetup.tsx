"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ClientBusinessSetup() {
  const router = useRouter();
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [needsLogin, setNeedsLogin] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setNeedsLogin(false);

    try {
      const analysisResponse = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ website: website.trim() }),
      });
      const analysis = await analysisResponse.json().catch(() => ({}));
      if (!analysisResponse.ok || typeof analysis.id !== "string") {
        setMessage(
          typeof analysis.error === "string"
            ? analysis.error
            : "We couldn’t prepare your business profile. Check the website and try again."
        );
        return;
      }

      const claimResponse = await fetch("/api/client/claim-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ demoId: analysis.id }),
      });
      const claim = await claimResponse.json().catch(() => ({}));
      if (!claimResponse.ok) {
        setNeedsLogin(claimResponse.status === 401);
        setMessage(
          typeof claim.error === "string"
            ? claim.error
            : "Your profile was prepared, but we couldn’t connect it to your account. Please try again."
        );
        return;
      }

      router.push(`/demo/${encodeURIComponent(analysis.id)}`);
    } catch {
      setMessage("We couldn’t reach PulseTech just now. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-7 border-t border-slate-200 pt-6">
      <h2 className="text-lg font-semibold text-slate-950">Create your company assistant</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
        Enter your company website. We’ll prepare your personalized setup, then you can try the web chat and inbound voice assistant before choosing a plan.
      </p>
      <form onSubmit={submit} className="mt-5 max-w-xl space-y-4">
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-slate-800" htmlFor="client-business-website">
            Company website
          </label>
          <input
            id="client-business-website"
            name="website"
            type="text"
            autoComplete="url"
            required
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
            placeholder="yourcompany.com"
          />
        </div>
        <button
          disabled={busy}
          className="pt-portal-button inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 font-semibold transition disabled:cursor-wait disabled:opacity-60"
          type="submit"
        >
          {busy ? "Preparing your assistant…" : "Create and test my assistant"}
        </button>
        {message && (
          <div role="alert" className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm leading-6 text-slate-700">
            <p>{message}</p>
            {needsLogin && (
              <Link href="/login?next=%2Fclient" className="mt-2 inline-block font-semibold text-blue-700 underline">
                Sign in again
              </Link>
            )}
          </div>
        )}
      </form>
    </div>
  );
}

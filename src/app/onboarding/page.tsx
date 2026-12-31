"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const MODULES = [
  { slug: "after-hours-calls", label: "Module 01 · After-Hours & Busy-Line Call Answering" },
  { slug: "instant-lead-response", label: "Module 02 · Instant Website Lead Concierge & Owner Bridge" },
  { slug: "quote-revival", label: "Module 03 · Unclosed Quotes & Unpaid Invoice Revival" },
  { slug: "google-reviews-and-maps", label: "Module 04 · Google Reviews & Local Map Ranking Management" },
  { slug: "mobile-booking-page", label: "Module 05 · Hosted High-Converting Mobile Booking Page" },
];

function OnboardingFormContent() {
  const searchParams = useSearchParams();
  const paymentId = searchParams.get("payment_id") || searchParams.get("subscription_id") || "";
  const paymentStatus = searchParams.get("status") || "";

  const rawModules = searchParams.get("modules");
  const initialSelected = rawModules
    ? rawModules.split(",").map((s) => s.trim()).filter(Boolean)
    : ["after-hours-calls"];

  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(initialSelected);
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  // Block direct unauthenticated access if no Dodo payment_id is present
  if (!paymentId || (paymentStatus && paymentStatus !== "succeeded" && paymentStatus !== "active")) {
    return (
      <div className="max-w-xl mx-auto my-20 bg-[#0F172A] border border-slate-800 rounded-2xl p-10 text-center space-y-5">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400">
          Active Subscription Required
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          Complete Checkout to Unlock Client Onboarding
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          This intake portal unlocks automatically right after your Dodo Payments checkout completes. Select your module or custom stack first to generate your verified deployment pass.
        </p>
        <div className="pt-3">
          <Link
            href="/#bundles"
            className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition"
          >
            Select Your Module or Stack →
          </Link>
        </div>
      </div>
    );
  }

  const toggleModule = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    setFiles(Array.from(e.target.files));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const formData = new FormData(e.currentTarget);
      const selectedLabels = MODULES.filter((m) => selectedSlugs.includes(m.slug)).map((m) => m.label);
      formData.set("selectedModules", selectedLabels.join(" | ") || selectedSlugs.join(", "));
      formData.set("paymentId", paymentId);

      formData.delete("attachments");
      files.forEach((file) => {
        formData.append("attachments", file);
      });

      const res = await fetch("/api/onboarding", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Could not submit intake brief.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Submission failed.");
    }
  };

  if (status === "success") {
    return (
      <div className="max-w-2xl mx-auto my-16 bg-[#0F172A] border border-emerald-500/40 rounded-2xl p-10 text-center space-y-5">
        <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto text-xl font-bold">
          ✓
        </div>
        <h1 className="text-3xl font-extrabold text-white">48-Hour Build Kickoff Confirmed</h1>
        <p className="text-slate-300 leading-relaxed">
          Payment Reference <span className="font-mono text-emerald-400">{paymentId}</span> verified. Our engineering team is provisioning your infrastructure now and will send your live confirmation within 48 hours.
        </p>
        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition"
          >
            ← Return to PulseTech Labs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto my-12 bg-[#0F172A] border border-slate-800 rounded-2xl p-8 sm:p-10 shadow-2xl">
      <div className="border-b border-slate-800 pb-6 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400">
            Verified Payment · 48-Hour Deployment
          </span>
          <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
            Ref: {paymentId}
          </span>
        </div>
        <h1 className="text-3xl font-extrabold text-white mt-3">
          Configure Your Revenue Protection Infrastructure
        </h1>
        <p className="text-sm text-slate-400 mt-2">
          Confirm your active modules and share your routing instructions below. Zero software installation or CRM login access needed.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-200 mb-3">
            1. Confirm Active Modules
          </label>
          <div className="space-y-2.5">
            {MODULES.map((mod) => {
              const checked = selectedSlugs.includes(mod.slug);
              return (
                <label
                  key={mod.slug}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
                    checked
                      ? "bg-slate-900 border-emerald-500/70 text-white"
                      : "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleModule(mod.slug)}
                    className="w-4 h-4 accent-emerald-500 rounded"
                  />
                  <span className="text-sm font-medium">{mod.label}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Business Name *
            </label>
            <input
              name="businessName"
              required
              placeholder="e.g., Apex Heating & Plumbing"
              className="w-full px-4 py-3 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Website URL *
            </label>
            <input
              name="websiteUrl"
              required
              placeholder="e.g., https://apexheating.com"
              className="w-full px-4 py-3 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Owner Alert Email *
            </label>
            <input
              name="ownerEmail"
              type="email"
              required
              placeholder="owner@company.com"
              className="w-full px-4 py-3 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Main Business Line &amp; Escalation Mobile *
            </label>
            <input
              name="phoneNumbers"
              required
              placeholder="Main: +1 555-0100 | Escalation: +1 555-0199"
              className="w-full px-4 py-3 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Service Areas, Dispatch Fee, Business Hours &amp; Routing Rules *
          </label>
          <textarea
            name="routingRules"
            rows={4}
            required
            placeholder="Share your zip/postcodes served, standard call-out/dispatch fee, after-hours schedule, and Google Business Profile link..."
            className="w-full px-4 py-3 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Upload Files (Unclosed Quotes CSV, Price List, Company Logo — Multiple Allowed)
          </label>
          <input
            type="file"
            multiple
            onChange={handleFileChange}
            className="w-full px-4 py-3 rounded-lg bg-slate-950 border border-dashed border-slate-700 text-sm text-slate-300 file:mr-4 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-emerald-500/20 file:text-emerald-300 hover:file:bg-emerald-500/30"
          />
          {files.length > 0 && (
            <p className="text-xs text-emerald-400 mt-2">
              Attached ({files.length}): {files.map((f) => f.name).join(", ")}
            </p>
          )}
        </div>

        {status === "error" && (
          <div className="p-3.5 rounded-lg bg-red-950/60 border border-red-500/50 text-sm text-red-300">
            {errorMessage} — Or email your brief directly to{" "}
            <a href="mailto:contact@pulsetechlabs.com" className="underline font-semibold">
              contact@pulsetechlabs.com
            </a>
            .
          </div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full py-4 rounded-xl bg-emerald-400 hover:bg-emerald-300 disabled:opacity-60 text-slate-950 font-extrabold text-base transition shadow-lg"
        >
          {status === "submitting" ? "Verifying Payment & Submitting..." : "Launch My 48-Hour Build →"}
        </button>
      </form>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-[#0B1120] text-white px-4 py-8">
      <div className="max-w-3xl mx-auto flex items-center justify-between">
        <Link href="/">
          <img
            src="/branding/pulsetech-logo-color.svg"
            alt="PulseTech Labs"
            className="h-12 w-auto brightness-0 invert"
          />
        </Link>
        <span className="text-xs font-mono text-slate-400">CLIENT INTAKE PORTAL</span>
      </div>

      <Suspense fallback={<div className="text-center text-slate-400 my-20">Verifying session...</div>}>
        <OnboardingFormContent />
      </Suspense>
    </main>
  );
}

import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import { REVENUE_MODULES } from "../../../data/revenueOfferings";

const landingSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export function generateStaticParams() {
  return REVENUE_MODULES.map((mod) => ({ slug: mod.slug }));
}

export default async function ModuleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mod = REVENUE_MODULES.find((m) => m.slug === slug);

  if (!mod) {
    notFound();
  }

  return (
    <div className={`${landingSans.className} min-h-screen bg-[#FAFAFA] text-slate-900 antialiased`}>
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/branding/pulsetech-logo-color.svg"
              alt="PulseTech Labs"
              className="h-14 w-auto"
            />
          </Link>
          <Link
            href="/#modules"
            className="text-sm font-semibold text-slate-600 hover:text-[#0B1120] transition"
          >
            ← All Revenue Modules
          </Link>
        </div>
      </header>

      {/* OBSIDIAN HERO */}
      <section className="bg-[#0B1120] text-white py-16 lg:py-20 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-block px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-semibold uppercase">
              {mod.code} · {mod.tagline}
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {mod.name}
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">{mod.summary}</p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={mod.checkoutUrl}
                className="px-7 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-md transition shadow-lg"
              >
                Activate {mod.name} — {mod.price} →
              </a>
              <span className="text-xs text-slate-400">
                90-Day Turnkey Sprint · Live in 48 Hours · Zero Logins
              </span>
            </div>
          </div>

          {/* BEFORE VS AFTER VISUAL ARCHITECTURE CARD */}
          <div className="lg:col-span-5 bg-[#0F172A] border border-slate-700 rounded-xl p-6 space-y-5">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-3">
              Operational Architecture Comparison
            </div>
            <div className="p-4 rounded-lg bg-rose-950/30 border border-rose-900/50">
              <div className="text-xs font-bold text-rose-400 uppercase mb-1">
                Without PulseTech (Current Leak)
              </div>
              <div className="text-xs text-slate-300 font-mono leading-relaxed">
                {mod.withoutPulseTech}
              </div>
            </div>
            <div className="p-4 rounded-lg bg-emerald-950/30 border border-emerald-800/60">
              <div className="text-xs font-bold text-emerald-400 uppercase mb-1">
                With PulseTech (Behind The Scenes)
              </div>
              <div className="text-xs text-slate-200 font-mono leading-relaxed">
                {mod.withPulseTech}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU DO VS WHAT WE DO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-8">
            <span className="text-xs font-mono font-bold uppercase text-slate-500">
              Your Total Effort
            </span>
            <h2 className="text-2xl font-bold text-[#0B1120] mt-1 mb-4">
              What You Do (Under 10 Minutes)
            </h2>
            <ul className="space-y-3.5 text-sm text-slate-700 leading-relaxed">
              {mod.clientEffort.map((step, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-[#0B1120]">0{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-8">
            <span className="text-xs font-mono font-bold uppercase text-emerald-700">
              Our Infrastructure Execution
            </span>
            <h2 className="text-2xl font-bold text-[#0B1120] mt-1 mb-4">
              What PulseTech Does Behind the Scenes
            </h2>
            <ul className="space-y-3.5 text-sm text-slate-700 leading-relaxed">
              {mod.ourExecution.map((step, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* WEEKLY DELIVERABLES & DIRECT CLOSE CTA */}
        <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono font-bold uppercase text-emerald-700">
              Included Every Week
            </span>
            <h3 className="text-2xl font-bold text-[#0B1120]">
              What Lands in Your Inbox &amp; Phone
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 pt-1">
              {mod.weeklyDeliverables.map((deliv, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>{deliv}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full lg:w-auto bg-[#0B1120] text-white rounded-xl p-7 text-center space-y-4 shrink-0">
            <div className="text-xs uppercase tracking-wider text-slate-400">
              Flat 90-Day Turnkey Sprint
            </div>
            <div className="text-4xl font-extrabold text-emerald-400 tabular-nums">
              {mod.price}
            </div>
            <a
              href={mod.checkoutUrl}
              className="block w-full px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-md transition"
            >
              Proceed to Checkout →
            </a>
            <div className="text-[11px] text-slate-400">
              Zero recurring SaaS fees · Deployed in 48 hrs
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

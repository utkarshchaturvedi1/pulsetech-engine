"use client";

import React, { useState } from "react";
import Link from "next/link";
import { REVENUE_MODULES } from "../../data/revenueOfferings";

const SINGLE_CHECKOUT_URLS: Record<string, string> = {
  "after-hours-calls": "https://checkout.dodopayments.com/buy/pdt_0Nv7h8hwmPHaj7QHnsmWh?quantity=1",
  "instant-lead-response": "https://checkout.dodopayments.com/buy/pdt_0Nv7hU4IeInUA0f4gYsHJ?quantity=1",
  "quote-revival": "https://checkout.dodopayments.com/buy/pdt_0Nv7iP43yMHlDtJMXVogn?quantity=1",
  "google-reviews-and-maps": "https://checkout.dodopayments.com/buy/pdt_0Nv7ibkfP99L29v3820YC?quantity=1",
  "mobile-booking-page": "https://checkout.dodopayments.com/buy/pdt_0Nv7inUfjsopkMGYTVQex?quantity=1",
};

const STACK_TIERS: Record<number, { discount: number; price: number; baseUrl: string }> = {
  2: { discount: 5, price: 925, baseUrl: "https://checkout.dodopayments.com/buy/pdt_0Nv7n95uprGDM0D3euP4i?quantity=1" },
  3: { discount: 15, price: 1242, baseUrl: "https://checkout.dodopayments.com/buy/pdt_0Nv7nKhjVk4hdtdM7K8gl?quantity=1" },
  4: { discount: 22, price: 1519, baseUrl: "https://checkout.dodopayments.com/buy/pdt_0Nv7nW3ApCrdzZxLrv8NE?quantity=1" },
  5: { discount: 28, price: 1753, baseUrl: "https://checkout.dodopayments.com/buy/pdt_0Nv7oPFW8WoJRKW8De1tA?quantity=1" },
};

function BrandLogo({ dark = false }: { dark?: boolean }) {
  return (
    <img
      src="/branding/pulsetech-logo-color.svg"
      alt="PulseTech Labs"
      className={`h-14 w-auto ${dark ? "brightness-0 invert" : ""}`}
    />
  );
}

export default function LandingPage() {
  const [jobValue, setJobValue] = useState<number>(650);
  const [missedLeads, setMissedLeads] = useState<number>(12);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    "after-hours-calls",
    "instant-lead-response",
    "google-reviews-and-maps",
  ]);

  const monthlyRecovered = Math.round(jobValue * missedLeads * 0.35);
  const annualRecovery = monthlyRecovered * 12;

  const toggleModule = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const count = selectedSlugs.length;
  const singleUrl =
    count === 1
      ? SINGLE_CHECKOUT_URLS[selectedSlugs[0]] ||
        REVENUE_MODULES.find((m) => m.slug === selectedSlugs[0])?.checkoutUrl ||
        ""
      : "";

  const activeTier =
    count === 1
      ? { discount: 0, price: 487, baseUrl: singleUrl }
      : STACK_TIERS[count];

  const retailMonthly = count * 487;
  const savings = activeTier ? retailMonthly - activeTier.price : 0;
  const joinedSlugs = selectedSlugs.join(",");
  const onboardingUrl = `https://pulsetechlabs.com{encodeURIComponent(joinedSlugs)}`;
  const checkoutHref =
    activeTier && activeTier.baseUrl
      ? `${activeTier.baseUrl}&metadata_selected_modules=${encodeURIComponent(joinedSlugs)}&redirect_url=${encodeURIComponent(onboardingUrl)}`
      : "#bundles";

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 antialiased selection:bg-emerald-600 selection:text-white">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/">
            <BrandLogo />
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#modules" className="hover:text-[#0B1120] transition">Monthly Modules ($487)</a>
            <a href="#bundles" className="hover:text-[#0B1120] transition">Custom Stack (Up to 28% Off)</a>
            <a href="#calculator" className="hover:text-[#0B1120] transition">Leak Calculator</a>
            <a href="#how-we-work" className="hover:text-[#0B1120] transition">48-Hour Setup</a>
          </nav>
          <a
            href="#bundles"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1120] hover:bg-slate-800 rounded-md transition shadow-sm"
          >
            Build Your Stack →
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-[#0B1120] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-700 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Done-For-You Revenue Protection · US, UK, Canada &amp; Australia
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Plug Missed Calls, Slow Web Leads &amp; Unclosed Quotes Without New Software.
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              Zero logins and zero CRM changes. We operate behind the scenes on our cloud infrastructure to answer nights/weekend calls, reply to web leads in under 15 seconds, revive stale quotes, and grow your Google reviews.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#bundles"
                className="inline-flex items-center justify-center px-7 py-4 text-base font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-md transition"
              >
                Build Custom Stack (Save Up to 28%)
              </a>
              <a
                href="#modules"
                className="inline-flex items-center justify-center px-7 py-4 text-base font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-md transition"
              >
                Explore $487/mo Modules
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Standalone Modules */}
      <section id="modules" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
            Month-to-Month Protection · Cancel Anytime
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1120]">
            Start With One Fix at $487/Month.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {REVENUE_MODULES.map((mod) => (
            <div
              key={mod.slug}
              className="bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between hover:border-[#0B1120] transition shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-semibold uppercase px-2.5 py-1 rounded bg-slate-100 text-slate-700">
                    {mod.code}
                  </span>
                  <span className="text-xl font-extrabold text-[#0B1120] tabular-nums">
                    {mod.price} <span className="text-xs font-normal text-slate-500">{mod.billingNote}</span>
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#0B1120] mb-2">{mod.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{mod.summary}</p>
                <ul className="space-y-2 text-sm text-slate-700 border-t border-slate-100 pt-4 mb-6">
                  {mod.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={`/modules/${mod.slug}`}
                className="w-full inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-[#0B1120] bg-slate-100 hover:bg-[#0B1120] hover:text-white rounded-md transition"
              >
                See Details &amp; Activate →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Fixed Revenue Leak Calculator */}
      <section id="calculator" className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
              Revenue Leak Calculator
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1120]">
              Estimate Your Monthly Recovered Cash Flow
            </h2>
          </div>

          <div className="bg-[#FAFAFA] border border-slate-200 rounded-2xl p-8 grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-6">
              <div>
                <div className="flex justify-between text-sm font-semibold text-[#0B1120] mb-2">
                  <label htmlFor="jobValue">Average Ticket / Job Value</label>
                  <span className="font-mono text-emerald-700 tabular-nums">${jobValue.toLocaleString()}</span>
                </div>
                <input
                  id="jobValue"
                  type="range"
                  min={150}
                  max={3500}
                  step={50}
                  value={jobValue}
                  onChange={(e) => setJobValue(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold text-[#0B1120] mb-2">
                  <label htmlFor="missedLeads">Missed Calls &amp; Stale Leads / Month</label>
                  <span className="font-mono text-emerald-700 tabular-nums">{missedLeads} inquiries</span>
                </div>
                <input
                  id="missedLeads"
                  type="range"
                  min={3}
                  max={60}
                  step={1}
                  value={missedLeads}
                  onChange={(e) => setMissedLeads(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="md:col-span-5 bg-[#0B1120] text-white rounded-xl p-6 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Conservative 35% Recovery
              </div>
              <div className="text-4xl font-extrabold tabular-nums">
                ${monthlyRecovered.toLocaleString()} <span className="text-sm font-normal text-slate-400">/ mo</span>
              </div>
              <div className="text-sm text-slate-300 border-t border-slate-800 pt-3 flex justify-between">
                <span>Annualized Recovery:</span>
                <span className="font-mono font-bold text-emerald-400">${annualRecovery.toLocaleString()}</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Closing just 1 extra job a month pays for your $487/mo protection module.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fixed Custom Stack Builder */}
      <section id="bundles" className="py-20 bg-[#0B1120] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">
              Custom Multi-Module Stack · Save Up To 28%
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Combine Modules &amp; Unlock Automatic Stack Pricing
            </h2>
            <p className="mt-3 text-slate-300">
              Pick 2 modules for 5% off ($925/mo), 3 for 15% off ($1,242/mo), 4 for 22% off ($1,519/mo), or all 5 for 28% off ($1,753/mo).
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-3">
              {REVENUE_MODULES.map((mod) => {
                const isChecked = selectedSlugs.includes(mod.slug);
                return (
                  <button
                    key={mod.slug}
                    type="button"
                    onClick={() => toggleModule(mod.slug)}
                    className={`w-full text-left p-5 rounded-xl border transition flex items-start justify-between gap-4 ${
                      isChecked
                        ? "bg-[#0F172A] border-emerald-500 shadow-lg shadow-emerald-950/20"
                        : "bg-[#0F172A]/60 border-slate-800 hover:border-slate-600"
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center text-xs font-bold border ${
                          isChecked
                            ? "bg-emerald-500 border-emerald-500 text-slate-950"
                            : "border-slate-600 text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
                          {mod.code}
                        </div>
                        <div className="font-bold text-white text-base mt-0.5">{mod.name}</div>
                        <p className="text-xs text-slate-400 mt-1">{mod.summary}</p>
                      </div>
                    </div>
                    <span className="text-sm font-mono font-semibold text-slate-300 shrink-0">
                      $487/mo
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 bg-[#0F172A] border border-slate-800 rounded-2xl p-7 space-y-6 sticky top-28">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-300">
                  {count} {count === 1 ? "Module" : "Modules"} Selected
                </span>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  {activeTier && activeTier.discount > 0
                    ? `${activeTier.discount}% STACK DISCOUNT`
                    : "Add 1 more for 5% off"}
                </span>
              </div>

              <div>
                {activeTier && activeTier.discount > 0 && (
                  <div className="text-xs text-slate-400 line-through mb-1">
                    Standard Retail: ${retailMonthly.toLocaleString()}/mo
                  </div>
                )}
                <div className="text-4xl font-extrabold text-white tabular-nums">
                  ${activeTier ? activeTier.price.toLocaleString() : "0"}{" "}
                  <span className="text-sm font-normal text-slate-400">/ month</span>
                </div>
                {savings > 0 && (
                  <p className="text-xs text-emerald-400 font-medium mt-1.5">
                    You save ${savings.toLocaleString()}/mo (${(savings * 12).toLocaleString()}/yr)
                  </p>
                )}
              </div>

              <div className="grid grid-cols-4 gap-1.5 text-center text-[11px] font-mono">
                {[
                  { n: 2, pct: "5%" },
                  { n: 3, pct: "15%" },
                  { n: 4, pct: "22%" },
                  { n: 5, pct: "28%" },
                ].map((tier) => (
                  <div
                    key={tier.n}
                    className={`py-1.5 rounded border ${
                      count === tier.n
                        ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold"
                        : "bg-slate-900 border-slate-800 text-slate-500"
                    }`}
                  >
                    {tier.n} Mod · {tier.pct}
                  </div>
                ))}
              </div>

              {count > 0 ? (
                <a
                  href={checkoutHref}
                  className="w-full inline-flex items-center justify-center px-6 py-4 text-base font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition shadow-lg"
                >
                  Activate {count}-{count === 1 ? "Module" : "Module Stack"} (${activeTier?.price.toLocaleString()}/mo) →
                </a>
              ) : (
                <div className="w-full text-center px-6 py-4 text-sm font-semibold text-slate-400 bg-slate-900 border border-slate-800 rounded-lg">
                  Select at least 1 module on the left
                </div>
              )}

              <p className="text-[11px] text-slate-400 text-center">
                No long-term contracts · Cancel anytime · Redirects straight to your 48-hour intake brief
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Engagement Works */}
      <section id="how-we-work" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
            Zero-Install Protocol
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1120]">
            Live in 48 Hours Without Touching Your Existing Software.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <div className="font-mono text-xs font-bold text-emerald-700 mb-2">STEP 01 · 10 MINUTES</div>
            <h3 className="text-lg font-bold text-[#0B1120] mb-2">Choose Fix &amp; Share Rules</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Complete checkout and submit our short intake form with your service areas, dispatch fee, and owner alert phone/email.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <div className="font-mono text-xs font-bold text-emerald-700 mb-2">STEP 02 · 48 HOURS</div>
            <h3 className="text-lg font-bold text-[#0B1120] mb-2">Cloud Infrastructure Setup</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We build your inbound call routing, instant lead bridge, review workflows, or mobile booking page on our servers.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <div className="font-mono text-xs font-bold text-emerald-700 mb-2">STEP 03 · DAILY ALERTS</div>
            <h3 className="text-lg font-bold text-[#0B1120] mb-2">Receive Booked Jobs</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every answered call, instant callback, and revived estimate arrives directly in your inbox and phone.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-[#0B1120] text-slate-400 border-t border-slate-800 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <BrandLogo dark />
            <p className="text-xs text-slate-400 mt-3">
              Done-For-You Revenue Protection · US, UK, Canada &amp; Australia
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs font-medium">
            {REVENUE_MODULES.map((m) => (
              <Link key={m.slug} href={`/modules/${m.slug}`} className="hover:text-white transition">
                {m.name}
              </Link>
            ))}
            <Link href="/privacy" className="hover:text-white transition">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

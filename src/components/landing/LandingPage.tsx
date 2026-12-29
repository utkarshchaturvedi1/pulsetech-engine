"use client";

import React, { useState } from "react";
import Link from "next/link";
import { REVENUE_MODULES, EXECUTIVE_BUNDLES } from "../../data/revenueOfferings";

function PulseTechBrandMark({ dark = false }: { dark?: boolean }) {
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

  const monthlyRecovered = Math.round(jobValue * missedLeads * 0.35);
  const annualRecovery = monthlyRecovered * 12;

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 antialiased selection:bg-emerald-600 selection:text-white">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/">
            <PulseTechBrandMark />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#modules" className="hover:text-[#0B1120] transition">
              Monthly Modules ($487)
            </a>
            <a href="#bundles" className="hover:text-[#0B1120] transition">
              90-Day Executive Bundles
            </a>
            <a href="#calculator" className="hover:text-[#0B1120] transition">
              Leak Calculator
            </a>
            <a href="#how-we-work" className="hover:text-[#0B1120] transition">
              Zero-Install Protocol
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#modules"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1120] hover:bg-slate-800 rounded-md transition shadow-sm"
            >
              Select a Fix →
            </a>
          </div>
        </div>
      </header>

      <section className="bg-[#0B1120] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-700 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Done-For-You Revenue Engineering · US, UK, Canada &amp; Australia
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white">
                We Plug the Revenue Leaks Your Team Doesn’t Have Time to Chase.
              </h1>

              <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
                No new software to install. No dashboards to log into. PulseTech Labs operates behind the scenes on our own infrastructure to answer missed calls, trigger instant lead callbacks, revive unclosed quotes, and protect your local map rank.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a
                  href="#modules"
                  className="inline-flex items-center justify-center px-7 py-4 text-base font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-md transition shadow-lg shadow-emerald-950/50"
                >
                  Explore Monthly Fixes ($487/mo)
                </a>
                <a
                  href="#bundles"
                  className="inline-flex items-center justify-center px-7 py-4 text-base font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-md transition"
                >
                  View 90-Day Bundles
                </a>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-800/80 max-w-xl">
                <div>
                  <div className="text-2xl font-bold text-white tabular-nums">0 Logins</div>
                  <div className="text-xs text-slate-400 mt-1">100% Managed Behind the Scenes</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-emerald-400 tabular-nums">&lt; 15 Sec</div>
                  <div className="text-xs text-slate-400 mt-1">Inbound Lead &amp; Call Response</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white tabular-nums">48 Hours</div>
                  <div className="text-xs text-slate-400 mt-1">Full Carrier &amp; Workflow Deployment</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#0F172A] border border-slate-700/80 rounded-xl shadow-2xl overflow-hidden">
                <div className="px-5 py-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Live Revenue Shield Feed
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">INFRASTRUCTURE: ACTIVE</span>
                </div>

                <div className="p-5 space-y-4">
                  <div className="p-4 rounded-lg bg-slate-900/70 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-emerald-400">AFTER-HOURS CALL INTERCEPTED</span>
                      <span className="font-mono text-slate-400 tabular-nums">11:42 PM</span>
                    </div>
                    <p className="text-sm font-medium text-white">
                      Emergency Heating Repair · Main Line Forwarded
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Answered in 2 rings. Confirmed $95 dispatch fee, captured service address, and dispatched priority booking alert to owner.
                    </p>
                    <div className="pt-1 flex items-center justify-between text-[11px] font-mono text-emerald-400">
                      <span>STATUS: BOOKED (8:00 AM SLOT)</span>
                      <span>EST. VALUE: $680</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-slate-900/70 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-sky-400">INSTANT WEB-LEAD CALLBACK</span>
                      <span className="font-mono text-slate-400 tabular-nums">02:14 PM</span>
                    </div>
                    <p className="text-sm font-medium text-white">
                      Google Ads Form Submission · Burst Pipe
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Automated bridge connected caller to on-duty dispatch within 11 seconds before prospect clicked next ad.
                    </p>
                    <div className="pt-1 flex items-center justify-between text-[11px] font-mono text-sky-400">
                      <span>RESPONSE TIME: 11 SECONDS</span>
                      <span>EST. VALUE: $1,150</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-slate-900/70 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-amber-400">DEAD-QUOTE REVIVAL SPRINT</span>
                      <span className="font-mono text-slate-400 tabular-nums">BATCH #04</span>
                    </div>
                    <p className="text-sm font-medium text-white">
                      142 Unclosed Estimates (Past 9 Months)
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Compliant email + warm voice check-in completed. 9 homeowners requested re-scheduling this week.
                    </p>
                    <div className="pt-1 flex items-center justify-between text-[11px] font-mono text-amber-400">
                      <span>PIPELINE RECOVERED: 9 JOBS</span>
                      <span>EST. VALUE: $14,200</span>
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>
                    Client Software Installed: <strong className="text-white">None</strong>
                  </span>
                  <span>Carrier Compliant · US / UK / CA / AU</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>Built For High-Intent Operators:</span>
            <div className="flex flex-wrap items-center gap-6 text-slate-800">
              <span>HVAC &amp; Heating</span>
              <span className="text-slate-300">•</span>
              <span>Emergency Plumbing</span>
              <span className="text-slate-300">•</span>
              <span>Water &amp; Fire Restoration</span>
              <span className="text-slate-300">•</span>
              <span>Locksmith &amp; Electrical</span>
              <span className="text-slate-300">•</span>
              <span>Med-Spas &amp; Cosmetic Dental</span>
            </div>
          </div>
        </div>
      </div>

      <section id="modules" className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-3">
            Task-Wise Revenue Protection · Month-to-Month
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1120]">
            Fix Only What Is Broken. Cancel Anytime.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Start with the single bottleneck hurting your cash flow most. Every standalone module runs month-to-month at a flat <strong>$487/month</strong> with zero long-term contracts and 48-hour setup.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {REVENUE_MODULES.map((mod) => (
            <div
              key={mod.slug}
              className="bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between hover:border-[#0B1120] transition shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-100 text-slate-700">
                    {mod.code}
                  </span>
                  <span className="text-xl font-extrabold text-[#0B1120] tabular-nums">
                    {mod.price}{" "}
                    <span className="text-xs font-normal text-slate-500">{mod.billingNote}</span>
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#0B1120] mb-2.5">{mod.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{mod.summary}</p>
                <ul className="space-y-2.5 text-sm text-slate-700 border-t border-slate-100 pt-4 mb-6">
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
                See How It Works &amp; Activate →
              </Link>
            </div>
          ))}

          <div className="bg-slate-900 text-white border border-slate-800 rounded-xl p-7 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  Diagnostic
                </span>
                <span className="text-sm font-bold text-slate-300">COMPLIMENTARY</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2.5">
                Not Sure Where Your Biggest Leak Is?
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                We test your phone routing after 6 PM, audit your mobile booking speed, and benchmark your Google Map visibility against your top 3 local competitors.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-300 border-t border-slate-800 pt-4 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">→</span>
                  <span>Live after-hours call-routing test</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">→</span>
                  <span>Mobile ad-spend leak inspection</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">→</span>
                  <span>Exact recovery roadmap</span>
                </li>
              </ul>
            </div>
            <a
              href="#calculator"
              className="w-full inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-[#0B1120] bg-emerald-400 hover:bg-emerald-300 rounded-md transition"
            >
              Calculate Your Monthly Leak ↓
            </a>
          </div>
        </div>
      </section>

      <section id="calculator" className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
              Revenue Leak Diagnostic
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1120]">
              How Much Cash Flow Is Slipping Through the Cracks?
            </h2>
          </div>

          <div className="bg-[#FAFAFA] border border-slate-200 rounded-2xl p-8 sm:p-10 grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-7 space-y-7">
              <div>
                <div className="flex justify-between text-sm font-semibold text-[#0B1120] mb-2">
                  <label htmlFor="jobValue">Average Ticket / Job Value</label>
                  <span className="font-mono text-emerald-700 tabular-nums">
                    ${jobValue.toLocaleString()}
                  </span>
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
                <div className="flex justify-between text-xs text-slate-400 mt-1 tabular-nums">
                  <span>$150</span>
                  <span>$3,500+</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold text-[#0B1120] mb-2">
                  <label htmlFor="missedLeads">
                    Missed Calls, Slow Web Leads &amp; Unclosed Quotes / Month
                  </label>
                  <span className="font-mono text-emerald-700 tabular-nums">
                    {missedLeads} inquiries
                  </span>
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
                <div className="flex justify-between text-xs text-slate-400 mt-1 tabular-nums">
                  <span>3 / mo</span>
                  <span>60+ / mo</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 bg-[#0B1120] text-white rounded-xl p-7 space-y-5">
              <div>
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  Conservative 35% Monthly Recovery
                </div>
                <div className="text-4xl font-extrabold text-emerald-400 mt-1 tabular-nums">
                  ${monthlyRecovered.toLocaleString()}{" "}
                  <span className="text-sm font-normal text-slate-400">/ mo</span>
                </div>
              </div>
              <div className="border-t border-slate-800 pt-4 flex justify-between items-center text-sm">
                <span className="text-slate-400">Annualized Revenue Recovered:</span>
                <span className="font-mono font-bold text-white tabular-nums">
                  ${annualRecovery.toLocaleString()}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Recovering just 1 single job a month covers your $487/mo protection module.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="bundles" className="py-20 lg:py-28 bg-[#0B1120] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">
              Multi-Module Executive Packages · Save Up To 40%
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Full-Perimeter Protection. Prepaid 90-Day Discount.
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Need multiple leaks fixed at once? Instead of paying $487/mo per module separately, lock in a prepaid 90-day multi-module deployment and save up to $1,974.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {EXECUTIVE_BUNDLES.map((bundle) => (
              <div
                key={bundle.id}
                className={`bg-[#0F172A] rounded-2xl p-8 sm:p-10 flex flex-col justify-between ${
                  bundle.featured
                    ? "border-2 border-emerald-500 shadow-2xl shadow-emerald-950/30"
                    : "border border-slate-700"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span
                      className={`text-xs font-mono font-semibold uppercase tracking-wider px-3 py-1 rounded ${
                        bundle.featured
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      {bundle.badge}
                    </span>
                    <span className="text-xs font-semibold text-emerald-400">
                      {bundle.duration}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">{bundle.name}</h3>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span
                      className={`text-4xl sm:text-5xl font-extrabold tabular-nums ${
                        bundle.featured ? "text-emerald-400" : "text-white"
                      }`}
                    >
                      {bundle.price}
                    </span>
                    <span className="text-sm text-slate-400">{bundle.subtext}</span>
                  </div>
                  <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                    {bundle.description}
                  </p>

                  <div className="border-t border-slate-800 my-6 pt-6 space-y-3.5 text-sm text-slate-200">
                    {bundle.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="text-emerald-400 font-bold">✓</span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={bundle.checkoutUrl}
                  className={`w-full inline-flex items-center justify-center px-6 py-4 text-base font-bold rounded-md transition ${
                    bundle.featured
                      ? "text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg"
                      : "text-[#0B1120] bg-white hover:bg-slate-100"
                  }`}
                >
                  Activate {bundle.name.replace("The ", "")} ({bundle.price}) →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-we-work" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
            How Engagement Works
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1120]">
            Live in 48 Hours. Zero Technical Burden on Your Staff.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <div className="font-mono text-xs font-bold text-emerald-700 mb-2">
              STEP 01 · 10 MINUTES
            </div>
            <h3 className="text-lg font-bold text-[#0B1120] mb-2">
              Select Your Fix &amp; Share Rules
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Activate your chosen monthly module or 90-day bundle online. Reply to our 5-question intake brief with your service areas, dispatch fees, and escalation phone/email.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <div className="font-mono text-xs font-bold text-emerald-700 mb-2">
              STEP 02 · 48 HOURS
            </div>
            <h3 className="text-lg font-bold text-[#0B1120] mb-2">Behind-the-Scenes Build</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We configure your custom voice routing, callback webhooks, mobile landing page, or quote revival sequence on our servers—you install zero software.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <div className="font-mono text-xs font-bold text-emerald-700 mb-2">
              STEP 03 · DAILY EXECUTION
            </div>
            <h3 className="text-lg font-bold text-[#0B1120] mb-2">
              Receive Booked Jobs &amp; Alerts
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every answered call, instant callback, and revived quote lands directly in your inbox and phone with customer name, address, and urgency.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-[#0B1120] text-slate-400 border-t border-slate-800 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <PulseTechBrandMark dark />
            <p className="text-xs text-slate-400 mt-3">
              Done-For-You Revenue Protection &amp; Conversion Infrastructure · US, UK, Canada &amp; Australia
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs font-medium">
            {REVENUE_MODULES.map((m) => (
              <Link key={m.slug} href={`/modules/${m.slug}`} className="hover:text-white transition">
                {m.name}
              </Link>
            ))}
            <Link href="/privacy" className="hover:text-white transition">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

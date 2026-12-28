export interface RevenueModule {
  slug: string;
  code: string;
  name: string;
  price: string;
  billingNote: string;
  tagline: string;
  summary: string;
  highlights: string[];
  withoutPulseTech: string;
  withPulseTech: string;
  clientEffort: string[];
  ourExecution: string[];
  weeklyDeliverables: string[];
  checkoutUrl: string;
}

export interface ExecutiveBundle {
  id: string;
  badge: string;
  duration: string;
  name: string;
  price: string;
  subtext: string;
  description: string;
  features: string[];
  featured?: boolean;
  checkoutUrl: string;
}

// PASTE YOUR LIVE DODO PAYMENTS / PADDLE CHECKOUT URLS HERE
export const CHECKOUT_URLS = {
  afterHoursCalls: "https://pulsetechlabs.com",
  instantLeadResponse: "https://pulsetechlabs.com",
  quoteRevival: "https://pulsetechlabs.com",
  googleReviews: "https://pulsetechlabs.com",
  mobileBookingPage: "https://pulsetechlabs.com",
  bundle1: "https://pulsetechlabs.com",
  bundle2: "https://pulsetechlabs.com",
};

export const REVENUE_MODULES: RevenueModule[] = [
  {
    slug: "after-hours-calls",
    code: "Module 01",
    name: "After-Hours & Overflow Call Desk",
    price: "$487",
    billingNote: "/ month",
    tagline: "Zero-Install 24/7 Live Call Reception & Emergency Dispatch",
    summary:
      "Stop losing $800+ emergency jobs to voicemail after 5 PM, on weekends, or when your front desk is on another call.",
    highlights: [
      "Works via simple carrier conditional forwarding—keep your existing number",
      "Custom-trained live voice reception 24/7, nights & weekends",
      "Instant owner email & priority booking alerts with full call summary",
    ],
    withoutPulseTech: "4 Rings → Voicemail → Caller Hangs Up → Books Next Google Result",
    withPulseTech: "Unanswered Ring → Conditional Forward → 2-Ring Pickup → Instant Owner Alert",
    clientEffort: [
      "Complete a 5-minute intake brief with your service zip codes, trip/diagnostic fees, and emergency rules.",
      "Dial one carrier conditional forwarding code (*71 or equivalent) so daytime calls still ring your office first.",
      "Zero software logins, zero new apps, and zero staff retraining required.",
    ],
    ourExecution: [
      "We configure dedicated US, UK, Canada & Australia voice routing trained strictly on your pricing and policies.",
      "Every unanswered call is answered in your company name within 2 rings, qualified, and booked into your priority queue.",
      "Structured dispatch alerts hit your inbox and phone immediately while the customer is still engaged.",
    ],
    weeklyDeliverables: [
      "Real-time emergency booking alerts with caller name, phone, service address, and issue urgency",
      "Weekly executive call digest with transcripts and captured revenue summary",
      "Same-day policy or pricing updates whenever your availability changes",
    ],
    checkoutUrl: CHECKOUT_URLS.afterHoursCalls,
  },
  {
    slug: "instant-lead-response",
    code: "Module 02",
    name: "Instant Web-Lead & Missed-Call Callback",
    price: "$487",
    billingNote: "/ month",
    tagline: "Sub-15-Second Automated Voice Callback & Email Concierge",
    summary:
      "Website visitors and Google Ad clickers call your competitor if nobody responds within 5 minutes. We connect them in under 15 seconds.",
    highlights: [
      "Sub-15-second automated voice callback bridge on every form fill",
      "Immediate compliant email concierge confirmation & intake capture",
      "100% carrier compliant across US, UK, Canada & Australia",
    ],
    withoutPulseTech: "Web Form Submitted → Sits in Inbox 3 Hours → Lead Already Hired Competitor",
    withPulseTech: "Form Submitted → Instant Callback in < 15 Sec → Qualified & Booked Immediately",
    clientEffort: [
      "Share the email address or webhook where your current website forms send new inquiries.",
      "Confirm your standard opening greeting and callback hours.",
      "No changes to your existing website design or CRM required.",
    ],
    ourExecution: [
      "We connect a lightweight listener to your incoming web-lead notifications.",
      "Within 15 seconds of a submission or missed call, our system triggers an instant voice callback and personalized email follow-up.",
      "Qualified prospects are routed directly to your dispatch line or locked onto your schedule.",
    ],
    weeklyDeliverables: [
      "Sub-15-second response timestamp logs for every website inquiry",
      "Instant lead handoff alerts with confirmed contact details and job scope",
      "Weekly speed-to-lead and conversion summary",
    ],
    checkoutUrl: CHECKOUT_URLS.instantLeadResponse,
  },
  {
    slug: "quote-and-invoice-revival",
    code: "Module 03",
    name: "Dead-Quote & Unpaid Invoice Revival",
    price: "$487",
    billingNote: "/ month",
    tagline: "Done-For-You Pipeline & Receivables Recovery Engine",
    summary:
      "Turn unclosed estimates from the past 6–12 months and overdue customer balances into booked cash flow without hiring an office collector.",
    highlights: [
      "Multi-touch personalized email & warm voice check-in sequence",
      "Polite, brand-safe overdue invoice and deposit payment nudges",
      "Runs from a simple CSV export—no CRM login access needed",
    ],
    withoutPulseTech: "Unclosed Estimates Sit Forgotten → Thousands in Dormant Cash Left Uncollected",
    withPulseTech: "Clean CSV Export → Structured Email + Warm Voice Check-Ins → Booked Jobs & Paid Balances",
    clientEffort: [
      "Export a simple CSV spreadsheet of unclosed estimates (past 6–12 months) or overdue invoices.",
      "Approve our 3-message polite check-in script before launch.",
      "Handle the warm callbacks and incoming payments directly.",
    ],
    ourExecution: [
      "We segment your unclosed quotes and pending balances by ticket size and age.",
      "Our system executes a measured, compliant email and warm voice check-in cadence on your behalf.",
      "Every homeowner ready to move forward or settle an invoice is flagged immediately to your desk.",
    ],
    weeklyDeliverables: [
      "Weekly pipeline recovery report showing every revived quote and customer response",
      "Immediate hot-reply notifications so you close the job same-day",
      "Receivables follow-up log with zero awkwardness for your team",
    ],
    checkoutUrl: CHECKOUT_URLS.quoteRevival,
  },
  {
    slug: "google-reviews-and-maps",
    code: "Module 04",
    name: "Google Review & Local Map Rank Engine",
    price: "$487",
    billingNote: "/ month",
    tagline: "Automated 5-Star Review Generation & Executive Owner Replies",
    summary:
      "Dominate the local 3-pack and bury unreturned-call complaints with steady 5-star customer reviews and keyword-rich owner responses.",
    highlights: [
      "Automated post-job email & direct-link review request triggers",
      "Weekly executive owner responses written for every new review",
      "Google Business Profile service, category & Q&A cleanup",
    ],
    withoutPulseTech: "1-Star Unreturned Call Review Sits at Top → Prospects Skip Your Listing",
    withPulseTech: "Completed Jobs Trigger 5-Star Reviews → Weekly Owner Replies → Higher Map Pack Rank",
    clientEffort: [
      "Provide your Google Business Profile review link and weekly completed-job contact list (or email trigger).",
      "Grant manager-level posting access (optional) or approve our weekly reply batch in 60 seconds.",
    ],
    ourExecution: [
      "We send friction-free, 1-click review requests to satisfied customers within 24 hours of job completion.",
      "We draft and publish tailored, local-keyword-optimized owner replies every week.",
      "We audit your Google Business Profile categories, services, and Q&A to strengthen local search visibility.",
    ],
    weeklyDeliverables: [
      "Weekly new 5-star review tracker and published owner responses",
      "Monthly Google Map Pack visibility and competitor benchmark snapshot",
    ],
    checkoutUrl: CHECKOUT_URLS.googleReviews,
  },
  {
    slug: "mobile-booking-page",
    code: "Module 05",
    name: "High-Converting Mobile Booking Page",
    price: "$487",
    billingNote: "/ month",
    tagline: "Hosted Sub-1-Second Mobile Conversion Page for Paid & Local Traffic",
    summary:
      "Stop wasting Google Ad spend on slow, broken mobile websites. We build and host a lightning-fast booking page engineered for mobile callers.",
    highlights: [
      "Custom-built & hosted by us—zero changes to your main website",
      "Sticky 1-tap emergency call bar & 30-second mobile estimate form",
      "Direct connection to instant callback and owner booking alerts",
    ],
    withoutPulseTech: "Slow Mobile Website → Confusing Menus → Ad Clickers Bounce in 4 Seconds",
    withPulseTech: "Fast Hosted Landing Page → 1-Tap Call or 30-Sec Form → Instant Booked Lead",
    clientEffort: [
      "Share your logo, service areas, core offers, and main dispatch phone number.",
      "Point your Google Ads, Local Services Ads, or Google Business Profile button to your new fast URL.",
    ],
    ourExecution: [
      "We design, build, and host a mobile-first conversion page tailored to your highest-margin emergency/core services.",
      "Every form submission and tap-to-call event is tracked and routed straight to your phone/email.",
      "Zero web developer retainers or hosting headaches for you.",
    ],
    weeklyDeliverables: [
      "Fully hosted, SSL-secured high-speed mobile booking page live in 48 hours",
      "Weekly conversion and call-tap performance summary",
    ],
    checkoutUrl: CHECKOUT_URLS.mobileBookingPage,
  },
];

export const EXECUTIVE_BUNDLES: ExecutiveBundle[] = [
  {
    id: "bundle-1",
    badge: "Bundle 01 · Save $972",
    duration: "90-Day Turnkey Sprint ($650/mo equiv.)",
    name: "The After-Hours & Lead Rescue Shield",
    price: "$1,950",
    subtext: "for 90 days · covers 3 full modules",
    description:
      "Eliminates missed after-hours calls, slow website lead response, and stagnant Google reviews in 48 hours without changing your phone number.",
    features: [
      "Module 01 Included: 24/7 After-Hours & Overflow Live Call Desk ($487/mo value)",
      "Module 02 Included: Sub-15-Second Web-Lead & Missed-Call Callback ($487/mo value)",
      "Module 04 Included: Google Review & Local Map Rank Engine ($487/mo value)",
      "Weekly Executive Digest: Every call transcript, booked job, and lead log delivered to your inbox",
    ],
    checkoutUrl: CHECKOUT_URLS.bundle1,
  },
  {
    id: "bundle-2",
    badge: "Bundle 02 · Most Complete · Save $1,974",
    duration: "90-Day Full-Perimeter Deployment",
    name: "The Complete Online Revenue Shield",
    price: "$2,487",
    subtext: "for 90 days · all 5 modules included",
    description:
      "Our flagship all-in-one revenue system. Captures new emergency callers, converts mobile ad clicks, revives past unclosed quotes, and builds local authority.",
    features: [
      "All 5 Revenue Modules Included: Call Desk + Web Callback + Quote Revival + Review Engine + Mobile Booking Page",
      "Past 12-Month Quote & Invoice Revival Sprint: Direct email & warm voice outreach on your unclosed pipeline",
      "Custom Hosted Mobile Booking Page: Built & deployed for your Google Ads / LSA traffic",
      "Monthly Ad-Spend & Conversion Leak Audit: Direct executive recommendations",
    ],
    featured: true,
    checkoutUrl: CHECKOUT_URLS.bundle2,
  },
];

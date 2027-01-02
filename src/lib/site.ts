export const BOOK_CALL =
  "https://scheduler.zoom.us/ross-gallagher-ie9whv/30-mins-with-ross";

export const PT_SIGNUP_BASE = "https://omnirexis-pt.vercel.app/signup";
/** PT signup link tagged with its source: site_<page>, seo_<page> or social. */
export const ptSignup = (src: string) =>
  `${PT_SIGNUP_BASE}?src=${encodeURIComponent(src)}`;

/** Mission line, word for word (master brief). */
export const MISSION =
  "Omnirexis gives fitness and leisure businesses their time back. Every enquiry answered, every lead followed up, every booking made, so you can focus on your clients while your business keeps growing.";

export const EMAIL = "hello@omnirexis.co.uk";
export const PHONE = "0161 250 0045";
export const PHONE_HREF = "tel:+441612500045";
export const LINKEDIN = "https://www.linkedin.com/company/omnirexis";

/**
 * Official Omnirexis social profiles, in display order. Used by the site footer
 * and the Organization JSON-LD `sameAs` (src/routes/__root.tsx).
 * Confirmed 4 Oct 2026: Instagram and Facebook from the connected Buffer channels
 * (Facebook kept as the numeric Page URL: it does not redirect to a vanity name),
 * LinkedIn /company/omnirexis is organization 136034507 (the Buffer-linked page),
 * YouTube channel UCSAP-6p0YMotXADBP9_YjPw, X is the connected @Omnirexis account.
 */
export const SOCIAL_LINKS = [
  { id: "instagram", name: "Instagram", href: "https://www.instagram.com/omnirexis/" },
  { id: "facebook", name: "Facebook", href: "https://www.facebook.com/1296715416862181" },
  { id: "linkedin", name: "LinkedIn", href: LINKEDIN },
  { id: "youtube", name: "YouTube", href: "https://www.youtube.com/@omnirexisuk" },
  { id: "x", name: "X", href: "https://x.com/Omnirexis" },
] as const;

export type SocialId = (typeof SOCIAL_LINKS)[number]["id"];

export const ADDRESS = {
  line1: "Bartle House",
  line2: "9 Oxford Court",
  city: "Manchester",
  postcode: "M2 3WQ",
};

export const AUDIENCES = [
  { to: "/gyms", label: "Gyms" },
  { to: "/leisure", label: "Leisure clubs & spas" },
  { to: "/pt", label: "Personal trainers" },
  { to: "/pilates-yoga-studios", label: "Pilates & yoga studios" },
] as const;

export const NAV = [
  {
    label: "Solutions",
    links: [
      { to: "/solutions", label: "All solutions" },
      { to: "/lead-follow-up-automation", label: "Lead follow-up" },
      { to: "/pt", label: "Omnirexis PT" },
      { to: "/rapid-services", label: "Content & documents" },
    ],
  },
  { label: "Who we help", links: AUDIENCES },
  { to: "/process", label: "How it works" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;

export const SOLUTIONS = [
  {
    id: "audit",
    index: "01",
    name: "AI Opportunity Audit",
    kicker: "Know where to start",
    summary:
      "We sit with the work that is slow, missed or repeated, then name the two or three moves that would actually change the week.",
    href: "/solutions#audit",
    points: [
      "Workflow review and opportunity mapping",
      "Prioritised implementation roadmap",
      "Projected costs and benefits agreed before anything is built",
    ],
  },
  {
    // id stays "voice" so existing /solutions#voice links and the contact intent keep working.
    // Voice / call answering is parked (Ross, 5 Oct 2026): this card is enquiry follow-up.
    id: "voice",
    index: "02",
    name: "Enquiry follow-up",
    kicker: "Phone, form and email enquiries logged and chased",
    summary:
      "Enquiries that come in by phone, web form or email are logged in one place and chased with follow-ups, so they stop depending on someone remembering them. A chat assistant is optional.",
    href: "/solutions#voice",
    points: [
      "Enquiry log for phone, web form and email",
      "Follow-ups set up around the tools you already use",
      "Optional chat assistant on your approved information, with handover to a person",
    ],
  },
  {
    id: "automation",
    index: "03",
    name: "Process automation",
    kicker: "Let the systems talk to each other",
    summary:
      "CRM updates, follow-ups, reporting and the admin that currently lives in someone’s head, connected around the software you already pay for.",
    href: "/solutions#automation",
    points: [
      "Workflow mapping and integration",
      "Step-by-step rollout, not a big-bang cutover",
      "Monitoring and improvement once it is live",
    ],
  },
  {
    id: "experience",
    index: "04",
    name: "Customer experience",
    kicker: "A useful answer from approved information",
    summary:
      "Chat and knowledge assistants grounded in your approved information, so your team repeats themselves less.",
    href: "/solutions#experience",
    points: [
      "Approved knowledge and brand voice",
      "Support-channel integration",
      "Resolution tracking and content updates",
    ],
  },
];

export const PROCESS = [
  {
    index: "01",
    name: "Discovery call",
    time: "30 minutes",
    body: "We walk through a typical day with you, from the first enquiry to the last class. Which tasks keep you at your desk?",
  },
  {
    index: "02",
    name: "Opportunity audit",
    time: "Choose a starting point",
    body: "We trace where work gets repeated or missed and recommend what to change first, with expected costs and benefits in writing.",
  },
  {
    index: "03",
    name: "Solution design",
    time: "Agreed in writing",
    body: "Together we agree which tools to connect, what happens automatically and when a member of staff should step in.",
  },
  {
    index: "04",
    name: "Implementation",
    time: "Configured, integrated, tested",
    body: "We connect the tools, test each step and show your team how to use the new setup before it goes live.",
  },
  {
    index: "05",
    name: "Optimise & support",
    time: "As agreed",
    body: "We review the results with you and make adjustments. We agree the scope and cost of any ongoing support up front.",
  },
];

export const PT_PLANS = [
  {
    id: "free",
    name: "Free",
    price: "£0",
    cadence: "to start",
    audience: "Your first two clients",
    blurb: "Programmes, sessions and check-ins for your first two clients.",
    points: [
      "Up to 2 active clients",
      "Programmes and sessions",
      "Check-ins and macros",
    ],
    featured: false,
  },
  {
    id: "founding",
    name: "Founding",
    price: "£14.99",
    cadence: "/ month",
    audience: "First 50 paying trainers",
    blurb: "Founding price locked while membership stays continuously active.",
    points: [
      "Founding price locked at £14.99",
      "Up to 15 active clients",
      "Same toolkit as Solo",
    ],
    featured: true,
  },
  {
    id: "solo",
    name: "Solo",
    price: "£17.99",
    cadence: "/ month",
    audience: "Independent trainers",
    blurb: "The full coaching toolkit for a working book of clients.",
    points: [
      "Up to 15 active clients",
      "Full coaching toolkit",
      "Billing portal",
    ],
    featured: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "£24.99",
    cadence: "/ month",
    audience: "A growing coaching business",
    blurb: "Everything in Solo, with room for 50 clients.",
    points: [
      "Up to 50 active clients",
      "Everything in Solo",
      "Priority for new features",
    ],
    featured: false,
  },
];

export const RAPID = [
  {
    id: "content",
    name: "Content Sprint",
    price: "£79",
    turnaround: "48-hour delivery",
    body: "One original fitness, leisure or wellness article, member email or landing-page draft. Up to 1,000 words. One revision included.",
    points: [
      "Article, member email or landing-page draft",
      "Up to 1,000 words",
      "One revision",
    ],
  },
  {
    id: "ops",
    name: "Operations Document Sprint",
    price: "£149",
    turnaround: "Three working days",
    body: "A professionally structured SOP, operational checklist, staff guide or process document. Up to five finished pages. One revision included.",
    points: [
      "SOP, checklist, staff guide or process map",
      "Up to five finished pages",
      "One revision",
    ],
  },
  {
    id: "engine",
    name: "Content Engine",
    price: "£349",
    turnaround: "Per month",
    body: "Two original articles, eight social posts and two customer emails each month, with one revision round per batch.",
    points: ["Two articles", "Eight social posts", "Two customer emails"],
  },
];

export const FAQS = [
  {
    q: "Where should I start?",
    a: "A free 30 minute Zoom strategy call. We talk through the work taking up your time, the systems you use, and whether there is a sensible first project. You leave with a view either way.",
  },
  {
    q: "Who is this for?",
    a: "Independent studio, gym, spa and leisure club owners and managers across the UK. People who still work on the floor and do not have a big tech team.",
  },
  {
    q: "Do I need to replace my existing software?",
    a: "Not if it still earns its place. We start with what you already use and which connections it supports. Any proposed change is discussed before we set anything up.",
  },
  {
    q: "How much does it cost?",
    a: "The main work is scoped around the job. Rapid packs are fixed price. PT platform pricing is on the PT page, and you can start free. Third-party subscriptions and ongoing support are agreed separately.",
  },
  {
    q: "Do you offer ongoing support?",
    a: "Yes, when it is useful. Monitoring, maintenance and improvements can sit inside the scope. We do not invent a retainer you did not ask for.",
  },
  {
    q: "Will AI replace my staff?",
    a: "No. The tools should become the workforce for the repeatable jobs, so the humans keep the work that needs a person. You stay in control of where that line sits.",
  },
  {
    q: "How long does it take?",
    a: "It depends on the systems, access, data and scope. We agree a realistic plan before starting. Rapid pack turnaround times are listed with each package.",
  },
  {
    q: "Do you just install tools and leave?",
    a: "No. We educate the owner on how to use AI effectively, what each tool is for, and how the tools connect so they act like staff. Same way Ross has built his own setup.",
  },
  {
    q: "Is our business data secure?",
    a: "Access, permissions and data handling are assessed for each setup. We discuss your requirements and the providers involved before anything is connected.",
  },
  {
    q: "Can I try the PT platform for free?",
    a: "Yes. The PT platform is live and the Free plan covers your first two active clients, with programmes, sessions and check-ins. Press Start free on the PT page to create a trainer account, and upgrade from Billing inside the app when you need more clients.",
  },
];

export const VALUES = [
  {
    name: "Start with the work",
    body: "The process, the people, the outcome. Tools come after.",
  },
  {
    name: "Every tool earns its place",
    body: "If it does not save time, catch what gets missed, or make a better next step, it does not ship.",
  },
  {
    name: "Keep it practical",
    body: "Your team, your existing systems, your budget. Not a lab, not a pitch deck.",
  },
  {
    name: "Build on what works",
    body: "Review the impact. Improve the useful parts. Leave the rest alone.",
  },
];

// ross-pick-deploy-bump 2026-09-18

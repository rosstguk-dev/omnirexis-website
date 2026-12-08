/**
 * Blog posts for /blog and /blog/$slug.
 *
 * A post only renders (hub card, guides rows, its own URL) once `published` is set.
 * Brand & Social drafts posts; Finance & Quality signs each one off before it is published.
 * PT posts link to signup with ?src=seo_blog-<srcTag> (the exact tag is on each post in the plan); owner posts use the Zoom call.
 */
import aiOrSiBody from "@/content/blog/ai-or-si-super-intelligence-gyms.md?raw";
import makeVsN8nBody from "@/content/blog/make-vs-n8n-for-gyms.md?raw";
import makeVsN8nFaq from "@/content/blog/make-vs-n8n-for-gyms.faq.json";
import kahunasBody from "@/content/blog/kahunas-vs-my-pt-hub.md?raw";
import kahunasFaq from "@/content/blog/kahunas-vs-my-pt-hub.faq.json";
import gymRetentionBody from "@/content/blog/gym-member-retention-strategies.md?raw";
import gymRetentionFaq from "@/content/blog/gym-member-retention-strategies.faq.json";
import followUpLeadsBody from "@/content/blog/how-to-follow-up-gym-leads.md?raw";
import followUpLeadsFaq from "@/content/blog/how-to-follow-up-gym-leads.faq.json";
import pilatesIntroBody from "@/content/blog/pilates-intro-offer.md?raw";
import pilatesIntroFaq from "@/content/blog/pilates-intro-offer.faq.json";
import yogaStudentsBody from "@/content/blog/how-to-get-more-yoga-students.md?raw";
import yogaStudentsFaq from "@/content/blog/how-to-get-more-yoga-students.faq.json";
import fillPilatesBody from "@/content/blog/how-to-fill-pilates-classes.md?raw";
import fillPilatesFaq from "@/content/blog/how-to-fill-pilates-classes.faq.json";
import ptCheckInBody from "@/content/blog/personal-trainer-check-in-form.md?raw";
import ptCheckInFaq from "@/content/blog/personal-trainer-check-in-form.faq.json";

export type BlogAudience = "gyms" | "studios" | "pts";

export type BlogSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  audience: BlogAudience;
  /** ISO date (YYYY-MM-DD). Unset means draft: not listed and its URL 404s. */
  published?: string;
  updated?: string;
  /** PT posts: short signup tag, sent as ?src=seo_blog-<srcTag> (max 40 chars in total, per the plan). */
  srcTag?: string;
  /** The page this post supports, e.g. "/pt" or "/lead-follow-up-automation". */
  linksTo: string;
  /** Hero lede. Leave empty when the whole signed-off text is in `body`. */
  intro: string;
  sections: BlogSection[];
  /** Exact <title>, when the signed-off post sets its own meta title (otherwise "<title> | Omnirexis"). */
  metaTitle?: string;
  /** Hub card text, taken word for word from the post (otherwise `description`). */
  excerpt?: string;
  /** Signed-off markdown body, rendered word for word below the hero (used instead of `sections`). */
  body?: string;
  /** Extra JSON-LD for this post only (e.g. FAQPage). Its answers must match FAQ text visible in `body`. */
  faqJsonLd?: Record<string, unknown>;
  /** Other hub sections this post is also listed under (only when its own title or text addresses that audience). */
  alsoFor?: BlogAudience[];
  /** URL prefixes in this post that are affiliate links (rendered rel="sponsored nofollow"), on top of the general patterns in markdown-body. */
  affiliateLinks?: string[];
};

export const BLOG_AUDIENCES: { id: BlogAudience; label: string; page: string; pageLabel: string }[] = [
  { id: "gyms", label: "Gyms", page: "/gyms", pageLabel: "Gym marketing automation" },
  { id: "studios", label: "Studios", page: "/pilates-yoga-studios", pageLabel: "Studio booking automation" },
  { id: "pts", label: "PTs", page: "/pt", pageLabel: "Omnirexis PT" },
];

/** Add drafts here without `published` until they are signed off. */
export const POSTS: BlogPost[] = [
  {
    // Source: /workspace/si-campaign/blog-ai-or-si.md. F&Q re-QC PASS 4 Oct 2026 12:20; Ross approved 4 Oct 2026 13:57.
    slug: "ai-or-si-super-intelligence-gyms",
    alsoFor: ["studios"],
    title: "AI or SI? What the super intelligence buzz actually means for gym and studio owners",
    metaTitle: "AI or SI? What the Super Intelligence Buzz Means for Gyms",
    description:
      "AI or SI? The label is all over the news. For gym and studio owners, what matters is whether enquiries get a reply and a follow-up.",
    excerpt:
      "Here's what actually happened, and why, for a gym or studio owner, the label matters far less than what happens to your next enquiry.",
    audience: "gyms",
    published: "2026-10-04",
    linksTo: "/lead-follow-up-automation",
    intro: "",
    sections: [],
    body: aiOrSiBody,
  },
  {
    // Source: /workspace/side-income/posts/make-vs-n8n.md (Money Machine, via CoS). Needs F&Q sign-off before merge.
    slug: "make-vs-n8n-for-gyms",
    alsoFor: ["studios"],
    title: "Make vs n8n: which automation tool should a gym or PT business pick?",
    metaTitle: "Make vs n8n for Gyms and PTs: Which Should You Pick?",
    description:
      "Make vs n8n for gyms and PTs: prices checked 10 Oct 2026, a plain comparison table and a clear verdict for solo PTs, studios and multi-site gyms.",
    excerpt:
      "We run Omnirexis on n8n every day, and we've compared Make on features and pricing. Here's how to choose between them for a gym, studio or PT business.",
    audience: "gyms",
    published: "2026-10-10",
    linksTo: "/lead-follow-up-automation",
    intro: "",
    sections: [],
    body: makeVsN8nBody,
    faqJsonLd: makeVsN8nFaq,
    affiliateLinks: ["https://www.make.com/en/register?pc="],
  },
  {
    // Source: /workspace/side-income/posts/kahunas-vs-my-pt-hub.md (via CoS). F&Q QC 14 Oct 2026: PASS WITH FIXES, fixes applied. DO NOT MERGE until signed off.
    slug: "kahunas-vs-my-pt-hub",
    title: "Kahunas vs My PT Hub: which coaching app should a PT or small studio pick?",
    metaTitle: "Kahunas vs My PT Hub: Which Suits Your PT Business?",
    description:
      "Kahunas vs My PT Hub for personal trainers and studios: prices checked 14 Oct 2026, a plain comparison table and a verdict by business type.",
    excerpt:
      "We haven't used either to coach clients, so we've compared Kahunas and myPTHub on features and pricing. Here's how to choose for a solo PT or small studio.",
    audience: "pts",
    published: "2026-10-15",
    linksTo: "/pt",
    intro: "",
    sections: [],
    body: kahunasBody,
    faqJsonLd: kahunasFaq,
    affiliateLinks: ["https://kahunas.io/?via=", "https://mypthub.referralrock.com/l/"],
  },
  {
    // P6 in docs/SEO-CONTENT-PLAN.md (Thu 22 Oct 2026). X scan and fact-check done 22 Oct 2026; no retention-rate figures. Needs F&Q QC before merge.
    slug: "gym-member-retention-strategies",
    title: "Gym member retention strategies for independent gyms",
    metaTitle: "Gym Member Retention Strategies for Independent Gyms",
    description:
      "Practical gym member retention strategies for independent gyms: enquiry follow-up, inductions, spotting quiet members, check-ins and respectful win-backs.",
    excerpt:
      "Members rarely cancel loudly. Most of them just stop coming. Here are practical, honest retention strategies for independent gym owners.",
    audience: "gyms",
    published: "2026-10-22",
    linksTo: "/gyms",
    intro: "",
    sections: [],
    body: gymRetentionBody,
    faqJsonLd: gymRetentionFaq,
  },
  {
    // P2 in docs/SEO-CONTENT-PLAN.md. X scan 26 Oct and 2 Nov 2026 and fact-check done; no statistics. F&Q PASS 2 Nov 2026 (content factory).
    slug: "how-to-follow-up-gym-leads",
    title: "How to follow up gym leads: a simple process for independent gyms",
    metaTitle: "How to Follow Up Gym Leads: A Simple Process for Independent Gyms",
    description:
      "How to follow up gym leads: what to say in the first reply, a simple three message follow-up sequence, who owns a shared inbox and what to automate.",
    excerpt:
      "Most gyms don't have a lead problem. They have a reply problem. Here's a simple follow-up process an independent gym can run without new software or extra staff.",
    audience: "gyms",
    published: "2026-11-02",
    linksTo: "/lead-follow-up-automation",
    intro: "",
    sections: [],
    body: followUpLeadsBody,
    faqJsonLd: followUpLeadsFaq,
  },
  {
    // P4 in docs/SEO-CONTENT-PLAN.md (studio guide owed under master §12.9). Drafted by CoS 29 Nov 2026 from the P4 outline;
    // X scan 29 Nov 2026 (nothing usable, no figures taken), no statistics or prices. QC PASS by CoS 30 Nov 2026 against master §0A/§7
    // (no banned wording, no dashes, no figures, phone/form/email wording matches §7 and the live gym guide, ICO and Zoom links 200).
    // F&Q may review post-publish; rollback is removing `published`.
    slug: "pilates-intro-offer",
    title: "Pilates intro offer: how studio owners turn a first class into a second booking",
    metaTitle: "Pilates Intro Offers: Turning a First Class Into a Second Booking",
    description:
      "For Pilates studio owners: common intro offer formats, why the follow-up after class one matters more than the price, and a simple routine your studio owns.",
    excerpt:
      "Most Pilates studios don't struggle to get someone through the door for a first class. The harder part is the second booking.",
    audience: "studios",
    linksTo: "/pilates-yoga-studios",
    published: "2026-11-30",
    intro: "",
    sections: [],
    body: pilatesIntroBody,
    faqJsonLd: pilatesIntroFaq,
  },
  {
    // P12 in docs/SEO-CONTENT-PLAN.md (second studio guide, master §12.9). Drafted by CoS 1 Dec 2026 from the P12 outline;
    // X scan 1 Dec 2026 (nothing usable, no figures taken), no statistics or prices. QC PASS by CoS 1 Dec 2026 against master §0A/§7
    // (no banned wording, no dashes, no figures, phone/form/email wording matches §7 and the live Pilates guide, ICO, Zoom and internal links 200).
    // F&Q may review post-publish; rollback is removing `published`.
    slug: "how-to-get-more-yoga-students",
    title: "How to get more yoga students: turning enquiries and first classes into regulars",
    metaTitle: "How to Get More Yoga Students at an Independent Studio",
    description:
      "For yoga studio owners: what stops beginners booking, answering enquiries while you teach, and a simple follow-up routine your studio owns.",
    excerpt:
      "Getting more yoga students isn't only about reaching more people. For most independent studios, plenty of people already show an interest.",
    audience: "studios",
    linksTo: "/pilates-yoga-studios",
    published: "2026-12-01",
    intro: "",
    sections: [],
    body: yogaStudentsBody,
    faqJsonLd: yogaStudentsFaq,
  },
  {
    // P7 (docs/SEO-CONTENT-PLAN.md), written 5 Dec 2026 by CoS from the P7 outline, same format as the yoga and Pilates guides.
    // X scan 5 Dec 2026 (one usable theme: a studio can have a waitlist in the evening and an empty room at noon; no figures taken), no statistics or prices.
    // QC PASS by CoS 5 Dec 2026 against master §0A/§7 (no banned wording, no dashes, no figures, no booking systems named, no waitlist feature claimed,
    // phone/form/email wording matches the live yoga guide). F&Q may review post-publish; rollback is removing `published`.
    slug: "how-to-fill-pilates-classes",
    title: "How to fill Pilates classes without discounting every week",
    metaTitle: "How to Fill Pilates Classes Without Discounting",
    description:
      "For Pilates studio owners: read your timetable, turn intro clients into regulars, refill late cancellations and follow up every enquiry.",
    excerpt:
      "Filling Pilates classes isn't only about finding new clients. Most independent studios have a timetable that's lopsided.",
    audience: "studios",
    linksTo: "/pilates-yoga-studios",
    published: "2026-12-05",
    intro: "",
    sections: [],
    body: fillPilatesBody,
    faqJsonLd: fillPilatesFaq,
  },
  {
    // P3 (docs/SEO-CONTENT-PLAN.md), written 8 Dec 2026 by CoS from the P3 outline. Second live PT guide.
    // X scan 8 Dec 2026 (one usable theme: most of the work happens when the trainer isn't around; no figures taken), no statistics or prices.
    // Check-in fields verified against Omnirexis-PT main c6dcd35 (app/app/check-ins/page.tsx) and match the live /pt wording word for word.
    // QC PASS by CoS 8 Dec 2026 against master §0A/§7 and plan §2 PT rules (free plan not trial, no portal/login, no messaging, no packs,
    // never says the app schedules or sends check-ins). F&Q may review post-publish; rollback is removing `published`.
    slug: "personal-trainer-check-in-form",
    title: "Personal trainer check-in form: questions to copy",
    metaTitle: "Personal Trainer Check-In Form: Questions to Copy",
    description:
      "Check-in questions for personal trainers and online coaches: what to ask, how to score it, how to give feedback clients read and where to keep it.",
    excerpt:
      "A good check-in is the part of coaching that happens when you're not in the room. Here are the questions to copy.",
    audience: "pts",
    srcTag: "personal-trainer-check-in-form",
    linksTo: "/pt",
    published: "2026-12-08",
    intro: "",
    sections: [],
    body: ptCheckInBody,
    faqJsonLd: ptCheckInFaq,
  },
];

export const publishedPosts = () =>
  POSTS.filter((p) => Boolean(p.published)).sort((a, b) =>
    (b.published ?? "").localeCompare(a.published ?? ""),
  );

export const findPublishedPost = (slug: string) =>
  publishedPosts().find((p) => p.slug === slug);

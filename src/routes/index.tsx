import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BicepsFlexed,
  Check,
  Dumbbell,
  Flower2,
  MessagesSquare,
  Send,
  Waves,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/layout";
import { EnquiryDemo } from "@/components/site/enquiry-demo";
import { FreeCheck } from "@/components/site/enquiry-check";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AUDIENCES, BOOK_CALL, FAQS, MISSION, ptSignup } from "@/lib/site";
import { pageSeo } from "@/lib/page-seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageSeo({
      title: "Omnirexis | AI and automation for gyms, studios and clubs",
      description: MISSION,
      path: "/",
    }),
  component: Home,
});

const icons = {
  "/gyms": Dumbbell,
  "/leisure": Waves,
  "/pt": BicepsFlexed,
  "/pilates-yoga-studios": Flower2,
};

const services = [
  {
    title: "Enquiry follow-up",
    icon: Send,
    body: "Log phone, email and website enquiries in one place. Follow up with people who haven’t booked yet.",
    to: "/lead-follow-up-automation",
    hash: "",
  },
  {
    title: "AI chat assistants",
    icon: MessagesSquare,
    body: "Answer questions about classes, prices and trials using information you approve. Pass the rest to your team.",
    to: "/solutions",
    hash: "experience",
  },
  {
    title: "Process automation",
    icon: Workflow,
    body: "Connect your existing tools so your team spends less time copying booking details, updating records and compiling reports.",
    to: "/solutions",
    hash: "automation",
  },
] as const;

function Home() {
  return (
    <SiteLayout>
      <section className="sprint-hero">
        <div className="site-width relative">
          <p className="eyebrow">AI & automation for fitness & leisure</p>
          <h1>
            Less admin.
            <br />
            <span>More members.</span>
          </h1>
          <p className="hero-copy">
            Omnirexis automates enquiries, follow-ups and bookings for gyms, studios and leisure
            clubs so you can focus on your clients.
          </p>
          <div className="sprint-actions">
            <FreeCheck />
            <EnquiryDemo />
          </div>
        </div>
      </section>

      <nav aria-label="Who we help" className="border-y border-line bg-paper">
        <div className="site-width audiences">
          <p className="font-mono text-xs tracking-kicker text-subtle uppercase">Built for</p>
          {AUDIENCES.map(({ to, label }) => {
            const Icon = icons[to];
            return (
              <Link to={to} key={to}>
                <Icon strokeWidth={1.6} />
                {label}
              </Link>
            );
          })}
        </div>
      </nav>

      <section className="site-width py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Our solutions</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">What we automate.</h2>
          </div>
          <Link to="/solutions" className="text-link">
            Explore all solutions <ArrowUpRight />
          </Link>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {services.map(({ title, icon: Icon, body, to, hash }) => (
            <Link
              key={title}
              to={to}
              hash={hash}
              className="group rounded-lg border border-line bg-linear-to-br from-ink-2 to-paper p-7 transition hover:border-pine/60 lg:p-9"
            >
              <div className="flex justify-between">
                <Icon className="size-9 text-pine" strokeWidth={1.45} />
                <ArrowUpRight className="size-5 text-subtle transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-bone" />
              </div>
              <h3 className="mt-9 text-2xl">{title}</h3>
              <p className="mt-3 text-base text-muted">{body}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="site-width grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <div className="relative overflow-hidden rounded-lg">
            <img
              src="/media/floor.webp"
              alt="Dumbbells lined up on a gym floor"
              loading="lazy"
              className="aspect-5/4 w-full object-cover"
              width="1200"
              height="800"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ink/80 to-ink-3/10" />
            <Link
              to="/about"
              className="absolute right-6 bottom-6 left-6 flex items-center justify-between gap-5 font-medium"
            >
              Meet Ross, founder of Omnirexis <ArrowUpRight className="shrink-0" />
            </Link>
          </div>
          <div>
            <p className="eyebrow">Free enquiry check</p>
            <h2 className="mt-5 text-4xl sm:text-5xl">What happens after someone gets in touch?</h2>
            <p className="my-6 text-muted">
              With your permission, Ross sends a test enquiry under his own name and follows the
              same steps as a new client.
            </p>
            <ul className="mb-8 space-y-3 text-base">
              {[
                "A one-page review within two working days",
                "Three fixes you can make without new tools",
                "No logins, no cost and no obligation",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check className="size-5 shrink-0 text-pine" />
                  {item}
                </li>
              ))}
            </ul>
            <FreeCheck />
          </div>
        </div>
      </section>

      <section className="site-width grid gap-10 py-16 md:grid-cols-2 lg:py-24">
        <div>
          <p className="eyebrow">FAQs</p>
          <h2 className="mt-4 text-4xl sm:text-5xl">Before we talk.</h2>
          <Link to="/faq" className="text-link mt-5">
            All questions <ArrowRight />
          </Link>
        </div>
        <Accordion type="single" collapsible>
          {FAQS.slice(0, 5).map(({ q, a }) => (
            <AccordionItem key={q} value={q}>
              <AccordionTrigger>{q}</AccordionTrigger>
              <AccordionContent>{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="bg-aurora border-y border-line bg-ink-2">
        <div className="site-width flex flex-wrap items-center justify-between gap-8 py-16 lg:py-20">
          <div>
            <p className="eyebrow">Free strategy call</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">Get your time back.</h2>
            <p className="mt-4 text-muted">
              Talk through your biggest admin headache with Ross on a 30-minute Zoom.
            </p>
          </div>
          <Button size="lg" asChild>
            <a href={BOOK_CALL} target="_blank" rel="noreferrer">
              Book a free call <ArrowUpRight />
            </a>
          </Button>
        </div>
      </section>
      <div className="site-width grid gap-9 py-14 sm:grid-cols-2">
        <div>
          <h2 className="text-2xl">Omnirexis PT</h2>
          <p className="my-3 text-base text-muted">
            Manage programmes, sessions and check-ins. Free for your first two clients.
          </p>
          <div className="flex flex-wrap gap-x-7">
            <a href={ptSignup("site_home")} className="text-link">
              Start free <ArrowUpRight />
            </a>
            <Link to="/pt" className="text-link">
              Explore the PT app <ArrowRight />
            </Link>
          </div>
        </div>
        <div>
          <h2 className="text-2xl">Content & documents</h2>
          <p className="my-3 text-base text-muted">
            Fixed-price content from £79 and operations documents from £149.
          </p>
          <Link to="/rapid-services" className="text-link">
            See packages <ArrowRight />
          </Link>
        </div>
      </div>
    </SiteLayout>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { SiteLayout } from "@/components/site/layout";
import { PageHero } from "@/components/site/page-hero";
import { BOOK_CALL, PROCESS } from "@/lib/site";
import { pageSeo } from "@/lib/page-seo";

export const Route = createFileRoute("/process")({
  head: () =>
    pageSeo({
      title: "How we work: first call to daily use | Omnirexis",
      description:
        "How Omnirexis works with fitness and leisure businesses: discovery call, opportunity audit, solution design, implementation, then ongoing support.",
      path: "/process",
    }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <SiteLayout>
      <PageHero
        kicker="How it works"
        title="How we set up your automation."
        lede="Start with a free 30-minute Zoom. Tell us what takes up your time, and we’ll work out what to automate first. You don’t need a technical brief."
      >
        <div className="mt-8">
          <Button asChild className="h-auto min-h-12 whitespace-normal py-3 text-center">
            <a href={BOOK_CALL} target="_blank" rel="noreferrer">
              Book a free call
              <ArrowUpRight />
            </a>
          </Button>
        </div>
      </PageHero>

      <ol className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        {PROCESS.map((item) => (
          <li
            key={item.index}
            className="grid gap-6 border-b border-line py-14 lg:grid-cols-12 lg:gap-10"
          >
            <p className="font-sans text-5xl text-pine lg:col-span-2">{item.index}</p>
            <div className="lg:col-span-10">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-sans text-3xl tracking-tight">{item.name}</h2>
                <p className="text-sm tracking-wide text-muted">{item.time}</p>
              </div>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{item.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <CtaBand />
    </SiteLayout>
  );
}

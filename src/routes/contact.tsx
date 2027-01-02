import { type FormEvent, type ReactNode, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { EnquiryCheckSection } from "@/components/site/enquiry-check";
import { SiteLayout } from "@/components/site/layout";
import { ADDRESS, BOOK_CALL, EMAIL, LINKEDIN, PHONE, PHONE_HREF } from "@/lib/site";
import { pageSeo } from "@/lib/page-seo";

type Search = { intent?: string };

type SubmitState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success" }
  | { status: "error"; message: string };

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    intent: typeof s.intent === "string" ? s.intent : undefined,
  }),
  head: () =>
    pageSeo({
      title: "Contact Omnirexis | Book a free Zoom strategy call",
      description:
        "Contact Omnirexis: send an enquiry, email hello@omnirexis.co.uk or book a free 30 minute Zoom strategy call for your fitness or leisure business.",
      path: "/contact",
    }),
  component: ContactPage,
});

const INTENT_LABEL: Record<string, string> = {
  check: "Free enquiry follow-up check",
  audit: "AI Opportunity Audit",
  voice: "Enquiry follow-up",
  automation: "Process automation",
  experience: "Customer experience",
  leisure: "Leisure systems",
  "pt-free": "PT platform, Free",
  "pt-founding": "PT platform, Founding",
  "pt-solo": "PT platform, Solo",
  "pt-pro": "PT platform, Pro",
  "rapid-content": "Rapid, Content Sprint",
  "rapid-ops": "Rapid, Operations Document Sprint",
  "rapid-engine": "Rapid, Content Engine",
};

function ContactPage() {
  const { intent } = Route.useSearch();
  return <Contact key={intent} intent={intent} />;
}

function Contact({ intent }: Search) {
  const intentLabel = intent ? INTENT_LABEL[intent] : undefined;
  const checking = intent === "check";
  const [submit, setSubmit] = useState<SubmitState>({ status: "idle" });

  const defaultMessage = checking
    ? "I’d like a free enquiry follow-up check. Please contact me to agree where to send the test enquiry."
    : intentLabel
      ? `I would like to talk about: ${intentLabel}.\n\n`
      : "";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      company: String(data.get("company") ?? "").trim() || undefined,
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim() || undefined,
      message: String(data.get("message") ?? "").trim(),
      intent: intent || undefined,
    };

    setSubmit({ status: "loading" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !body?.ok) {
        setSubmit({
          status: "error",
          message:
            body?.error ?? "We could not send your enquiry. Please try again or email us directly.",
        });
        return;
      }
      setSubmit({ status: "success" });
      form.reset();
    } catch {
      setSubmit({
        status: "error",
        message: "Network error while sending. Please try again or email us directly.",
      });
    }
  }

  return (
    <SiteLayout>
      <section className="bg-aurora border-b border-line">
        <div className="site-width grid items-start gap-9 py-12 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="lg:col-span-5">
            <p className="eyebrow">Contact Omnirexis</p>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
              {checking ? "Get a free enquiry check." : "Where are you losing time?"}
            </h1>
            <p className="mt-6 text-lg text-muted">
              {checking
                ? "With your permission, Ross will send one test enquiry under his own name. Within two working days you’ll get a one-page review with three fixes. No logins or payment needed."
                : "Tell us about your business and the tasks taking up your day. Prefer to talk? Book a free 30-minute Zoom with Ross."}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 text-base">
              <a
                className="text-link"
                href={`mailto:${EMAIL}${checking ? "?subject=Free%20enquiry%20follow-up%20check" : ""}`}
              >
                {EMAIL}
              </a>
              <a className="text-link" href={PHONE_HREF}>
                {PHONE}
              </a>
            </div>
            {!checking && (
              <Link className="text-link" to="/contact" search={{ intent: "check" }}>
                Get a free enquiry check <ArrowUpRight />
              </Link>
            )}
          </div>
          <div className="rounded-xl border border-line bg-paper p-5 sm:p-8 lg:col-span-7">
            {submit.status === "success" ? (
              <div role="status" className="py-12">
                <h2 className="font-sans text-3xl tracking-tight">Thanks, we have your enquiry.</h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
                  We read everything that comes in and will reply to the email you gave us. Prefer
                  to talk now? Book the call directly.
                </p>
                <Button asChild className="mt-8">
                  <a href={BOOK_CALL} target="_blank" rel="noreferrer">
                    Book the call instead
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                {intentLabel && !checking ? (
                  <p className="rounded-md bg-paper-2 px-4 py-3 text-sm">
                    Starting point: <span className="font-medium">{intentLabel}</span>
                  </p>
                ) : null}
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" htmlFor="name">
                    <Input
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      disabled={submit.status === "loading"}
                    />
                  </Field>
                  <Field
                    label={checking ? "Business name" : "Company (optional)"}
                    htmlFor="company"
                  >
                    <Input
                      id="company"
                      name="company"
                      required={checking}
                      autoComplete="organization"
                      disabled={submit.status === "loading"}
                    />
                  </Field>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Email" htmlFor="email">
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      disabled={submit.status === "loading"}
                    />
                  </Field>
                  <Field label="Phone (optional)" htmlFor="phone">
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      disabled={submit.status === "loading"}
                    />
                  </Field>
                </div>
                <Field label="Message" htmlFor="message">
                  <Textarea
                    id="message"
                    name="message"
                    required
                    defaultValue={defaultMessage}
                    disabled={submit.status === "loading"}
                  />
                </Field>
                {submit.status === "error" ? (
                  <div
                    role="alert"
                    className="rounded-md border border-line bg-paper-2 px-4 py-3 text-sm leading-relaxed"
                  >
                    <p>{submit.message}</p>
                    <p className="mt-2 text-muted">
                      Fallback:{" "}
                      <a className="text-bone underline" href={`mailto:${EMAIL}`}>
                        email {EMAIL}
                      </a>{" "}
                      directly.
                    </p>
                  </div>
                ) : null}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button type="submit" size="lg" disabled={submit.status === "loading"}>
                    {submit.status === "loading"
                      ? "Sending…"
                      : checking
                        ? "Request my free check"
                        : "Send enquiry"}
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href={BOOK_CALL} target="_blank" rel="noreferrer">
                      Book a call
                      <ArrowUpRight />
                    </a>
                  </Button>
                </div>
                <p className="text-xs leading-relaxed text-muted">
                  By submitting, you agree to be contacted about this enquiry. Our hosting, email or
                  CRM providers may process your details. Read the{" "}
                  <Link to="/privacy" className="underline">
                    privacy policy
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
      <div className="site-width">
        <dl className="grid gap-6 border-b border-line py-12 text-sm sm:grid-cols-3">
          <Item label="Postal address">
            {ADDRESS.line1}
            <br />
            {ADDRESS.line2}
            <br />
            {ADDRESS.city} {ADDRESS.postcode}
          </Item>
          <Item label="Service area">Across the UK</Item>
          <Item label="LinkedIn">
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              Omnirexis on LinkedIn
            </a>
          </Item>
        </dl>
        <EnquiryCheckSection />
      </div>
    </SiteLayout>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}

function Item({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-xs font-medium tracking-mark text-pine uppercase">{label}</dt>
      <dd className="mt-2 text-base text-bone">{children}</dd>
    </div>
  );
}

import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { SiteLayout } from "@/components/site/layout";
import { MarkdownBody } from "@/components/site/markdown-body";
import { PageHero } from "@/components/site/page-hero";
import { findPublishedPost, publishedPosts, type BlogPost } from "@/lib/blog";
import { ptSignup } from "@/lib/site";
import { jsonLdGraph, OG_IMAGE, pageSeo, SITE_URL } from "@/lib/page-seo";

// Only published posts render; drafts and unknown slugs fall through to the branded 404.
export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = findPublishedPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { post } = loaderData;
    const path = `/blog/${post.slug}`;
    return pageSeo({
      title: post.metaTitle ?? `${post.title} | Omnirexis`,
      description: post.description,
      path,
      // Article: no ratings or reviews.
      jsonLd: withFaq(post.faqJsonLd, {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.description,
        url: `${SITE_URL}${path}`,
        mainEntityOfPage: `${SITE_URL}${path}`,
        datePublished: post.published,
        dateModified: post.updated ?? post.published,
        image: OG_IMAGE,
        inLanguage: "en-GB",
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        isPartOf: { "@id": `${SITE_URL}/blog#blog` },
      }),
    });
  },
  component: BlogPostPage,
});

/** Up to three other live guides, closest audience first (same audience, then shared alsoFor), newest next. */
function relatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const mine = new Set([post.audience, ...(post.alsoFor ?? [])]);
  const score = (p: BlogPost) =>
    p.audience === post.audience ? 2 : [p.audience, ...(p.alsoFor ?? [])].some((a) => mine.has(a)) ? 1 : 0;
  return publishedPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p, i) => ({ p, s: score(p), i }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, limit)
    .map((x) => x.p);
}

/** Adds a post's own FAQPage node next to the Article, in one @graph. */
function withFaq(faq: Record<string, unknown> | undefined, article: Record<string, unknown>) {
  if (!faq) return article;
  const strip = ({ "@context": _c, ...rest }: Record<string, unknown>) => rest;
  return jsonLdGraph(strip(article), strip(faq));
}

function BlogPostPage() {
  const { post } = Route.useLoaderData();
  const isPt = post.audience === "pts";
  const related = relatedPosts(post);
  return (
    <SiteLayout>
      <PageHero kicker="Guide" title={post.title} lede={post.intro || undefined}>
        {post.published ? (
          <p className="mt-6 font-mono text-xs tracking-wide text-subtle">
            Published{" "}
            <time dateTime={post.published}>
              {new Date(post.published).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          </p>
        ) : null}
      </PageHero>
      <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        {post.body ? (
          <div data-post-body>
            <MarkdownBody markdown={post.body} affiliateLinks={post.affiliateLinks} />
          </div>
        ) : null}
        {post.sections.map((s) => (
          <section key={s.heading} className="mt-10 first:mt-0">
            <h2 className="font-sans text-2xl tracking-tight sm:text-3xl">
              {s.heading}
            </h2>
            {s.paragraphs?.map((p) => (
              <p key={p} className="mt-4 text-lg leading-relaxed text-muted">
                {p}
              </p>
            ))}
            {s.bullets?.length ? (
              <ul className="mt-4 space-y-2">
                {s.bullets.map((b) => (
                  <li
                    key={b}
                    className="border-l-2 border-pine pl-4 text-base text-muted"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <p className="mt-12 text-base">
          <Link
            to={post.linksTo}
            className="inline-flex items-center gap-1 text-bone underline underline-offset-4"
          >
            {isPt ? "See Omnirexis PT" : "See how we help"}
            <ArrowUpRight className="size-4" />
          </Link>
          {" · "}
          <Link to="/blog" className="text-bone underline underline-offset-4">
            All guides
          </Link>
        </p>
        {related.length ? (
          <nav aria-labelledby="more-guides" className="mt-14 border-t border-line pt-10">
            <h2 id="more-guides" className="font-sans text-2xl tracking-tight sm:text-3xl">
              More guides
            </h2>
            <ul className="mt-6 grid gap-4">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: p.slug }}
                    className="flex h-full flex-col rounded-xl border border-line p-5 hover:border-line-strong"
                  >
                    <span className="text-base font-medium tracking-tight text-bone">{p.title}</span>
                    <span className="mt-2 text-sm text-muted">{p.excerpt ?? p.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </article>
      {isPt ? (
        <CtaBand
          kicker="Personal trainers"
          title="Start free with your first two clients."
          body="Omnirexis PT keeps clients, programmes, sessions and check-ins in one place. Free for up to two active clients."
          primaryHref={ptSignup(`seo_blog-${post.srcTag ?? post.slug}`.slice(0, 40))}
          primaryLabel="Start free"
          primaryExternal={false}
        />
      ) : (
        // Owner guides are read by PTs too: keep the Zoom call first, add the free PT signup.
        <CtaBand
          secondaryHref={ptSignup(`seo_blog-${post.srcTag ?? post.slug}`.slice(0, 40))}
          secondaryLabel="Personal trainer? Start free"
          secondaryExternal={false}
        />
      )}
    </SiteLayout>
  );
}

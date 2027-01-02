import type { ReactNode } from "react";

export function PageHero({
  kicker,
  title,
  lede,
  children,
}: {
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-ink">
      <div className="pointer-events-none absolute inset-0 bg-aurora" />
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-3/5 bg-[url('/media/flow.webp')] bg-cover bg-center bg-no-repeat opacity-90 mix-blend-screen [mask-image:linear-gradient(90deg,transparent,black_70%)] lg:block" />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <p className="eyebrow">{kicker}</p>
        <h1 className="mt-5 max-w-3xl text-4xl leading-display font-semibold tracking-[-0.055em] text-bone sm:text-6xl lg:max-w-[64%]">
          {title}
        </h1>
        {lede ? (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted lg:max-w-[58%]">{lede}</p>
        ) : null}
        {children}
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Wordmark } from "@/components/site/mark";
import { BOOK_CALL, NAV } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    setMenu(null);
  }

  useEffect(() => {
    if (!open && !menu) return;
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open, menu]);

  return (
    <header
      ref={header}
      className="sticky top-0 z-40 border-b border-line bg-ink/95 backdrop-blur-xl"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (menu) {
          header.current
            ?.querySelector<HTMLButtonElement>("nav button[aria-expanded=true]")
            ?.focus();
          setMenu(null);
        } else if (open) {
          close();
          toggle.current?.focus();
        }
      }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-ink focus:p-4"
      >
        Skip to content
      </a>
      <div className="site-width flex h-18 items-center justify-between gap-2 lg:h-22">
        <Link
          to="/"
          aria-label="Omnirexis home"
          onClick={close}
          className="-ml-1 flex min-h-11 min-w-0 items-center"
        >
          <Wordmark className="h-auto w-[clamp(8rem,40vw,12.5rem)] max-w-full brightness-125" />
        </Link>
        <div className="flex items-center gap-1 lg:order-last">
          <Button asChild size="sm" className="h-11 gap-2 px-3 text-xs sm:gap-4 sm:px-5 sm:text-sm">
            <a href={BOOK_CALL} target="_blank" rel="noreferrer">
              Book a free call <ArrowUpRight className="max-[360px]:hidden" />
            </a>
          </Button>
          <button
            ref={toggle}
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="site-nav"
            aria-expanded={open}
            onClick={() => (open ? close() : setOpen(true))}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav
          id="site-nav"
          aria-label="Primary"
          className={cn(
            "font-medium text-bone/85 max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:max-h-[calc(100dvh-4.5rem)] max-lg:overflow-auto max-lg:border-y max-lg:border-line max-lg:bg-ink max-lg:px-6 max-lg:py-4 max-lg:shadow-2xl lg:flex lg:items-center lg:gap-[clamp(1rem,2.15vw,2.25rem)] lg:text-[0.94rem]",
            !open && "max-lg:hidden",
          )}
        >
          {NAV.map((item, i) =>
            "links" in item ? (
              <div className="relative" key={item.label}>
                <button
                  type="button"
                  className="flex min-h-12 w-full items-center justify-between gap-1.5 hover:text-pine aria-expanded:text-pine"
                  aria-controls={`links-${i}`}
                  aria-expanded={menu === item.label}
                  onClick={() => setMenu(menu === item.label ? null : item.label)}
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className={cn("transition-transform", menu === item.label && "rotate-180")}
                  />
                </button>
                <div
                  id={`links-${i}`}
                  hidden={menu !== item.label}
                  className="rounded-md border border-line bg-paper p-2 lg:absolute lg:top-full lg:-left-5 lg:w-60 lg:shadow-2xl"
                >
                  {item.links.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={close}
                      className="flex min-h-11 items-center rounded-sm px-3 text-sm hover:bg-ink-3 aria-[current]:text-pine"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                onClick={close}
                className="flex min-h-12 items-center hover:text-pine aria-[current]:text-pine"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}

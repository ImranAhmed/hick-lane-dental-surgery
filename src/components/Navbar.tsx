import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, LazyMotion, m } from "framer-motion";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { NAV_LINKS, PHONE_DISPLAY, PHONE_HREF } from "../siteConfig";

const loadFeatures = () => import("./motionFeatures").then((mod) => mod.default);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  /**
   * The page is scroll-locked while the menu is open, so a plain anchor click
   * changes the hash but never scrolls. Unlock first, then scroll ourselves.
   * Links to other pages fall through to normal navigation.
   */
  function onMenuLinkClick(e: MouseEvent<HTMLAnchorElement>, href: string) {
    setOpen(false);
    const [path, hash] = href.split("#");
    if (!hash || (path || "/") !== window.location.pathname) return;
    const target = document.getElementById(hash);
    if (!target) return;
    e.preventDefault();
    document.body.style.overflow = "";
    history.pushState(null, "", href);
    // Give React a moment to close the menu and release the scroll lock first.
    window.setTimeout(() => {
      const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: "smooth",
      });
    }, 60);
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        open
          ? "border-b-2 border-ink bg-white"
          : scrolled
            ? "border-b-2 border-ink bg-white"
            : "border-b-2 border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8">
        <a href="/" className="shrink-0 rounded-lg">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-[15px] font-semibold text-ink transition hover:bg-ink hover:text-mint"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={PHONE_HREF}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-[15px] font-bold text-ink transition hover:bg-ink hover:text-mint md:inline-flex"
          >
            <Icon name="phone" className="h-4 w-4 text-ink" />
            {PHONE_DISPLAY}
          </a>
          <a href="/#book" className="btn-ink hidden !px-5 !py-2.5 sm:inline-flex">
            Book appointment
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-mint transition hover:bg-ink-deep lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      <LazyMotion features={loadFeatures} strict>
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden lg:hidden"
          >
            <nav aria-label="Mobile" className="mx-auto max-w-7xl px-5 pb-8 pt-2 sm:px-8">
              <ul className="divide-y-2 divide-ink/15">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => onMenuLinkClick(e, link.href)}
                      className="flex items-center justify-between py-4 font-display text-3xl font-bold tracking-tight text-ink"
                    >
                      {link.label}
                      <Icon name="arrow" className="h-5 w-5 text-ink" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <a href="/#book" onClick={(e) => onMenuLinkClick(e, "/#book")} className="btn-primary">
                  Book appointment
                </a>
                <a href={PHONE_HREF} className="btn-ghost">
                  <Icon name="phone" className="h-4 w-4" />
                  {PHONE_DISPLAY}
                </a>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
      </LazyMotion>
    </header>
  );
}

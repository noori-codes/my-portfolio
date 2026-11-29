"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { SocialIcons } from "@/components/SocialIcons";
import { site } from "@/lib/site";

function navHash(path: string) {
  const i = path.indexOf("#");
  return i >= 0 ? path.slice(i) : "";
}

const sectionIds = site.nav
  .map((item) => navHash(item.path).replace(/^#/, ""))
  .filter(Boolean);

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const onHome = pathname === "/";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScrollChrome = () => setScrolled(window.scrollY > 12);
    onScrollChrome();
    window.addEventListener("scroll", onScrollChrome, { passive: true });
    return () => window.removeEventListener("scroll", onScrollChrome);
  }, []);

  useEffect(() => {
    if (!onHome) {
      setActiveHash("");
      return;
    }

    const syncFromScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.28;
      let current = "";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        if (top <= marker) current = `#${id}`;
      }

      setActiveHash((prev) => (prev === current ? prev : current));
    };

    syncFromScroll();
    window.addEventListener("scroll", syncFromScroll, { passive: true });
    window.addEventListener("resize", syncFromScroll);
    window.addEventListener("hashchange", syncFromScroll);

    return () => {
      window.removeEventListener("scroll", syncFromScroll);
      window.removeEventListener("resize", syncFromScroll);
      window.removeEventListener("hashchange", syncFromScroll);
    };
  }, [onHome]);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const button = menuButtonRef.current;
    if (!panel || !button) return;

    const getFocusable = () => {
      const inPanel = [
        ...panel.querySelectorAll<HTMLElement>(FOCUSABLE),
      ];
      return [button, ...inPanel];
    };

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const firstInPanel = panel.querySelector<HTMLElement>(FOCUSABLE);
    (firstInPanel ?? button).focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }

      if (e.key !== "Tab") return;

      const focusables = getFocusable();
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      if (previouslyFocused?.isConnected) {
        previouslyFocused.focus();
      } else {
        button.focus();
      }
    };
  }, [open]);

  function isActive(path: string) {
    const target = navHash(path);
    if (!target) return false;
    return onHome && activeHash === target;
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-[background,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-b border-border/80 bg-background/75 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="page-shell flex h-full items-center gap-4">
        <BrandLogo size="md" priority wordmark />

        <div className="ml-auto hidden items-center gap-6 md:flex">
          <nav className="flex items-center gap-7" aria-label="Primary">
            {site.nav.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`nav-link${active ? " is-active" : ""}`}
                  aria-current={active ? "true" : undefined}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <span className="h-3.5 w-px bg-border" aria-hidden />

          <SocialIcons />
        </div>

        <div className="ml-auto flex items-center gap-1 md:hidden">
          <SocialIcons />
          <button
            ref={menuButtonRef}
            type="button"
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 border border-border bg-surface/80 transition-colors hover:border-accent/40"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`block h-px w-3.5 bg-foreground transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`block h-px w-3.5 bg-foreground ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-px w-3.5 bg-foreground transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {open ? (
        <nav
          ref={panelRef}
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="border-b border-border bg-background/95 px-5 py-5 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col">
            {site.nav.map((item) => {
              const active = isActive(item.path);
              return (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    className={`nav-link nav-link--mobile${active ? " is-active" : ""}`}
                    aria-current={active ? "true" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 flex flex-col gap-2.5 border-t border-border pt-5">
            <a
              href={site.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-muted transition-colors hover:text-accent"
            >
              GitHub ↗
            </a>
            <a
              href={site.contact.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-muted transition-colors hover:text-accent"
            >
              YouTube ↗
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

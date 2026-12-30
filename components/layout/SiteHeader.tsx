"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, RESUME_URL } from "@/lib/site";
import { useRouteTransition } from "@/components/layout/RouteTransitionProvider";

export function SiteHeader() {
  const pathname = usePathname();
  const { navigateWithWipe } = useRouteTransition();
  const [menuState, setMenuState] = useState<{ open: boolean; path: string }>({
    open: false,
    path: pathname,
  });
  const [scrolled, setScrolled] = useState(false);
  const [intersectingCream, setIntersectingCream] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const prevMenuOpen = useRef(false);

  const menuOpen = menuState.open && menuState.path === pathname;
  const closeMenu = () => setMenuState({ open: false, path: pathname });
  const toggleMenu = () =>
    setMenuState((prev) => {
      const currentlyOpen = prev.open && prev.path === pathname;
      return { open: !currentlyOpen, path: pathname };
    });

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    closeAfter = false
  ) => {
    if (closeAfter) closeMenu();
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    if (href === "/work" || href === "/ventures") {
      const normCurrent = pathname.replace(/\/$/, "") || "/";
      if (normCurrent !== href) {
        e.preventDefault();
        navigateWithWipe(href, {
          direction: href === "/ventures" ? "right" : "left",
          color: href === "/ventures" ? "#ac2431" : "#112932",
        });
      }
    } else if (href === "/" && pathname !== "/") {
      e.preventDefault();
      navigateWithWipe("/", {
        direction: pathname.startsWith("/ventures") ? "left" : "right",
        color: "#0a0a0a",
      });
    }
  };

  // Track scroll for opaque hairline border
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Invert header cleanly when crossing a cream SOZO chapter
  useEffect(() => {
    if (pathname === "/ventures/sozo") {
      return undefined;
    }

    const chapter = document.querySelector<HTMLElement>("[data-theme-chapter='cream']");
    if (!chapter) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIntersectingCream(entry.isIntersecting);
        }
      },
      {
        rootMargin: "-4% 0px -88% 0px",
        threshold: 0,
      }
    );

    observer.observe(chapter);
    return () => {
      observer.disconnect();
      setIntersectingCream(false);
    };
  }, [pathname]);

  // Focus management, body scroll lock, Escape handling
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      const frame = requestAnimationFrame(() => {
        firstMenuLinkRef.current?.focus();
      });

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setMenuState({ open: false, path: pathname });
        }
      };

      const mql = window.matchMedia("(min-width: 768px)");
      const handleMedia = (e: MediaQueryListEvent) => {
        if (e.matches) setMenuState({ open: false, path: pathname });
      };

      document.addEventListener("keydown", handleKeyDown);
      mql.addEventListener("change", handleMedia);

      return () => {
        cancelAnimationFrame(frame);
        document.body.style.overflow = "";
        document.removeEventListener("keydown", handleKeyDown);
        mql.removeEventListener("change", handleMedia);
      };
    }

    document.body.style.overflow = "";
    if (prevMenuOpen.current) {
      menuButtonRef.current?.focus();
    }
    return undefined;
  }, [menuOpen, pathname]);

  useEffect(() => {
    prevMenuOpen.current = menuOpen;
  }, [menuOpen]);

  const onCream = pathname === "/ventures/sozo" || intersectingCream;
  const creamActive = onCream && !menuOpen;

  return (
    <header
      className={[
        "sticky top-0 z-50 transition-colors duration-300",
        creamActive
          ? "header-cream bg-[#f2efe8] text-[#171717] border-b border-[#c9c6bd]"
          : scrolled || menuOpen
            ? "bg-[#0a0a0a] text-[#f2efe8] border-b border-[#262626]"
            : pathname === "/"
              ? "bg-[#020202] text-[#faf8f4] border-b border-transparent"
              : "bg-[#0a0a0a] text-[#f2efe8] border-b border-transparent",
      ].join(" ")}
    >
      <div className="ed-wrap flex h-[68px] items-center justify-between gap-4 md:h-[74px]">
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, "/")}
          aria-label="Chanakya Sree Harsha — Home"
          className="font-display inline-flex min-h-[44px] items-center text-[1.4rem] font-bold tracking-[-0.06em]"
        >
          <span>CSH</span>
          <span className={creamActive ? "text-[#8e1828]" : "text-[#d62839]"}>.</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={active ? "page" : undefined}
                className={[
                  "inline-flex min-h-[44px] items-center text-[0.9rem] font-medium transition-colors",
                  active
                    ? creamActive
                      ? "text-[#8e1828] font-semibold"
                      : "text-[#ff6675] font-semibold"
                    : creamActive
                      ? "text-[#171717] hover:text-[#8e1828]"
                      : "text-[#e5e2db] hover:text-[#ff6675]",
                ].join(" ")}
              >
                {link.label}
              </Link>
            );
          })}

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={[
              "inline-flex min-h-[44px] items-center gap-1.5 border px-4 text-[0.86rem] font-semibold transition-colors",
              creamActive
                ? "border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#f2efe8]"
                : "border-[#5a5a5a] text-[#f2efe8] hover:border-[#f2efe8] hover:bg-[#f2efe8] hover:text-[#0a0a0a]",
            ].join(" ")}
          >
            <span>Résumé</span>
            <span className="sr-only"> (opens PDF in a new tab)</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={[
              "inline-flex min-h-[44px] items-center gap-1 border px-3 text-[0.82rem] font-semibold transition-colors",
              creamActive
                ? "border-[#171717] text-[#171717]"
                : "border-[#4b4b4b] text-[#f2efe8]",
            ].join(" ")}
          >
            <span>Résumé</span>
            <span className="sr-only"> (opens PDF in a new tab)</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-dialog"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={[
              "inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 border px-3 text-[0.85rem] font-semibold transition-colors cursor-pointer",
              creamActive
                ? "border-[#171717] text-[#171717]"
                : "border-[#5a5a5a] text-[#f2efe8]",
            ].join(" ")}
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {/* Mobile full-width navigation panel */}
      {menuOpen && (
        <div
          id="mobile-nav-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 top-[68px] bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-[#262626] bg-[#0a0a0a] px-6 py-8 md:hidden"
        >
          <nav aria-label="Mobile menu links" className="flex flex-col">
            {NAV_LINKS.map((link, idx) => {
              const active =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  ref={idx === 0 ? firstMenuLinkRef : undefined}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, link.href, true)}
                  className={[
                    "font-display flex min-h-[60px] items-center justify-between border-b border-[#242424] py-4 text-[1.9rem] font-bold tracking-[-0.04em]",
                    active ? "text-[#ff6675]" : "text-[#f2efe8]",
                  ].join(" ")}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-5 w-5 text-[#a5a5a5]" aria-hidden="true" />
                </Link>
              );
            })}

            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="mt-8 inline-flex min-h-[52px] items-center justify-between border border-[#f2efe8] bg-[#f2efe8] px-5 text-[0.95rem] font-semibold text-[#0a0a0a]"
            >
              <span>Download Résumé (PDF)</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>

          <p className="mt-8 text-xs tracking-[0.08em] text-[#a5a5a5] uppercase">
            Press Escape to close
          </p>
        </div>
      )}
    </header>
  );
}

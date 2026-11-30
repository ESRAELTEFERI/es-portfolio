"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import { NAV_ITEMS, HERO_CONTENT } from "@/data/portfolio";

interface SiteHeaderProps {
  baseHref?: string;
}

/**
 * Adaptive single-tree header navigation using the native Popover API when collapsed,
 * ResizeObserver fit detection for wide viewports, CSS scroll-target-group scrollspy
 * with IntersectionObserver fallback, and a two-state theme override synced to
 * <meta name="color-scheme">.
 */
export function SiteHeader({ baseHref = "" }: SiteHeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const wasCollapsedWidthRef = useRef<number>(0);

  // Adaptive wide/collapsed layout without hardcoded breakpoints
  useLayoutEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let rafId = 0;

    const measureLayout = () => {
      const currentlyWide = header.classList.contains("is-wide");
      const currentWidth = header.getBoundingClientRect().width;

      // Avoid layout thrash while collapsed unless the header has grown wider
      if (!currentlyWide && wasCollapsedWidthRef.current > 0 && currentWidth <= wasCollapsedWidthRef.current) {
        return;
      }

      let wasOpen = false;
      try {
        wasOpen = menu.matches(":popover-open") || menu.classList.contains(":popover-open");
      } catch {
        wasOpen = menu.classList.contains(":popover-open");
      }

      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

      if (fitsInline) {
        header.classList.add("is-wide");
        menu.removeAttribute("popover");
        wasCollapsedWidthRef.current = 0;
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        wasCollapsedWidthRef.current = currentWidth;
        if (wasOpen && typeof menu.showPopover === "function") {
          try {
            menu.showPopover();
          } catch {
            // Ignore if popover cannot be reopened programmatically
          }
        }
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    measureLayout();

    const observer = new ResizeObserver(() => {
      measureLayout();
    });
    observer.observe(header);
    observer.observe(menu);

    let cancelled = false;
    if ("fonts" in document && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (cancelled) return;
        wasCollapsedWidthRef.current = 0;
        measureLayout();
      });
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  // Scrollspy: update active section link reliably on scroll, resize, and hash navigation
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const links = Array.from(menu.querySelectorAll<HTMLAnchorElement>("a[href^='#']"));
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const setActiveId = (activeId: string) => {
      links.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("target-current", isActive);
        link.setAttribute("aria-current", isActive ? "true" : "false");
      });
    };

    const computeActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 80) {
        setActiveId("home");
        return;
      }

      if (scrollY + viewportHeight >= docHeight - 24 && sections.length > 0) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      const probeY = scrollY + Math.min(180, viewportHeight * 0.28);
      let currentId = sections[0]?.id ?? "home";
      for (const section of sections) {
        if (section.offsetTop <= probeY) {
          currentId = section.id;
        }
      }
      setActiveId(currentId);
    };

    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        computeActiveSection();
      });
    };

    computeActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", computeActiveSection);
    window.addEventListener("resize", computeActiveSection);

    return () => {
      cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", computeActiveSection);
      window.removeEventListener("resize", computeActiveSection);
    };
  }, []);

  // Sync theme override across browser tabs
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== "color-scheme") return;
      const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
      if (!meta) return;
      const next = event.newValue === "light" || event.newValue === "dark" ? event.newValue : "light dark";
      meta.content = next;
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleToggleTheme = () => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (!meta) return;

    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const systemScheme = systemDark ? "dark" : "light";

    let stored: string | null = null;
    try {
      stored = localStorage.getItem("color-scheme");
    } catch {
      stored = null;
    }

    const currentRendered = stored === "light" || stored === "dark" ? stored : systemScheme;
    const target = currentRendered === "dark" ? "light" : "dark";

    try {
      if (target === systemScheme) {
        localStorage.removeItem("color-scheme");
        meta.content = "light dark";
      } else {
        localStorage.setItem("color-scheme", target);
        meta.content = target;
      }
    } catch {
      meta.content = target;
    }
  };

  const handleNavLinkClick = () => {
    const menu = menuRef.current;
    const header = headerRef.current;
    if (!menu || !header || header.classList.contains("is-wide")) return;
    if (typeof menu.hidePopover === "function") {
      try {
        menu.hidePopover();
      } catch {
        // Popover might already be closed
      }
    }
  };

  return (
    <header ref={headerRef} className="site-header">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div ref={innerRef} className="editorial-container header-inner">
        <a
          href={`${baseHref}#home`}
          className="font-serif text-lg font-medium tracking-tight text-[var(--ink)] no-underline hover:text-[var(--accent-blue)]"
        >
          {HERO_CONTENT.name}
        </a>

        <div className="flex items-center gap-2">
          <nav className="site-nav" aria-label="Primary">
            <button
              className="menu-button"
              type="button"
              popoverTarget="site-menu"
              popoverTargetAction="toggle"
              aria-controls="site-menu"
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              <span>Menu</span>
            </button>

            <ul
              ref={menuRef}
              id="site-menu"
              className="site-menu"
              {...({ popover: "auto" } as Record<string, string>)}
            >
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`${baseHref}#${item.id}`} onClick={handleNavLinkClick}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={handleToggleTheme}
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[var(--ink)] transition-colors hover:border-[var(--accent-blue)] cursor-pointer"
          >
            <span className="theme-option-dark items-center gap-1.5">
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
              <span className="visually-hidden">Switch to dark theme</span>
            </span>
            <span className="theme-option-light items-center gap-1.5">
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
              <span className="visually-hidden">Switch to light theme</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

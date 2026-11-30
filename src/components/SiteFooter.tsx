import React from "react";
import { SITE_METADATA } from "@/data/portfolio";

/** Semantic footer with copyright notice and essential external/CV links. */
export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="editorial-container flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
        <p className="text-sm text-[var(--ink-muted)]">
          © 2026 Esrael Teferi Tensay. All rights reserved.
        </p>

        <nav aria-label="Footer links">
          <ul className="flex flex-wrap items-center gap-4 text-sm">
            <li>
              <a
                href={SITE_METADATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent-blue)]"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={SITE_METADATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent-blue)]"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE_METADATA.email}`}
                className="inline-flex min-h-10 items-center text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent-blue)]"
              >
                Email
              </a>
            </li>
            <li>
              <a
                href={SITE_METADATA.cvPath}
                download="Esrael_teferi_Resume.pdf"
                className="inline-flex min-h-10 items-center rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 font-medium text-[var(--ink)] no-underline transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]"
              >
                Download CV
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

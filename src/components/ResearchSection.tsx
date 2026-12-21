import React from "react";
import { RESEARCH_ENTRIES, RESEARCH_INTERESTS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

/** Dedicated academic research, collaborative benchmarks, thesis work, and future graduate study focus. */
export function ResearchSection() {
  return (
    <section
      id="research"
      tabIndex={-1}
      aria-labelledby="research-heading"
      className="section-anchor border-b border-[var(--border)] py-16 sm:py-20"
    >
      <div className="editorial-container">
        <SectionHeading
          index="03 / Scholarship & Language Technology"
          title="Research & Publications"
          headingId="research-heading"
          subtitle="Published benchmark co-authorship, multilingual evaluation contributions, and undergraduate thesis research on Tigrigna speech recognition."
        />

        <div className="space-y-6">
          {RESEARCH_ENTRIES.map((entry) => (
            <article key={entry.id} className="editorial-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded border border-[var(--accent-green)]/40 bg-[var(--accent-green-soft)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--accent-green)]">
                    {entry.category}
                  </span>
                  <span className="font-mono text-xs text-[var(--ink-muted)]">
                    {entry.institutionOrVenue}
                  </span>
                </div>
                <span className="font-mono text-xs font-medium text-[var(--ink)]">
                  {entry.year}
                </span>
              </div>

              <div className="mt-5 grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h3 className="text-2xl font-medium leading-snug text-[var(--ink)]">
                    {entry.title}
                  </h3>
                  {entry.affiliation ? (
                    <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                      {entry.affiliation}
                    </p>
                  ) : null}
                  <p className="mt-2 text-sm font-medium text-[var(--accent-blue)]">
                    Role: {entry.role}
                  </p>
                  {entry.roleNote ? (
                    <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                      {entry.roleNote}
                    </p>
                  ) : null}

                  <ul
                    aria-label={`Methods for ${entry.title}`}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {entry.methods.map((method) => (
                      <li key={method} className="meta-pill">
                        {method}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 lg:col-span-7">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                      Overview
                    </h4>
                    <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                      {entry.abstract}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                      Individual Contribution
                    </h4>
                    <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-[var(--ink)] sm:text-base">
                      {entry.contribution}
                    </p>
                  </div>

                  {entry.links.length > 0 ? (
                    <div className="flex flex-wrap gap-3 pt-2">
                      {entry.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 text-sm font-medium text-[var(--ink)] no-underline transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]"
                        >
                          <span>{link.label}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Research Interests & Future Direction */}
        <div className="mt-12 editorial-card bg-[var(--surface-subtle)] p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-blue)]">
                Future Academic Direction
              </p>
              <h3 className="mt-2 text-2xl font-medium text-[var(--ink)] sm:text-3xl">
                Research Interests &amp; Graduate Study Goals
              </h3>
              <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[var(--ink)]">
                {RESEARCH_INTERESTS.intro}
              </p>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--ink)] sm:text-base">
                {RESEARCH_INTERESTS.topics.map((topic) => (
                  <li key={topic} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-blue)]"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>

              <p className="max-w-[65ch] border-t border-[var(--border)] pt-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                {RESEARCH_INTERESTS.closing}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from "react";
import { LEADERSHIP_ITEMS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

/** Dedicated leadership and community impact section given equal structural weight. */
export function LeadershipSection() {
  return (
    <section
      id="leadership"
      tabIndex={-1}
      aria-labelledby="leadership-heading"
      className="section-anchor border-b border-[var(--border)] py-16 sm:py-20"
    >
      <div className="editorial-container">
        <SectionHeading
          index="05 / Civic Engagement & Service"
          title="Leadership & Community Impact"
          headingId="leadership-heading"
          subtitle="Student-led mutual aid, educational volunteering, and community support in Tigray."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {LEADERSHIP_ITEMS.map((item) => (
            <article
              key={item.id}
              className="editorial-card flex flex-col justify-between p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3 font-mono text-xs">
                  <span className="text-[var(--accent-green)]">{item.role}</span>
                  {item.period ? (
                    <span className="text-[var(--ink-muted)]">{item.period}</span>
                  ) : null}
                </div>

                <h3 className="mt-4 text-2xl font-medium leading-snug text-[var(--ink)]">
                  {item.organization}
                </h3>

                <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                  {item.location}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {item.description}
                </p>
              </div>

              <ul
                aria-label={`Focus areas at ${item.organization}`}
                className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4"
              >
                {item.focusAreas.map((focus) => (
                  <li key={focus} className="meta-pill">
                    {focus}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

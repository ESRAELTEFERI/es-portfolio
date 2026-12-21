import React from "react";
import { ABOUT_PARAGRAPHS, EDUCATION, HERO_CONTENT } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

/** Biographical overview and formal education dossier. */
export function AboutSection() {
  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="section-anchor border-b border-[var(--border)] py-16 sm:py-20"
    >
      <div className="editorial-container">
        <SectionHeading
          index="01 / Profile"
          title="About Me"
          headingId="about-heading"
          subtitle="Engineering background, low-resource language technology, and social impact."
        />

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="max-w-[68ch] space-y-5 text-base leading-relaxed text-[var(--ink-muted)] lg:col-span-7">
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <aside className="space-y-5 lg:col-span-5">
            <div className="editorial-card p-6">
              <div className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--accent-green)]">
                Education
              </div>
              <h3 className="text-xl font-medium text-[var(--ink)]">
                {EDUCATION.institution}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--ink)]">
                {EDUCATION.degree}
              </p>
              <p className="mt-0.5 text-sm text-[var(--ink-muted)]">
                {EDUCATION.instituteNote}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-4 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Graduation
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--ink)]">
                    {EDUCATION.graduationDate}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    CGPA
                  </dt>
                  <dd className="mt-1 font-mono font-medium text-[var(--ink)]">
                    {EDUCATION.cgpa}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Location
                  </dt>
                  <dd className="mt-1 text-[var(--ink)]">{EDUCATION.location}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Examination Record
                  </dt>
                  <dd className="mt-1 text-[var(--ink)]">
                    {EDUCATION.highlights[0]}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="editorial-card p-6">
              <div className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--accent-blue)]">
                Background &amp; Languages
              </div>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Current Base
                  </dt>
                  <dd className="mt-0.5 text-[var(--ink)]">
                    {HERO_CONTENT.location}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Origin
                  </dt>
                  <dd className="mt-0.5 text-[var(--ink)]">
                    {HERO_CONTENT.origin}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Languages
                  </dt>
                  <dd className="mt-0.5 text-[var(--ink)]">
                    Tigrigna (Native) · Amharic (Fluent) · English (Fluent)
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

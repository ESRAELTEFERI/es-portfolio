import React from "react";
import {
  EXPERIENCE_SUMMARY,
  EXPERIENCES,
  type ExperienceClassification,
} from "@/data/portfolio";
import { DynamicDuration } from "./DynamicDuration";
import { SectionHeading } from "./SectionHeading";

const CLASSIFICATION_STYLES: Record<ExperienceClassification, string> = {
  "Professional Employment":
    "border-[var(--accent-green)]/40 bg-[var(--accent-green-soft)] text-[var(--accent-green)]",
  Internship:
    "border-[var(--accent-blue)]/40 bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]",
  "Technical Training":
    "border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink-muted)]",
};

/** Chronological software engineering experience, internship, and technical training timeline. */
export function ExperienceSection() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      aria-labelledby="experience-heading"
      className="section-anchor border-b border-[var(--border)] py-16 sm:py-20"
    >
      <div className="editorial-container">
        <SectionHeading
          index="02 / Engineering Practice"
          title="Experience"
          headingId="experience-heading"
          subtitle="Distinguishing professional enterprise employment, full-stack internship experience, and foundational programming training."
        />

        <div className="editorial-card mb-8 p-6 sm:p-7">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-baseline lg:justify-between">
            <h3 className="text-xl font-medium text-[var(--ink)] sm:text-2xl">
              {EXPERIENCE_SUMMARY.headline}
            </h3>
            <p className="max-w-[65ch] text-sm text-[var(--ink-muted)]">
              {EXPERIENCE_SUMMARY.clarification}
            </p>
          </div>

          <dl className="mt-5 grid gap-3 border-t border-[var(--border)] pt-5 sm:grid-cols-3">
            <div className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-green)]">
                Professional Employment
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
                Niyat Consultancy PLC
              </dd>
              <dd className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                Sept 2025 – Present (<DynamicDuration startYear={2025} startMonth={9} />)
              </dd>
            </div>

            <div className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-blue)]">
                Internship
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
                METNEE PLC
              </dd>
              <dd className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                Sept 2024 – Feb 2025 (6 months)
              </dd>
            </div>

            <div className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Technical Training
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
                Bluesky / Mekelle University
              </dd>
              <dd className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                2022 (6 months)
              </dd>
            </div>
          </dl>
        </div>

        <ol className="space-y-8">
          {EXPERIENCES.map((exp) => {
            const isTraining = exp.classification === "Technical Training";

            return (
              <li
                key={exp.id}
                className={`editorial-card ${
                  isTraining ? "bg-[var(--surface-subtle)]/45 p-5 sm:p-6" : "p-6 sm:p-8"
                }`}
              >
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <span
                      className={`inline-block rounded border px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider ${
                        CLASSIFICATION_STYLES[exp.classification]
                      }`}
                    >
                      {exp.classification}
                    </span>

                    <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[var(--accent-blue)]">
                      {exp.period}
                    </p>
                    {exp.durationStart ? (
                      <p className="mt-1 font-mono text-xs text-[var(--accent-green)]">
                        <DynamicDuration
                          startYear={exp.durationStart.year}
                          startMonth={exp.durationStart.month}
                          suffix=" · Ongoing"
                        />
                      </p>
                    ) : exp.durationNote ? (
                      <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                        {exp.durationNote}
                      </p>
                    ) : null}

                    <h3 className="mt-2 text-2xl font-medium text-[var(--ink)]">
                      {exp.organization}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[var(--ink)]">
                      {exp.role}
                    </p>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                      {exp.location}
                    </p>
                    {exp.projectLabel ? (
                      <p className="mt-3 inline-block rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-xs leading-relaxed text-[var(--ink)]">
                        {exp.projectLabel}
                      </p>
                    ) : null}
                  </div>

                  <div className="lg:col-span-8">
                    <p className="max-w-[68ch] text-base leading-relaxed text-[var(--ink-muted)]">
                      {exp.description}
                    </p>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--ink)] sm:text-base">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                              isTraining ? "bg-[var(--ink-muted)]" : "bg-[var(--accent-green)]"
                            }`}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.platformHighlights && exp.platformHighlights.length > 0 ? (
                      <div className="mt-7 space-y-4 border-t border-[var(--border)] pt-6">
                        <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                          Enterprise &amp; Production Platform Contributions
                        </h4>

                        <div className="space-y-4">
                          {exp.platformHighlights.map((platform) => (
                            <div
                              key={platform.name}
                              className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] p-4 sm:p-5"
                            >
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h5 className="font-serif text-lg font-medium text-[var(--ink)]">
                                  {platform.name}
                                </h5>
                                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-blue)]">
                                  {platform.scope}
                                </span>
                              </div>

                              <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[var(--ink-muted)]">
                                {platform.summary}
                              </p>

                              <ul
                                aria-label={`Technologies for ${platform.name}`}
                                className="mt-3 flex flex-wrap gap-1.5"
                              >
                                {platform.stack.map((item) => (
                                  <li
                                    key={item}
                                    className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink)]"
                                  >
                                    {item}
                                  </li>
                                ))}
                              </ul>

                              {platform.links && platform.links.length > 0 ? (
                                <div className="mt-3 flex flex-wrap gap-3">
                                  {platform.links.map((link) => (
                                    <a
                                      key={link.href}
                                      href={link.href}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex min-h-9 items-center gap-1 text-xs font-medium text-[var(--accent-blue)] underline underline-offset-4 hover:no-underline"
                                    >
                                      <span>{link.label}</span>
                                      <span aria-hidden="true">↗</span>
                                    </a>
                                  ))}
                                </div>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    <ul
                      aria-label={`Technologies for ${exp.organization}`}
                      className="mt-6 flex flex-wrap gap-2"
                    >
                      {exp.technologies.map((tech) => (
                        <li key={tech} className="meta-pill">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

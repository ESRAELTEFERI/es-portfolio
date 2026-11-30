import React from "react";
import { EXPERIENCES } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

/** Chronological software engineering experience record highlighting enterprise platforms. */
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
          subtitle="Full-stack enterprise e-commerce, modular backend APIs, multilingual web monorepos, and frontend engineering."
        />

        <ol className="space-y-8">
          {EXPERIENCES.map((exp) => (
            <li key={exp.id} className="editorial-card p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-blue)]">
                    {exp.period}
                  </p>
                  {exp.durationNote ? (
                    <p className="mt-1 font-mono text-xs text-[var(--accent-green)]">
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
                  <p className="max-w-[65ch] text-base leading-relaxed text-[var(--ink-muted)]">
                    {exp.description}
                  </p>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--ink)] sm:text-base">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-green)]"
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

                            <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--ink-muted)]">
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
                    aria-label={`Technologies used at ${exp.organization}`}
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
          ))}
        </ol>
      </div>
    </section>
  );
}

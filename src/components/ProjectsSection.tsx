import React from "react";
import Image from "next/image";
import { ARCHIVE_PROJECTS, SELECTED_PROJECTS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

/** Selected engineering and research projects ordered by technical relevance and evidence. */
export function ProjectsSection() {
  const leadTextProjects = SELECTED_PROJECTS.filter((p) => !p.image);
  const visualProjects = SELECTED_PROJECTS.filter((p) => Boolean(p.image));

  return (
    <section
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-heading"
      className="section-anchor border-b border-[var(--border)] py-16 sm:py-20"
    >
      <div className="editorial-container">
        <SectionHeading
          index="04 / Selected Work"
          title="Projects"
          headingId="projects-heading"
          subtitle="Enterprise multi-vendor e-commerce backends, Next.js monorepo platforms, corporate & logistics web apps, speech recognition research, and full-stack software systems."
        />

        {/* Enterprise, production, and research projects without fabricated visuals */}
        <div className="grid gap-6 md:grid-cols-2">
          {leadTextProjects.map((project) => (
            <article key={project.id} className="editorial-card flex flex-col p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-green)]">
                  {project.category}
                </span>
                {project.organization ? (
                  <span className="font-mono text-xs text-[var(--ink-muted)]">
                    {project.organization}
                  </span>
                ) : null}
              </div>

              <h3 className="mt-2 text-2xl font-medium leading-snug text-[var(--ink)]">
                {project.title}
              </h3>

              {project.architectureNote ? (
                <p className="mt-1.5 font-mono text-xs text-[var(--accent-blue)]">
                  {project.architectureNote}
                </p>
              ) : null}

              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                {project.description}
              </p>
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--ink)]">
                {project.details}
              </p>

              <ul
                aria-label={`Technologies for ${project.title}`}
                className="mt-5 flex flex-wrap gap-2"
              >
                {project.technologies.map((tech) => (
                  <li key={tech} className="meta-pill">
                    {tech}
                  </li>
                ))}
              </ul>

              {project.links.length > 0 ? (
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  {project.links.map((link) => (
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
            </article>
          ))}
        </div>

        {/* Projects accompanied by genuine verified UI screenshots */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visualProjects.map((project) => (
            <article
              key={project.id}
              className="editorial-card flex flex-col overflow-hidden"
            >
              {project.image ? (
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface-subtle)]">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 360px"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : null}

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-green)]">
                    {project.category}
                  </span>
                  {project.organization ? (
                    <span className="font-mono text-xs text-[var(--ink-muted)]">
                      {project.organization}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-2 text-xl font-medium text-[var(--ink)]">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {project.description}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">
                  {project.details}
                </p>

                <ul
                  aria-label={`Technologies for ${project.title}`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {project.technologies.map((tech) => (
                    <li key={tech} className="meta-pill">
                      {tech}
                    </li>
                  ))}
                </ul>

                {project.links.length > 0 ? (
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    {project.links.map((link) => (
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
            </article>
          ))}
        </div>

        {/* Additional Projects Archive */}
        <details className="editorial-card mt-8 p-5 sm:p-6">
          <summary className="cursor-pointer font-mono text-sm font-medium text-[var(--ink)]">
            Additional Projects Archive ({ARCHIVE_PROJECTS.length} earlier repositories)
          </summary>

          <ul className="mt-5 divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {ARCHIVE_PROJECTS.map((item) => (
              <li
                key={item.title}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-serif text-lg font-medium text-[var(--ink)]">
                      {item.title}
                    </span>
                    <span className="font-mono text-xs text-[var(--ink-muted)]">
                      {item.stack}
                    </span>
                  </div>
                  <p className="mt-1 max-w-[65ch] text-sm text-[var(--ink-muted)]">
                    {item.description}
                  </p>
                </div>

                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 text-sm font-medium text-[var(--ink)] no-underline transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]"
                >
                  <span>Repository</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}

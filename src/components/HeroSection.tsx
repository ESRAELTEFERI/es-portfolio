import React from "react";
import Image from "next/image";
import { EXPERIENCE_SUMMARY, HERO_CONTENT, SITE_METADATA } from "@/data/portfolio";
import { DynamicDuration } from "./DynamicDuration";

/** Editorial hero section pairing positioning narrative with verified portrait and credentials. */
export function HeroSection() {
  return (
    <section
      id="home"
      tabIndex={-1}
      aria-labelledby="hero-heading"
      className="section-anchor border-b border-[var(--border)] py-14 sm:py-20"
    >
      <div className="editorial-container grid items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14">
        <div className="lg:col-span-7 xl:col-span-8">
          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tracking-wider uppercase text-[var(--ink-muted)]">
            <span className="text-[var(--accent-green)]">{HERO_CONTENT.name}</span>
            <span aria-hidden="true">/</span>
            <span>{HERO_CONTENT.location}</span>
          </div>

          <h1
            id="hero-heading"
            className="text-4xl font-medium leading-[1.12] tracking-tight text-[var(--ink)] sm:text-5xl lg:text-[3.35rem]"
          >
            {HERO_CONTENT.headline}
          </h1>

          <p className="mt-4 font-mono text-xs tracking-wide text-[var(--accent-blue)] sm:text-sm">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="mt-7 max-w-[68ch] space-y-4 text-base leading-relaxed text-[var(--ink-muted)] sm:text-[1.0625rem]">
            {HERO_CONTENT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            {HERO_CONTENT.ctas.map((cta) =>
              cta.download ? (
                <a
                  key={cta.label}
                  href={cta.href}
                  download="Esrael_teferi_Resume.pdf"
                  className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] no-underline transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]"
                >
                  <svg
                    aria-hidden="true"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>{cta.label}</span>
                </a>
              ) : (
                <a
                  key={cta.label}
                  href={cta.href}
                  className={
                    cta.primary
                      ? "inline-flex min-h-11 items-center rounded-md bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-medium text-[var(--btn-primary-fg)] no-underline transition-opacity hover:opacity-90"
                      : "inline-flex min-h-11 items-center rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] no-underline transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]"
                  }
                >
                  {cta.label}
                </a>
              )
            )}
          </div>
        </div>

        <aside className="lg:col-span-5 xl:col-span-4">
          <div className="editorial-card mx-auto max-w-xs overflow-hidden lg:ml-auto lg:mr-0 lg:w-full lg:max-w-[23.5rem]">
            <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface-subtle)]">
              <Image
                src={SITE_METADATA.portraitPath}
                alt="Portrait of Esrael Teferi Tensay, software engineer and AI research contributor"
                width={853}
                height={1280}
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 320px, 360px"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <dl className="divide-y divide-[var(--border)] px-5 py-3 text-sm">
              <div className="py-2.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Current Role
                </dt>
                <dd className="mt-0.5 font-medium text-[var(--ink)]">
                  Software Developer (Full-Stack &amp; Backend), Niyat Consultancy PLC
                </dd>
                <dd className="mt-0.5 font-mono text-[11px] text-[var(--accent-green)]">
                  Sept 2025 – Present (<DynamicDuration startYear={2025} startMonth={9} />) · Web, Laravel &amp; .NET
                </dd>
              </div>
              <div className="py-2.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Overall Background
                </dt>
                <dd className="mt-0.5 font-medium text-[var(--ink)]">
                  {EXPERIENCE_SUMMARY.headline}
                </dd>
                <dd className="mt-0.5 text-xs text-[var(--ink-muted)]">
                  Niyat Consultancy PLC · METNEE Internship · Technical Training
                </dd>
              </div>
              <div className="py-2.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Education
                </dt>
                <dd className="mt-0.5 font-medium text-[var(--ink)]">
                  BSc CSE, Mekelle University (2025)
                </dd>
              </div>
              <div className="py-2.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Research Focus
                </dt>
                <dd className="mt-0.5 font-medium text-[var(--ink)]">
                  Tigrigna NLP, MT Evaluation &amp; Speech Technology
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}

import React from "react";

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  headingId: string;
}

/** Consistent editorial section heading with numbered index and optional lead line. */
export function SectionHeading({
  index,
  title,
  subtitle,
  headingId,
}: SectionHeadingProps) {
  return (
    <header className="mb-10 border-b border-[var(--border)] pb-5">
      <div className="mb-2 flex items-center gap-3 font-mono text-xs tracking-widest uppercase text-[var(--accent-green)]">
        <span>{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-[var(--border)]" />
      </div>
      <h2
        id={headingId}
        className="text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2.5 max-w-[65ch] text-base text-[var(--ink-muted)]">
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}

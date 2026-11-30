import React from "react";
import { SKILL_GROUPS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

/** Compact typographic capability matrix organized by engineering and research domain. */
export function SkillsSection() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-heading"
      className="section-anchor border-b border-[var(--border)] py-16 sm:py-20"
    >
      <div className="editorial-container">
        <SectionHeading
          index="06 / Capabilities"
          title="Technical Skills"
          headingId="skills-heading"
          subtitle="Verified languages, frameworks, machine learning areas, databases, and engineering tools."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="editorial-card p-6">
              <h3 className="border-b border-[var(--border)] pb-3 text-lg font-medium text-[var(--ink)]">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li key={skill} className="meta-pill">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

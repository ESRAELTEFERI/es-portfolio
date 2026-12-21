"use client";

import { useSyncExternalStore } from "react";

interface DynamicDurationProps {
  startYear: number;
  startMonth: number;
  prefix?: string;
  suffix?: string;
}

const subscribeNoop = () => () => {};

/** Formats whole-month elapsed tenure cleanly without inflating duration. */
export function formatElapsedSince(
  startYear: number,
  startMonth: number,
  referenceDate: Date
): string {
  const totalMonths = Math.max(
    1,
    (referenceDate.getFullYear() - startYear) * 12 +
      (referenceDate.getMonth() + 1 - startMonth)
  );
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const yearLabel = years > 0 ? `${years} ${years === 1 ? "year" : "years"}` : "";
  const monthLabel =
    months > 0 ? `${months} ${months === 1 ? "month" : "months"}` : "";

  if (yearLabel && monthLabel) return `${yearLabel}, ${monthLabel}`;
  return yearLabel || monthLabel || "1 month";
}

/** Client-synchronized tenure display computed dynamically from a start month/year. */
export function DynamicDuration({
  startYear,
  startMonth,
  prefix = "",
  suffix = "",
}: DynamicDurationProps) {
  const elapsed = useSyncExternalStore(
    subscribeNoop,
    () => formatElapsedSince(startYear, startMonth, new Date()),
    () => formatElapsedSince(startYear, startMonth, new Date())
  );

  return (
    <span suppressHydrationWarning>
      {prefix}
      {elapsed}
      {suffix}
    </span>
  );
}

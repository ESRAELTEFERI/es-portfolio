import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader baseHref="/" />

      <main
        id="main-content"
        className="editorial-container flex flex-1 flex-col justify-center py-20"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-green)]">
          404 / Page Not Found
        </p>
        <h1 className="mt-3 text-4xl font-medium tracking-tight text-[var(--ink)] sm:text-5xl">
          The requested page does not exist.
        </h1>
        <p className="mt-4 max-w-[55ch] text-base text-[var(--ink-muted)]">
          The portfolio is served from the root path. Return to the main page to
          explore experience, research, projects, and leadership records.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-md bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-medium text-[var(--btn-primary-fg)] no-underline transition-opacity hover:opacity-90"
          >
            Return to Portfolio
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

import Link from "next/link";
import { Banner } from "@/components/ui/banner";

interface PlaceholderPageProps {
  title: string;
  subtitle: string;
}

export function PlaceholderPage({ title, subtitle }: PlaceholderPageProps) {
  return (
    <main id="main-content">
      <Banner title={title} subtitle={subtitle} />
      <section className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-[var(--brand-primary)]">
          Coming soon
        </p>
        <h2 className="mt-2 text-2xl font-bold text-[var(--ink-primary)]">
          {title} content is not part of this test scope
        </h2>
        <p className="mt-3 text-base text-[var(--ink-secondary)]">
          This route exists so header navigation and active menu states work across pages.
        </p>
        <Link
          href="/ideas"
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[var(--brand-primary)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-primary-hover)]"
        >
          View Ideas
        </Link>
      </section>
    </main>
  );
}

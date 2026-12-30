import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--surface-page)]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-[var(--ink-secondary)] sm:flex-row sm:items-center sm:px-6 lg:px-10">
        <p>Suitmedia Ideas</p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
          <Link href="/work" className="hover:text-[var(--ink-primary)] hover:underline">
            Work
          </Link>
          <Link href="/about" className="hover:text-[var(--ink-primary)] hover:underline">
            About
          </Link>
          <Link href="/services" className="hover:text-[var(--ink-primary)] hover:underline">
            Services
          </Link>
          <Link href="/ideas" className="hover:text-[var(--ink-primary)] hover:underline">
            Ideas
          </Link>
          <Link href="/careers" className="hover:text-[var(--ink-primary)] hover:underline">
            Careers
          </Link>
          <Link href="/contact" className="hover:text-[var(--ink-primary)] hover:underline">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}

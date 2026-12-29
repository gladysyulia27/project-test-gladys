"use client";

interface PaginationProps {
  currentPage: number;
  lastPage: number;
  onPageChange: (page: number) => void;
}

function getVisiblePages(currentPage: number, lastPage: number): number[] {
  const maxButtons = 5;
  if (lastPage <= maxButtons) {
    return Array.from({ length: lastPage }, (_, index) => index + 1);
  }

  let start = Math.max(1, currentPage - 2);
  let end = start + maxButtons - 1;

  if (end > lastPage) {
    end = lastPage;
    start = Math.max(1, end - maxButtons + 1);
  }

  const pages: number[] = [];
  for (let p = start; p <= end; p += 1) {
    pages.push(p);
  }
  return pages;
}

export function Pagination({
  currentPage,
  lastPage,
  onPageChange,
}: PaginationProps) {
  if (lastPage <= 1) return null;

  const pages = getVisiblePages(currentPage, lastPage);
  const isFirst = currentPage <= 1;
  const isLast = currentPage >= lastPage;

  const baseButton =
    "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-2 text-sm font-medium transition-colors";

  return (
    <nav
      aria-label="Pagination"
      className="mt-12 flex flex-wrap items-center justify-center gap-1.5"
    >
      <button
        type="button"
        disabled={isFirst}
        onClick={() => onPageChange(1)}
        aria-label="First page"
        className={`${baseButton} text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] active:bg-neutral-200 disabled:text-neutral-400 disabled:hover:bg-transparent`}
      >
        <span aria-hidden="true">&laquo;</span>
      </button>

      <button
        type="button"
        disabled={isFirst}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
        className={`${baseButton} text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] active:bg-neutral-200 disabled:text-neutral-400 disabled:hover:bg-transparent`}
      >
        <span aria-hidden="true">&lsaquo;</span>
      </button>

      {pages.map((page) => {
        const active = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={active ? "page" : undefined}
            aria-label={`Page ${page}`}
            className={`${baseButton} ${
              active
                ? "bg-[var(--brand-primary)] font-semibold text-white hover:bg-[var(--brand-primary-hover)]"
                : "text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] active:bg-neutral-200"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        disabled={isLast}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
        className={`${baseButton} text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] active:bg-neutral-200 disabled:text-neutral-400 disabled:hover:bg-transparent`}
      >
        <span aria-hidden="true">&rsaquo;</span>
      </button>

      <button
        type="button"
        disabled={isLast}
        onClick={() => onPageChange(lastPage)}
        aria-label="Last page"
        className={`${baseButton} text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] active:bg-neutral-200 disabled:text-neutral-400 disabled:hover:bg-transparent`}
      >
        <span aria-hidden="true">&raquo;</span>
      </button>
    </nav>
  );
}

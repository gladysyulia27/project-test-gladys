"use client";

import { usePathname, useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { Pagination } from "@/components/ui/pagination";
import { IdeaCard } from "@/features/ideas/components/idea-card";
import { IdeaModal } from "@/features/ideas/components/idea-modal";
import {
  ALLOWED_PAGE_SIZES,
  type IdeaItem,
  type IdeasResponse,
  type PageSizeOption,
  type SortOption,
} from "@/features/ideas/types";

interface IdeasSectionProps {
  size: PageSizeOption;
  sort: SortOption;
  initialData: IdeasResponse | null;
  errorMessage: string | null;
}

export function IdeasSection({
  size,
  sort,
  initialData,
  errorMessage,
}: IdeasSectionProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const [selectedIdea, setSelectedIdea] = useState<IdeaItem | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const listTopRef = useRef<HTMLElement>(null);

  const updateQuery = (
    next: { page: number; size: PageSizeOption; sort: SortOption },
    scrollToList = false
  ) => {
    const params = new URLSearchParams();
    params.set("page", String(next.page));
    params.set("size", String(next.size));
    params.set("sort", next.sort);
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    });

    if (scrollToList && listTopRef.current) {
      const y =
        listTopRef.current.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  const handleSizeChange = (nextSize: PageSizeOption) => {
    updateQuery({ page: 1, size: nextSize, sort });
  };

  const handleSortChange = (nextSort: SortOption) => {
    updateQuery({ page: 1, size, sort: nextSort });
  };

  const handlePageChange = (nextPage: number) => {
    updateQuery({ page: nextPage, size, sort }, true);
  };

  const handleSelectIdea = (idea: IdeaItem, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelectedIdea(idea);
  };

  const handleCloseModal = () => {
    setSelectedIdea(null);
    lastTriggerRef.current?.focus();
  };

  const ideas = initialData?.data ?? [];
  const meta = initialData?.meta ?? null;

  const showingText = (() => {
    if (errorMessage) return "Unable to load items";
    if (!meta || meta.total === 0 || meta.from === null || meta.to === null) {
      return "Showing 0 of 0";
    }
    return `Showing ${meta.from} - ${meta.to} of ${meta.total}`;
  })();

  return (
    <section
      ref={listTopRef}
      aria-labelledby="ideas-list-heading"
      className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 md:pt-12 lg:px-10"
    >
      <h2 id="ideas-list-heading" className="sr-only">
        Published Ideas
      </h2>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p
          aria-live="polite"
          className="text-sm font-medium text-[var(--ink-primary)]"
        >
          {showingText}
        </p>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2.5">
            <label
              htmlFor="per-page-select"
              className="text-sm font-medium text-[var(--ink-primary)]"
            >
              Show per page:
            </label>
            <select
              id="per-page-select"
              value={size}
              onChange={(event) =>
                handleSizeChange(Number(event.target.value) as PageSizeOption)
              }
              className="min-h-[44px] rounded-full border border-[var(--border-control)] bg-white px-4 py-2 text-sm font-medium text-[var(--ink-primary)]"
            >
              {ALLOWED_PAGE_SIZES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2.5">
            <label
              htmlFor="sort-select"
              className="text-sm font-medium text-[var(--ink-primary)]"
            >
              Sort by:
            </label>
            <select
              id="sort-select"
              value={sort}
              onChange={(event) =>
                handleSortChange(event.target.value as SortOption)
              }
              className="min-h-[44px] rounded-full border border-[var(--border-control)] bg-white px-4 py-2 text-sm font-medium text-[var(--ink-primary)]"
            >
              <option value="-published_at">Newest</option>
              <option value="published_at">Oldest</option>
            </select>
          </div>
        </div>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="mt-8 rounded-lg border border-red-200 bg-red-50 p-6 text-center"
        >
          <p className="text-sm font-medium text-red-800">{errorMessage}</p>
          <button
            type="button"
            onClick={() => router.refresh()}
            className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--brand-primary)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-primary-hover)]"
          >
            Try Again
          </button>
        </div>
      ) : ideas.length === 0 ? (
        <div className="mt-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-10 text-center">
          <p className="text-sm text-[var(--ink-secondary)]">
            No ideas found for this page.
          </p>
        </div>
      ) : (
        <>
          <div
            className={`mt-8 grid grid-cols-1 gap-6 transition-opacity duration-200 sm:grid-cols-2 lg:grid-cols-4 ${
              isPending ? "opacity-60" : "opacity-100"
            }`}
          >
            {ideas.map((idea) => (
              <IdeaCard
                key={idea.id}
                idea={idea}
                onSelect={handleSelectIdea}
              />
            ))}
          </div>

          {meta ? (
            <Pagination
              currentPage={meta.current_page}
              lastPage={meta.last_page}
              onPageChange={handlePageChange}
            />
          ) : null}
        </>
      )}

      <IdeaModal idea={selectedIdea} onClose={handleCloseModal} />
    </section>
  );
}

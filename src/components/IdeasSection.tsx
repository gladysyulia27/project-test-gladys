"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { IdeaCard } from "@/components/IdeaCard";
import { IdeaModal } from "@/components/IdeaModal";
import { Pagination } from "@/components/Pagination";
import {
  ALLOWED_PAGE_SIZES,
  parsePage,
  parsePageSize,
  parseSort,
  type IdeaItem,
  type IdeasMeta,
  type IdeasResponse,
  type PageSizeOption,
  type SortOption,
} from "@/types/ideas";

export function IdeasSection() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const page = parsePage(searchParams.get("page"));
  const size = parsePageSize(searchParams.get("size"));
  const sort = parseSort(searchParams.get("sort"));

  const [ideas, setIdeas] = useState<IdeaItem[]>([]);
  const [meta, setMeta] = useState<IdeasMeta | null>(null);
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [retryCount, setRetryCount] = useState(0);

  const [selectedIdea, setSelectedIdea] = useState<IdeaItem | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const listTopRef = useRef<HTMLElement>(null);

  const updateQuery = useCallback(
    (next: { page: number; size: PageSizeOption; sort: SortOption }, scrollToList = false) => {
      const params = new URLSearchParams();
      params.set("page", String(next.page));
      params.set("size", String(next.size));
      params.set("sort", next.sort);
      router.push(`${pathname}?${params.toString()}`, { scroll: false });

      if (scrollToList && listTopRef.current) {
        const y = listTopRef.current.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    },
    [pathname, router]
  );

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    setErrorMessage("");

    const params = new URLSearchParams();
    params.set("page[number]", String(page));
    params.set("page[size]", String(size));
    params.append("append[]", "small_image");
    params.append("append[]", "medium_image");
    params.set("sort", sort);

    fetch(`/api/ideas?${params.toString()}`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}.`);
        }
        return (await response.json()) as IdeasResponse;
      })
      .then((payload) => {
        setIdeas(payload.data ?? []);
        setMeta(payload.meta ?? null);
        setStatus("success");
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Could not load ideas from the server."
        );
        setStatus("error");
      });

    return () => controller.abort();
  }, [page, size, sort, retryCount]);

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

  const showingText = (() => {
    if (status === "loading") return "Loading ideas...";
    if (status === "error") return "Unable to load items";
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
              className="min-h-[44px] min-w-[96px] rounded-full border border-[var(--border-control)] bg-white px-4 py-2 text-base font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] sm:text-sm"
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
              htmlFor="sort-by-select"
              className="text-sm font-medium text-[var(--ink-primary)]"
            >
              Sort by:
            </label>
            <select
              id="sort-by-select"
              value={sort}
              onChange={(event) =>
                handleSortChange(event.target.value as SortOption)
              }
              className="min-h-[44px] min-w-[132px] rounded-full border border-[var(--border-control)] bg-white px-4 py-2 text-base font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] sm:text-sm"
            >
              <option value="-published_at">Newest</option>
              <option value="published_at">Oldest</option>
            </select>
          </div>
        </div>
      </div>

      {status === "loading" ? (
        <div
          aria-busy="true"
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {Array.from({ length: Math.min(size, 8) }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-white"
            >
              <div className="aspect-[4/3] w-full bg-neutral-200" />
              <div className="space-y-2.5 px-5 pb-6 pt-4">
                <div className="h-3 w-24 rounded bg-neutral-200" />
                <div className="h-4 w-full rounded bg-neutral-200" />
                <div className="h-4 w-4/5 rounded bg-neutral-200" />
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {status === "error" ? (
        <div
          role="alert"
          className="mt-8 rounded-lg border border-[var(--border-control)] bg-[var(--surface-subtle)] p-6 text-center"
        >
          <p className="text-base font-semibold text-[var(--ink-primary)]">
            Failed to load ideas
          </p>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            {errorMessage || "The Suitmedia API could not be reached right now."}
          </p>
          <button
            type="button"
            onClick={() => setRetryCount((prev) => prev + 1)}
            className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[var(--brand-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-primary-hover)]"
          >
            Try again
          </button>
        </div>
      ) : null}

      {status === "success" && ideas.length === 0 ? (
        <div className="mt-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-8 text-center">
          <p className="text-base font-semibold text-[var(--ink-primary)]">
            No ideas on this page
          </p>
          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
            The selected page number is beyond the available results.
          </p>
          <button
            type="button"
            onClick={() => updateQuery({ page: 1, size: 10, sort: "-published_at" })}
            className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[var(--brand-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-primary-hover)]"
          >
            Return to page 1
          </button>
        </div>
      ) : null}

      {status === "success" && ideas.length > 0 ? (
        <>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
      ) : null}

      <IdeaModal idea={selectedIdea} onClose={handleCloseModal} />
    </section>
  );
}

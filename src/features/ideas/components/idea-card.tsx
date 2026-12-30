"use client";

import Image from "next/image";
import { useState } from "react";
import { formatIdeaDate, type IdeaItem } from "@/features/ideas/types";

interface IdeaCardProps {
  idea: IdeaItem;
  onSelect: (idea: IdeaItem, trigger: HTMLButtonElement) => void;
}

function buildThumbnailCandidates(idea: IdeaItem): string[] {
  const rawUrls = [
    idea.medium_image?.[0]?.url,
    idea.small_image?.[0]?.url,
  ].filter((url): url is string => Boolean(url));

  const candidates: string[] = [];
  for (const url of rawUrls) {
    // assets.suitdev.com currently returns 403; the same storage paths are served on suitmedia.static-assets.id.
    if (url.includes("://assets.suitdev.com/")) {
      const mirrored = url.replace(
        "://assets.suitdev.com/",
        "://suitmedia.static-assets.id/"
      );
      if (!candidates.includes(mirrored)) candidates.push(mirrored);
    }
    if (!candidates.includes(url)) candidates.push(url);
  }
  return candidates;
}

export function IdeaCard({ idea, onSelect }: IdeaCardProps) {
  const urls = buildThumbnailCandidates(idea);

  const [sourceIndex, setSourceIndex] = useState(0);
  const currentUrl = urls[sourceIndex];
  const formattedDate = formatIdeaDate(idea.published_at);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)] transition-shadow duration-200 hover:shadow-[0_6px_20px_rgba(0,0,0,0.10)]">
      <button
        type="button"
        onClick={(event) => onSelect(idea, event.currentTarget)}
        className="group flex h-full w-full flex-col text-left focus-visible:outline-offset-[-3px]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface-subtle)]">
          {currentUrl ? (
            <Image
              src={currentUrl}
              alt={idea.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              onError={() => setSourceIndex((prev) => prev + 1)}
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-[var(--surface-subtle)] px-4 text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                Suitmedia Ideas
              </span>
              <span className="text-xs text-[var(--ink-secondary)]">
                Thumbnail unavailable
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col px-5 pb-6 pt-4">
          <time
            dateTime={idea.published_at}
            className="text-xs font-medium uppercase tracking-wide text-[var(--ink-secondary)]"
          >
            {formattedDate}
          </time>
          <h3 className="line-clamp-3-title mt-1.5 text-[17px] font-semibold leading-[1.4] text-[var(--ink-primary)] group-hover:text-[var(--brand-primary)]">
            {idea.title}
          </h3>
        </div>
      </button>
    </article>
  );
}

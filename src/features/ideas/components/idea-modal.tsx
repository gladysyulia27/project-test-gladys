"use client";

import { useEffect, useMemo, useRef } from "react";
import { formatIdeaDate, type IdeaItem } from "@/features/ideas/types";

interface IdeaModalProps {
  idea: IdeaItem | null;
  onClose: () => void;
}

function extractParagraphs(html: string): string[] {
  if (!html) return [];
  const withBreaks = html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|h[1-6])>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;|&rsquo;/gi, "'")
    .replace(/&lsquo;/gi, "'")
    .replace(/&ldquo;|&rdquo;/gi, '"')
    .replace(/&ndash;/gi, "–")
    .replace(/&mdash;/gi, "—")
    .replace(/&hellip;/gi, "…")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");

  return withBreaks
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter((line) => line.length > 0);
}

export function IdeaModal({ idea, onClose }: IdeaModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (idea) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [idea]);

  const paragraphs = useMemo(
    () => (idea ? extractParagraphs(idea.content) : []),
    [idea]
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="idea-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      className="m-auto max-h-[85vh] w-[min(92vw,720px)] rounded-xl border border-[var(--border-subtle)] bg-white p-0 text-[var(--ink-primary)] shadow-2xl backdrop:bg-black/60"
    >
      {idea ? (
        <div className="flex max-h-[85vh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-5">
            <div className="min-w-0">
              <time
                dateTime={idea.published_at}
                className="text-xs font-medium uppercase tracking-wide text-[var(--ink-secondary)]"
              >
                {formatIdeaDate(idea.published_at)}
              </time>
              <h2
                id="idea-modal-title"
                className="mt-1 text-xl font-bold leading-snug text-[var(--ink-primary)] sm:text-2xl"
              >
                {idea.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close article dialog"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-md border border-[var(--border-control)] text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-subtle)] active:bg-neutral-200"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M5 5L15 15M15 5L5 15" />
              </svg>
            </button>
          </div>

          <div className="overflow-y-auto px-6 py-5">
            {paragraphs.length > 0 ? (
              <div className="space-y-4 text-[15px] leading-relaxed text-[var(--ink-primary)]">
                {paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[var(--ink-secondary)]">
                No article body is available for this post.
              </p>
            )}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { Banner } from "@/components/ui/banner";
import { env } from "@/lib/env";
import { IdeasSection } from "@/features/ideas/components/ideas-section";
import { getIdeas } from "@/features/ideas/queries";
import {
  parsePage,
  parsePageSize,
  parseSort,
  type PageSizeOption,
  type SortOption,
} from "@/features/ideas/types";

export const metadata: Metadata = {
  title: "Ideas",
  description: "Where all our great things begin.",
};

interface IdeasPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

async function IdeasLoader({
  page,
  size,
  sort,
}: {
  page: number;
  size: PageSizeOption;
  sort: SortOption;
}) {
  const result = await getIdeas({ page, size, sort });

  return (
    <IdeasSection
      size={size}
      sort={sort}
      initialData={result.ok ? result.data : null}
      errorMessage={result.ok ? null : result.error}
    />
  );
}

export default async function IdeasPage({ searchParams }: IdeasPageProps) {
  const resolvedParams = await searchParams;
  const page = parsePage(resolvedParams.page);
  const size = parsePageSize(resolvedParams.size);
  const sort = parseSort(resolvedParams.sort);

  return (
    <main id="main-content">
      <Banner
        title="Ideas"
        subtitle="Where all our great things begin"
        imageUrl={env.bannerImageUrl}
      />
      <Suspense
        fallback={
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10">
            <p className="text-sm text-[var(--ink-secondary)]">
              Loading ideas...
            </p>
          </section>
        }
      >
        <IdeasLoader page={page} size={size} sort={sort} />
      </Suspense>
    </main>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { Banner } from "@/components/Banner";
import { IdeasSection } from "@/components/IdeasSection";

export const metadata: Metadata = {
  title: "Ideas",
  description: "Where all our great things begin.",
};

export default function IdeasPage() {
  return (
    <main id="main-content">
      <Banner
        title="Ideas"
        subtitle="Where all our great things begin"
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
        <IdeasSection />
      </Suspense>
    </main>
  );
}

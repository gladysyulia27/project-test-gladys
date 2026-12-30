"use client";

export default function IdeasError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10">
      <div
        role="alert"
        className="rounded-lg border border-red-200 bg-red-50 p-8 text-center"
      >
        <h1 className="text-lg font-semibold text-red-900">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-red-800">
          Unable to load ideas right now. Please try again.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--brand-primary)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-primary-hover)]"
        >
          Try Again
        </button>
      </div>
    </main>
  );
}

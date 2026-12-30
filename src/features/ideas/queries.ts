import "server-only";
import {
  ideasResponseSchema,
} from "./schemas";
import type {
  IdeasResponse,
  PageSizeOption,
  SortOption,
} from "./types";

const UPSTREAM_API = "https://suitmedia-backend.suitdev.com/api/ideas";

export type GetIdeasResult =
  | { ok: true; data: IdeasResponse }
  | { ok: false; error: string };

export async function getIdeas(params: {
  page: number;
  size: PageSizeOption;
  sort: SortOption;
}): Promise<GetIdeasResult> {
  const upstreamUrl = new URL(UPSTREAM_API);
  upstreamUrl.searchParams.set("page[number]", String(params.page));
  upstreamUrl.searchParams.set("page[size]", String(params.size));
  upstreamUrl.searchParams.append("append[]", "small_image");
  upstreamUrl.searchParams.append("append[]", "medium_image");
  upstreamUrl.searchParams.set("sort", params.sort);

  try {
    const response = await fetch(upstreamUrl.toString(), {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return {
        ok: false,
        error: `Upstream API responded with status ${response.status}.`,
      };
    }

    const json: unknown = await response.json();
    const parsed = ideasResponseSchema.safeParse(json);

    if (!parsed.success) {
      return {
        ok: false,
        error: "Invalid response format from Suitmedia Ideas API.",
      };
    }

    return { ok: true, data: parsed.data };
  } catch {
    return {
      ok: false,
      error: "Unable to reach Suitmedia Ideas API.",
    };
  }
}

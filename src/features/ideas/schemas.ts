import { z } from "zod";

export const ideaImageSchema = z.object({
  id: z.number(),
  mime: z.string(),
  file_name: z.string(),
  url: z.string().url(),
});

export const ideaItemSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.string(),
  content: z.string(),
  published_at: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
  small_image: z.array(ideaImageSchema).optional(),
  medium_image: z.array(ideaImageSchema).optional(),
});

export const ideasMetaSchema = z.object({
  current_page: z.number(),
  from: z.number().nullable(),
  last_page: z.number(),
  per_page: z.number(),
  to: z.number().nullable(),
  total: z.number(),
});

export const ideasResponseSchema = z.object({
  data: z.array(ideaItemSchema),
  meta: ideasMetaSchema,
});

export type IdeaImage = z.infer<typeof ideaImageSchema>;
export type IdeaItem = z.infer<typeof ideaItemSchema>;
export type IdeasMeta = z.infer<typeof ideasMetaSchema>;
export type IdeasResponse = z.infer<typeof ideasResponseSchema>;

export type SortOption = "-published_at" | "published_at";
export type PageSizeOption = 10 | 20 | 50;

export const ALLOWED_PAGE_SIZES: readonly PageSizeOption[] = [10, 20, 50];
export const ALLOWED_SORTS: readonly SortOption[] = [
  "-published_at",
  "published_at",
];

export function parsePage(value: string | string[] | undefined | null): number {
  const raw = Array.isArray(value) ? value[0] : value;
  const num = Number(raw);
  if (!Number.isInteger(num) || num < 1) return 1;
  return num;
}

export function parsePageSize(
  value: string | string[] | undefined | null
): PageSizeOption {
  const raw = Array.isArray(value) ? value[0] : value;
  const num = Number(raw);
  if (num === 10 || num === 20 || num === 50) return num;
  return 10;
}

export function parseSort(
  value: string | string[] | undefined | null
): SortOption {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === "published_at" || raw === "-published_at") return raw;
  return "-published_at";
}

export function formatIdeaDate(dateString: string): string {
  const normalized = dateString.includes("T")
    ? dateString
    : dateString.replace(" ", "T");
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return dateString;
  const day = date.getDate();
  const month = date
    .toLocaleString("en-US", { month: "long" })
    .toUpperCase();
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

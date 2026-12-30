export interface IdeaImage {
  id: number;
  mime: string;
  file_name: string;
  url: string;
}

export interface IdeaItem {
  id: number;
  slug: string;
  title: string;
  content: string;
  published_at: string;
  created_at: string;
  updated_at: string;
  small_image?: IdeaImage[];
  medium_image?: IdeaImage[];
}

export interface IdeasMeta {
  current_page: number;
  from: number | null;
  last_page: number;
  per_page: number;
  to: number | null;
  total: number;
}

export interface IdeasResponse {
  data: IdeaItem[];
  meta: IdeasMeta;
}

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

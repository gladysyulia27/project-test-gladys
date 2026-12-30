import "server-only";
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

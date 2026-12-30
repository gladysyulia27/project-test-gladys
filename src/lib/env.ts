import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_BANNER_IMAGE_URL: z
    .string()
    .url()
    .optional()
    .or(z.literal("")),
});

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_BANNER_IMAGE_URL: process.env.NEXT_PUBLIC_BANNER_IMAGE_URL,
});

export const env = {
  bannerImageUrl:
    parsed.success && parsed.data.NEXT_PUBLIC_BANNER_IMAGE_URL
      ? parsed.data.NEXT_PUBLIC_BANNER_IMAGE_URL
      : "/images/ideas-banner.svg",
};

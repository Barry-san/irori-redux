import { z } from "zod";

export const createPostSchema = z.object({
  title: z.string().trim().min(3).max(200),
  content: z.string().max(5000).min(10).trim(),
  subtitle: z.string().max(400).optional(),
  coverImage: z.url(),
});

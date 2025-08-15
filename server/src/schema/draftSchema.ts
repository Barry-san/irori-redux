import z from "zod";

export const createDraftSchema = z.object({
  title: z.string(),
  content: z.string().optional(),
});

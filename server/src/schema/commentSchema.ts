import { z } from "zod";
export const createCommentSchema = z.object({
  content: z.string().max(400, { message: "Maximum of 400 characters" }),
});

import { Hono } from "hono";
import z from "zod";
import commentsService from "./comments.service";
import { createCommentSchema } from "@server/schema/commentSchema";
import { validator } from "hono/validator";
import { isAuthenticated } from "@server/middlewares/auth";

export const commentRoutes = new Hono().basePath("/comments");

commentRoutes
  .get("/:postId", async (c) => {
    const toNum = z.coerce.number();
    const postId = toNum.parse(c.req.param("postId"));
    const pageNumber = c.req.query("page")
      ? toNum.parse(c.req.query("page"))
      : undefined;
    const comments = await commentsService.getPostComments(postId, pageNumber);
    return c.json({ data: comments });
  })
  .post(
    "/:postId",
    isAuthenticated,
    validator("json", (values) => createCommentSchema.parse(values)),
    async (c) => {
      const user = c.get("user");
      const comment = c.req.valid("json");
      const toNum = z.coerce.number();
      const postId = toNum.parse(c.req.param("postId"));
      const comments = await commentsService.createComment({
        ...comment,
        postId,
        authorId: user.userId,
      });
      return c.json({ data: comments });
    },
  );

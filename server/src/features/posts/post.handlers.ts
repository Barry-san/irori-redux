import { Hono } from "hono";
import postServices from "./post.services";
import { createPostSchema } from "@server/schema/postSchema";
import z from "zod";
import { isAuthenticated } from "@server/middlewares/auth";
import { validator } from "hono/validator";

export const postRoutes = new Hono()
  .basePath("/posts")

  .get("/", async (c) => {
    const page = c.req.query("page");
    const pageNumber = z.coerce.number().positive().default(1).parse(page);
    const userPosts = await postServices.getAllPosts(pageNumber);
    return c.json({ data: userPosts });
  })
  .get("/me", isAuthenticated, async (c) => {
    const user = c.get("user");
    const posts = await postServices.getUserPosts(user.userId);
    return c.json({
      data: { ...posts },
    });
  })
  .get("/:id", async (c) => {
    const postId = z.coerce.number().parse(c.req.param("id"));
    const post = await postServices.getPost(postId);
    return c.json({
      data: post,
    });
  })

  .post(
    "/",
    isAuthenticated,
    validator("json", (values) => createPostSchema.parse(values)),
    async (c) => {
      const postBody = c.req.valid("json");
      const user = c.get("user");
      const res = await postServices.createPost({
        ...postBody,
        authorId: user.userId,
        authorName: user.username,
      });
      return c.json({ data: res });
    },
  )

  .delete("/:id", isAuthenticated, async (c) => {
    const postId = z.coerce.number().parse(c.req.param("id"));
    const currentUser = c.get("user");
    await postServices.deletePost({
      postId,
      userId: currentUser.userId,
    });
    return c.json({});
  });

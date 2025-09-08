import { Hono } from "hono";

export const followRoutes = new Hono()
  .basePath("/follow")
  .get("/:id/followers", (c) => {
    const id = c.req.param("id");
    console.log(id);
    return c.json({});
  });

import { Hono } from "hono";
import { z } from "zod";
import userServices from "./user.services";

export const userRoute = new Hono().basePath("/user");

userRoute.get("/:id", async (c) => {
  const userId = z.coerce.number().parse(c.req.param("id"));
  const user = await userServices.getUser(userId);
  return c.json({ data: user });
});

import { Hono } from "hono";
import { validator } from "hono/validator";
import { z } from "zod";
import { isAuthenticated } from "@server/middlewares/auth";
import userServices from "./user.services";
import { updateUserSchema } from "@server/schema/userSchema";

export const userRoute = new Hono().basePath("/user");

userRoute.get("/:id", async (c) => {
  const userId = z.coerce.number().parse(c.req.param("id"));
  const user = await userServices.getUser(userId);
  return c.json({ data: user });
});

userRoute.patch(
  "/",
  isAuthenticated,
  validator("json", (values) => {
    return updateUserSchema.parse(values);
  }),
  async (c) => {
    const updateData = c.req.valid("json");
    const currentUser = c.get("user");

    const data = await userServices.updateUser(currentUser.userId, updateData);

    return c.json({ data });
  },
);

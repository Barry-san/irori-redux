import { Hono } from "hono";
import { cors } from "hono/cors";
import type { ApiResponse } from "shared/dist";
import { authRoute as authRoutes } from "./features/auth/auth.handlers";
import { HTTPException } from "hono/http-exception";
import { ZodError } from "zod";
import { StatusCodes } from "http-status-codes";
import { draftRoute } from "./features/drafts/draft.handlers";
import { postRoutes } from "./features/posts/post.handlers";
import { userRoute } from "./features/users/user.handlers";
import { commentRoutes } from "./features/comments/comment.handlers";

export const app = new Hono()
  .basePath("/api/v1")
  .use(cors())
  .get("/", (c) => {
    return c.text("Hello Hono!");
  })

  .get("/hello", async (c) => {
    const data: ApiResponse = {
      message: "Hello BHVR!",
      success: true,
    };

    return c.json(data, { status: 200 });
  });

app.route("/", authRoutes);
app.route("/", userRoute);
app.route("/", postRoutes);
app.route("/", draftRoute);
app.route("/", commentRoutes);

app.onError((err, c) => {
  console.log(err);
  if (err instanceof ZodError)
    return c.json({ errors: err.issues }, { status: StatusCodes.BAD_REQUEST });
  if (err instanceof HTTPException)
    return c.json(
      { errors: [{ message: err.message }] },
      { status: err.status },
    );
  return c.json(
    { errors: [{ message: "something went wrong" }] },
    { status: StatusCodes.INTERNAL_SERVER_ERROR },
  );
});
export default app;

type app = typeof app;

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
import { uploadRoute } from "./features/upload/upload.handlers";
import { followRoutes } from "./features/follow/follow.handlers";

export const app = new Hono()
  .basePath("/api/v1")
  .use(
    cors({
      origin: ["http://localhost:5173"],
      credentials: true,
    }),
  )

  .route("/", authRoutes)
  .route("/", userRoute)
  .route("/", followRoutes)
  .route("/", postRoutes)
  .route("/", draftRoute)
  .route("/", commentRoutes)
  .route("/", uploadRoute);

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

export type AppType = typeof app;

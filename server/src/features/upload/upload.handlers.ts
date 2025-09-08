import { Hono } from "hono";
import uploadServices from "./upload.services";

export const uploadRoute = new Hono()
  .basePath("/upload")
  .put("/", async (c) => {
    const formReq = await c.req.formData();
    const file = formReq.get("file") as File;
    const url = await uploadServices.getPresignedURL(file);
    return c.json({
      ...url,
    });
  });

import { Hono } from "hono";
import { validator } from "hono/validator";
import draftServices from "./draft.services";
import { isAuthenticated } from "@server/middlewares/auth";
import { createDraftSchema } from "@server/schema/draftSchema";
import { z } from "zod";

export const draftRoute = new Hono()
  .basePath("/drafts")

  .use(isAuthenticated)

  .post(
    "/",
    validator("json", (values) => createDraftSchema.parse(values)),
    async (c) => {
      const user = c.get("user");
      const draftBody = c.req.valid("json");
      const res = await draftServices.createDraft({
        ...draftBody,
        authorId: user.userId,
      });
      return c.json({ data: res });
    },
  )

  .put("/", (c) => {
    return c.json({});
  })

  .get("/", async (c) => {
    const user = c.get("user");
    const userDrafts = await draftServices.getUserDrafts(user.userId);
    return c.json({
      data: userDrafts,
    });
  })

  .patch(
    "/:id",
    validator("json", (values) => createDraftSchema.parse(values)),
    async (c) => {
      const draftId = z.coerce.number().parse(c.req.param("id"));
      const newDraft = c.req.valid("json");
      const user = c.get("user");
      const draft = await draftServices.updateDraft(
        draftId,
        { ...newDraft, authorId: user.userId },
        user.userId,
      );
      return c.json({
        data: draft,
      });
    },
  )

  .get("/:id", async (c) => {
    const draftId = z.coerce.number().parse(c.req.param("id"));
    const user = c.get("user");
    const draft = await draftServices.getDraft(draftId, user.userId);
    return c.json({
      data: draft,
    });
  });

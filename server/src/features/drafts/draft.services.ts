import { HTTPException } from "hono/http-exception";
import draftRepo from "./draft.repo";
import { StatusCodes } from "http-status-codes";
import { ERROR_MESSAGES } from "@server/constants";

type Draft = {
  title: string;
  content?: string | undefined;
  authorId: number;
};

async function createDraft(d: Draft) {
  const draft = await draftRepo.createDraft(d);
  return draft;
}

async function getUserDrafts(userId: number) {
  const drafts = await draftRepo.getDrafts(userId);
  return drafts;
}

async function getDraft(draftId: number, userId: number) {
  const draft = await draftRepo.getDraft(draftId);
  if (!draft) {
    throw new HTTPException(StatusCodes.NOT_FOUND, {
      message: ERROR_MESSAGES.NOT_FOUND,
    });
  }
  if (draft?.authorId === userId) {
    return draft;
  }

  throw new HTTPException(StatusCodes.FORBIDDEN, {
    message: ERROR_MESSAGES.FORBIDDEN,
  });
}
async function updateDraft(draftId: number, newDraft: Draft, userId: number) {
  const draft = await draftRepo.getDraft(draftId);
  if (userId === draft?.authorId) {
    return draftRepo.updateDraft(draftId, newDraft);
  }
  throw new HTTPException(StatusCodes.FORBIDDEN, {
    message: ERROR_MESSAGES.FORBIDDEN,
  });
}
export default { createDraft, getUserDrafts, updateDraft, getDraft };

import { HTTPException } from "hono/http-exception";
import draftRepo from "./draft.repo";
import { StatusCodes } from "http-status-codes";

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
  if (draft?.authorId === userId) {
    return draft;
  }

  throw new HTTPException(StatusCodes.FORBIDDEN, {
    message: "You do not have appropriate permission to access this resource",
  });
}
async function updateDraft(draftId: number, newDraft: Draft, userId: number) {
  const draft = await draftRepo.getDraft(draftId);
  if (userId === draft?.authorId) {
    return draftRepo.updateDraft(draftId, newDraft);
  }
  throw new HTTPException(StatusCodes.FORBIDDEN, {
    message: "You do not have appropriate permission to access this resource",
  });
}
export default { createDraft, getUserDrafts, updateDraft, getDraft };

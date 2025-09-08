import { HTTPException } from "hono/http-exception";
import draftRepo from "./draft.repo";
import { StatusCodes } from "http-status-codes";
import { ERROR_MESSAGES, NUMBER_OF_ITEMS_PER_PAGE } from "@server/constants";
import { getPagination } from "@server/utils/helpers";

type Draft = {
  title: string;
  content?: string;
  authorId: number;
  subtitle?: string;
};

async function createDraft(d: Draft) {
  const draft = await draftRepo.createDraft(d);
  return draft;
}

async function getUserDrafts(userId: number, pageNumber = 1) {
  const { drafts, numberOfDrafts } = await draftRepo.getDrafts(userId);
  const pagination = getPagination({
    pageNumber,
    pageSize: NUMBER_OF_ITEMS_PER_PAGE,
    itemCount: numberOfDrafts,
  });
  return { ...pagination, drafts };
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

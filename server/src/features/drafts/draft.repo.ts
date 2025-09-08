import { db } from "@server/db";
import { draftTable } from "@server/db/schema";
import { eq } from "drizzle-orm";

type CreateDraftType = {
  title: string;
  subtitle?: string;
  content?: string;
  authorId: number;
};

function createDraft(draft: CreateDraftType) {
  return (
    db
      .insert(draftTable)
      .values(draft)
      // .onConflictDoUpdate({ set: {} })
      .returning({
        id: draftTable.id,
        title: draftTable.title,
        updatedAt: draftTable.updatedAt,
      })
  );
}

function updateDraft(draftId: number, draft: CreateDraftType) {
  return db
    .update(draftTable)
    .set({ ...draft, updatedAt: new Date() })
    .where(eq(draftTable.id, draftId))
    .returning({
      id: draftTable.id,
      title: draftTable.title,
      updatedAt: draftTable.updatedAt,
    });
}

async function getDrafts(userId: number) {
  const drafts = await db.query.draftTable.findMany({
    where: eq(draftTable.authorId, userId),
    orderBy: draftTable.updatedAt,
    columns: {
      content: false,
    },
  });
  const numberOfDrafts = await db.$count(
    draftTable,
    eq(draftTable.authorId, userId),
  );
  return { drafts, numberOfDrafts };
}

function getDraft(draftId: number) {
  const draft = db.query.draftTable.findFirst({
    where: eq(draftTable.id, draftId),
  });
  return draft;
}
export default { createDraft, getDrafts, updateDraft, getDraft };

import { NUMBER_OF_ITEMS_PER_PAGE } from "@server/constants";
import { db } from "@server/db";
import { commentTable } from "@server/db/schema";
import { eq } from "drizzle-orm";

type Comment = {
  content: string;
  authorId: number;
  postId: number;
};

function createComment(comment: Comment) {
  return db.insert(commentTable).values(comment).returning({
    id: commentTable.id,
    authorId: commentTable.authorId,
  });
}

function getPostComments(postId: number, page: number) {
  return db.query.commentTable.findMany({
    where: eq(commentTable.postId, postId),
    limit: NUMBER_OF_ITEMS_PER_PAGE,
    offset: (page - 1) * NUMBER_OF_ITEMS_PER_PAGE,
  });
}
export default { createComment, getPostComments };

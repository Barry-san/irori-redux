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

function getPostComments(postId: number) {
  return db.query.commentTable.findMany({
    where: eq(commentTable.postId, postId),
  });
}
export default { createComment, getPostComments };

import { db } from "@server/db";
import { postTable } from "@server/db/schema";
import { NUMBER_OF_ITEMS_PER_PAGE } from "@server/constants";
import { eq } from "drizzle-orm";

type CreatePostData = {
  title: string;
  content: string;
  authorName: string;
  authorId: number;
  coverImage: string;
};

function createPost(data: CreatePostData) {
  const post = db.insert(postTable).values(data).returning({
    id: postTable.id,
    authorName: postTable.authorName,
    authorId: postTable.authorId,
    title: postTable.title,
  });
  return post;
}

function getPost(postId: number) {
  const post = db.query.postTable.findFirst({
    where: eq(postTable.id, postId),
  });
  return post;
}

function getAllPosts(page: number) {
  const posts = db.query.postTable.findMany({
    limit: NUMBER_OF_ITEMS_PER_PAGE,
    offset: (page - 1) * NUMBER_OF_ITEMS_PER_PAGE,
  });
  return posts;
}
function getUserPosts(userId: number) {
  const userPosts = db.query.postTable.findMany({
    where: eq(postTable.authorId, userId),
  });
  return userPosts;
}

export default { createPost, getPost, getUserPosts, getAllPosts };

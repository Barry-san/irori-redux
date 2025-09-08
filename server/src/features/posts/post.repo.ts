import { db } from "@server/db";
import { postTable, userTable } from "@server/db/schema";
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
    authorId: postTable.authorId,
    title: postTable.title,
  });
  return post;
}

function getPost(postId: number) {
  const post = db.query.postTable.findFirst({
    where: eq(postTable.id, postId),
  });

  const newPost = db
    .select({
      post: postTable,
      author: {
        username: userTable.username,
        userId: userTable.id,
        profileImage: userTable.profileImage,
      },
    })
    .from(postTable)
    .where(eq(postTable.id, postId))
    .leftJoin(userTable, eq(userTable.id, postTable.authorId));
  return newPost;
}

async function getAllPosts(page: number) {
  const posts = await db.query.postTable.findMany({
    limit: NUMBER_OF_ITEMS_PER_PAGE,
    offset: (page - 1) * NUMBER_OF_ITEMS_PER_PAGE,
    columns: {
      content: false,
    },
  });

  const numberOfPosts = await db.$count(postTable);

  return { posts, numberOfPosts };
}

async function getUserPosts(userId: number) {
  const userPosts = await db.query.postTable.findMany({
    where: eq(postTable.authorId, userId),
  });
  const numberOfPosts = await db.$count(
    postTable,
    eq(postTable.authorId, userId),
  );
  return { userPosts, numberOfPosts };
}

function deletePost(postId: number) {
  const table = db.delete(postTable).where(eq(postTable.id, postId));
  return table;
}

export default { createPost, getPost, getUserPosts, getAllPosts, deletePost };

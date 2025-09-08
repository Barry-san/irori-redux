import type { Post, Optional } from "shared/dist";
import postRepo from "./post.repo";
import { ERROR_MESSAGES, NUMBER_OF_ITEMS_PER_PAGE } from "@server/constants";
import { getPagination } from "@server/utils/helpers";
import { HTTPException } from "hono/http-exception";
import { StatusCodes } from "http-status-codes";

type CreatePostData = {
  title: string;
  content: string;
  authorName: string;
  authorId: number;
  coverImage: string;
};

async function createPost(postData: CreatePostData) {
  const res = await postRepo.createPost(postData);
  return res[0];
}

async function getAllPosts(pageNumber: number = 1) {
  const { posts, numberOfPosts } = await postRepo.getAllPosts(pageNumber);
  const pagination = getPagination({
    pageNumber,
    itemCount: numberOfPosts,
    pageSize: NUMBER_OF_ITEMS_PER_PAGE,
  });

  return { ...pagination, posts };
}

async function getUserPosts(userId: number, pageNumber = 1) {
  const { userPosts, numberOfPosts } = await postRepo.getUserPosts(userId);
  const pagination = getPagination({
    pageNumber,
    itemCount: numberOfPosts,
    pageSize: NUMBER_OF_ITEMS_PER_PAGE,
  });

  return { ...pagination, userPosts };
}

async function getPost(postId: number) {
  const post = await postRepo.getPost(postId);
  return post[0];
}

async function deletePost({
  postId,
  userId,
}: {
  postId: number;
  userId: number;
}) {
  const post = await postRepo.getPost(postId);
  if (!post[0]) {
    throw new HTTPException(StatusCodes.NOT_FOUND, {
      message: ERROR_MESSAGES.NOT_FOUND,
    });
  }
  if (!(post[0].post.authorId === userId)) {
    throw new HTTPException(StatusCodes.FORBIDDEN, {
      message: ERROR_MESSAGES.FORBIDDEN,
    });
  }

  await postRepo.deletePost(postId);

  return false;
}

export default { getPost, createPost, getAllPosts, getUserPosts, deletePost };

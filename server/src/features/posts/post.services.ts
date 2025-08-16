import type { Post, Optional } from "shared/dist";
import postRepo from "./post.repo";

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
  const drafts = await postRepo.getAllPosts(pageNumber);
  return drafts;
}
async function getPost(postId: number) {
  const post = await postRepo.getPost(postId);
  return post;
}
function deletePost(postId: number): Boolean {
  return false;
}

async function getUserPosts(userId: number) {
  const posts = await postRepo.getUserPosts(userId);
  return posts;
}

declare function updatePost(data: Optional<CreatePostData>): Post;

export default { getPost, createPost, getAllPosts, getUserPosts };

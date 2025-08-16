import commentRepo from "./comment.repo";

type Comment = {
  authorId: number;
  postId: number;
  content: string;
};

function createComment(comment: Comment) {
  return commentRepo.createComment(comment);
}

function getPostComments(postId: number, page: number = 1) {
  return commentRepo.getPostComments(postId, page);
}

export default { createComment, getPostComments };

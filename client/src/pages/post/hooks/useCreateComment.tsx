import { useMutation } from "@tanstack/react-query";
import { requests } from "@client/lib/requests";

type Comment = {
  content: string;
};

export function useCreateComment() {
  return useMutation({
    mutationFn: createComment,
  });
}

async function createComment({
  postId,
  comment,
}: {
  postId: number;
  comment: Comment;
}) {
  const res = await requests.post(`/comments/${postId}`, comment);

  return res.data;
}

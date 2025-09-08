import { requests } from "@client/lib/requests";
import { useQuery } from "@tanstack/react-query";

export function useGetPostComments(postId: number) {
  return useQuery({
    queryFn: () => getPostComments(postId),
    queryKey: [`get-comments-${postId}`],
  });
}

async function getPostComments(postId: number) {
  const res = await requests.get(`/comments/${postId}`);
  return res.data;
}

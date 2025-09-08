import { requests } from "@client/lib/requests";
import { useQuery } from "@tanstack/react-query";

export function useGetPost(postId: string) {
  return useQuery({
    queryKey: [`get-post-${postId}`],
    queryFn: () => requests.get(`/posts/${postId}`),
  });
}

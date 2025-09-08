import { useMutation } from "@tanstack/react-query";
import { requests } from "@client/lib/requests";

type PostData = {
  title: string;
  subtitle: string;
  content: string;
  coverImage: string;
};
export function useUploadPost() {
  return useMutation({
    mutationFn: async (data: PostData) => {
      const res = await requests.post("/posts", data);
      return res.data;
    },
  });
}

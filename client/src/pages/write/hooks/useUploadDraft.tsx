import { requests } from "@client/lib/requests";
import { useMutation } from "@tanstack/react-query";

type Draft = {
  title: string;
  subtitle?: string;
  content?: string;
  coverImage?: string;
};

export function useUploadDraft() {
  return useMutation({
    mutationFn: uploadDraft,
  });
}

async function uploadDraft(d: Draft) {
  const res = await requests.post("/draft", d);
  return res.data;
}

import { useMutation } from "@tanstack/react-query";
import { requests } from "../../../lib/requests";

export function useGithub() {
  return useMutation({
    mutationFn: () => requests.get("/auth/github"),
  });
}

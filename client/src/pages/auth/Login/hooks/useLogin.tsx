import { useMutation } from "@tanstack/react-query";
import { requests } from "../../../../lib/requests";

export const useLogin = () => {
  return useMutation({
    mutationFn: (data: { email: string; password: string }) =>
      requests.post("/auth/login", data),
  });
};

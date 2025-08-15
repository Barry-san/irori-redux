import { useMutation } from "@tanstack/react-query";
import { requests } from "../../../../lib/requests";

export const useRegister = () => {
  return useMutation({
    mutationFn: (data: { username: string; email: string; password: string }) =>
      requests.post("/auth/signup", data),
  });
};

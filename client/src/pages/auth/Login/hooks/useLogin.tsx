import { useMutation } from "@tanstack/react-query";
import { requests } from "@client/lib/requests";
import { User } from "@shared/types";

export const useLogin = () => {
  return useMutation({
    mutationFn: async (data: { email: string; password: string }) => {
      return requests.post<{ data: User }>("/auth/login", data);
    },
  });
};

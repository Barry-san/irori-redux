import { useMutation } from "@tanstack/react-query";
import { client } from "../../../../lib/requests";

export const useRegister = () => {
  return useMutation({
    mutationFn: async (data: {
      username: string;
      email: string;
      password: string;
    }) => {
      const res = await client.api.v1.auth.signup.$post({ json: data });
      return res.json();
    },
  });
};

import { requests } from "@client/lib/requests";
import { useQuery } from "@tanstack/react-query";

export function useGetProfile() {
  return useQuery({
    queryKey: ["get-profile"],
    queryFn: async () => {
      const res = await requests.get("/user/me");
      return res.data;
    },
  });
}

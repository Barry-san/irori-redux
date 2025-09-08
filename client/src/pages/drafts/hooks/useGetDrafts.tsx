import { requests } from "@client/lib/requests";
import { useQuery } from "@tanstack/react-query";

export function useGetDrafts() {
  return useQuery({
    queryKey: ["get-drafts"],
    queryFn: getDrafts,
  });
}

async function getDrafts() {
  const res = await requests.get("/drafts");
  return res.data;
}

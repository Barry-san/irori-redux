import { useQuery } from "@tanstack/react-query";
import { requests } from "../../../lib/requests";

export function useFeed() {
  return useQuery({
    queryKey: ["feed"],
    queryFn: () => requests.get("/posts"),
  });
}

import { requests } from "@client/lib/requests";
import type { Draft } from "@shared/types";
import { useQuery } from "@tanstack/react-query";

export function useGetDraft(id?: string) {
  return useQuery({
    queryFn: () => requests.get<{ data: Draft }>(`drafts/${id}`),
    queryKey: [`draft-${id}`],
    enabled: !!id,
  });
}

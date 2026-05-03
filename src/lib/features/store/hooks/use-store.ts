import { useQuery } from "@tanstack/react-query";
import { StoreService } from "../api/store.service";
import type { Store } from "../types/store.types";

export function useStore(slug: string) {
  return useQuery<Store, Error>({
    queryKey: ["store", slug],
    queryFn: () => StoreService.getBySlug(slug),
    enabled: !!slug,
    retry: (failureCount, error: unknown) => {
      // Don't retry on 404
      const axiosError = error as { response?: { status?: number } };
      if (axiosError?.response?.status === 404) return false;
      return failureCount < 1;
    },
  });
}

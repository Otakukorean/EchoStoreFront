import { useQuery } from "@tanstack/react-query";
import { ProductService } from "../api/product.service";
import type { Category } from "../types/product.types";

export function useCategories(slug: string) {
  return useQuery<Category[], Error>({
    queryKey: ["categories", slug],
    queryFn: () => ProductService.getCategories(slug),
    enabled: !!slug,
  });
}

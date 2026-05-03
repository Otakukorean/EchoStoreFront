import { useQuery } from "@tanstack/react-query";
import { ProductService } from "../api/product.service";
import type { Product } from "../types/product.types";

export function useProduct(slug: string, productId: string) {
  return useQuery<Product, Error>({
    queryKey: ["product", slug, productId],
    queryFn: () => ProductService.getProductById(slug, productId),
    enabled: !!slug && !!productId,
    retry: (failureCount, error: unknown) => {
      const axiosError = error as { response?: { status?: number } };
      if (axiosError?.response?.status === 404) return false;
      return failureCount < 1;
    },
  });
}

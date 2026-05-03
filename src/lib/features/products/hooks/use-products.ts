import { useQuery } from "@tanstack/react-query";
import { ProductService } from "../api/product.service";
import type { ProductQueryParams, ProductsPage } from "../types/product.types";

export function useProducts(slug: string, params: ProductQueryParams = {}) {
  return useQuery<ProductsPage, Error>({
    queryKey: ["products", slug, params],
    queryFn: () => ProductService.getProducts(slug, params),
    enabled: !!slug,
  });
}

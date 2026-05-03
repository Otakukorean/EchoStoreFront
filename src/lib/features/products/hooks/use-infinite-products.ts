import { useInfiniteQuery } from "@tanstack/react-query";
import { ProductService } from "../api/product.service";
import type { ProductQueryParams, ProductsPage } from "../types/product.types";

interface UseInfiniteProductsParams extends Omit<ProductQueryParams, "pageIndex"> {
  pageSize?: number;
}

export function useInfiniteProducts(
  slug: string,
  params: UseInfiniteProductsParams = {}
) {
  const { pageSize = 12, search, categoryId } = params;

  return useInfiniteQuery<ProductsPage, Error>({
    queryKey: ["products-infinite", slug, { search, categoryId, pageSize }],
    queryFn: ({ pageParam }) =>
      ProductService.getProducts(slug, {
        pageIndex: pageParam as number,
        pageSize,
        search,
        categoryId,
      }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.pageIndex + 1 : undefined,
    enabled: !!slug,
  });
}

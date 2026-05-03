"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useInfiniteProducts } from "@/lib/features/products/hooks/use-infinite-products";
import { useCategories } from "@/lib/features/products/hooks/use-categories";
import { ProductGrid } from "@/lib/features/products/components/ProductGrid";
import { ProductFilters } from "@/lib/features/products/components/ProductFilters";
import { Skeleton } from "@/components/ui/skeleton";
import { useSlug } from "@/lib/hooks/use-slug";
import type { Product } from "@/lib/features/products/types/product.types";

export default function ProductsPage() {
  const slug = useSlug();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [categoryId, setCategoryId] = useState<string | undefined>(
    searchParams.get("categoryId") ?? undefined
  );

  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const { data: categoriesData } = useCategories(slug);
  const categories = categoriesData ?? [];

  const {
    data,
    isLoading,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteProducts(slug, { search, categoryId });

  const products: Product[] = data?.pages.flatMap((page) => page.items) ?? [];

  // Sync state → URL params
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (categoryId) params.set("categoryId", categoryId);
    router.replace(
      `/products${params.toString() ? `?${params.toString()}` : ""}`,
      { scroll: false }
    );
  }, [search, categoryId, router]);

  // Intersection observer for infinite scroll
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Products</h1>

      <ProductFilters
        categories={categories}
        selectedCategoryId={categoryId}
        searchValue={search}
        onSearchChange={(val) => setSearch(val)}
        onCategoryChange={(id) => setCategoryId(id)}
      />

      <ProductGrid products={products} isLoading={isLoading} slug={slug} />

      <div ref={sentinelRef} className="h-4" />

      {isFetchingNextPage && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="aspect-square w-full rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && !hasNextPage && products.length > 0 && (
        <p className="text-center text-muted-foreground text-sm py-4">
          You&apos;ve reached the end.
        </p>
      )}
    </div>
  );
}

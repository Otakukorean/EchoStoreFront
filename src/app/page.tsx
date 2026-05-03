"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCategories } from "@/lib/features/products/hooks/use-categories";
import { useProducts } from "@/lib/features/products/hooks/use-products";
import { ProductGrid } from "@/lib/features/products/components/ProductGrid";
import { useSlug } from "@/lib/hooks/use-slug";
import { Search } from "lucide-react";

export default function StoreHomePage() {
  const slug = useSlug();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();

  const { data: categories } = useCategories(slug);
  const { data, isLoading } = useProducts(slug, {
    pageIndex: 0,
    pageSize: 10,
    categoryId: selectedCategory,
  });

  const products = data?.items ?? [];

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/products?search=${encodeURIComponent(search.trim())}`);
    }
  }

  function handleCategoryClick(categoryId: string) {
    router.push(`/products?categoryId=${categoryId}`);
  }

  console.log(data);
  

  return (
    <div className="space-y-6">
      {/* Search bar */}
      <form onSubmit={handleSearch} className="flex gap-2 max-w-lg">
        <Input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" size="icon" aria-label="Search">
          <Search className="h-4 w-4" />
        </Button>
      </form>

      {/* Category filter bar */}
      {categories && categories.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <Badge
            variant={selectedCategory === undefined ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setSelectedCategory(undefined)}
          >
            All
          </Badge>
          {categories.map((cat) => (
            <Badge
              key={cat.id}
              variant={selectedCategory === cat.id ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => handleCategoryClick(cat.id)}
            >
              {cat.name}
            </Badge>
          ))}
        </div>
      )}

      {/* Featured products */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Featured Products</h2>
        <ProductGrid products={products} isLoading={isLoading} slug={slug} />
      </section>
    </div>
  );
}

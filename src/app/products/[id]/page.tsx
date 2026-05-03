"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useProduct } from "@/lib/features/products/hooks/use-product";
import { useCartContext } from "@/lib/features/cart/context/cart.context";
import { ProductImageGallery } from "@/lib/features/products/components/ProductImageGallery";
import { VariationSelector } from "@/lib/features/products/components/VariationSelector";
import { ProductNotFound } from "@/lib/features/products/components/ProductNotFound";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useSlug } from "@/lib/hooks/use-slug";
import type { ProductVariation } from "@/lib/features/products/types/product.types";
import { ShoppingCart } from "lucide-react";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const slug = useSlug();

  const { data: product, isLoading, error } = useProduct(slug, id);
  const { addItem } = useCartContext();
  const [selectedVariation, setSelectedVariation] =
    useState<ProductVariation | null>(null);
  const [added, setAdded] = useState(false);

  const is404 =
    error &&
    (error as unknown as { response?: { status?: number } })?.response
      ?.status === 404;

  if (is404) {
    return <ProductNotFound />;
  }

  if (isLoading || !product) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <Skeleton className="aspect-square w-full rounded-lg" />
        <div className="space-y-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-6 w-1/4" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>
    );
  }

  const displayPrice = selectedVariation?.price ?? product.price;

  function handleAddToCart() {
    if (!product) return;
    addItem({
      productId: product.id,
      productName: product.name,
      price: displayPrice,
      quantity: 1,
      variationId: selectedVariation?.id,
      variationValue: selectedVariation?.value,
      imageUrl: product.images.find((img) => img.isPrimary)?.url,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
      <ProductImageGallery images={product.images} productName={product.name} />

      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold">{product.name}</h1>
          {product.categories.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {product.categories.map((cat) => (
                <Badge key={cat.id} variant="secondary">
                  {cat.name}
                </Badge>
              ))}
            </div>
          )}
        </div>

        <p className="text-2xl font-semibold">
          {product.currency} {displayPrice.toFixed(2)}
        </p>

        {product.description && (
          <p className="text-muted-foreground leading-relaxed">
            {product.description}
          </p>
        )}

        {product.variations.length > 0 && (
          <VariationSelector
            variations={product.variations}
            onSelect={(v) => setSelectedVariation(v)}
          />
        )}

        <Button
          size="lg"
          onClick={handleAddToCart}
          className="w-full sm:w-auto"
          disabled={product.variations.length > 0 && !selectedVariation}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {added ? "Added!" : "Add to Cart"}
        </Button>

        {product.variations.length > 0 && !selectedVariation && (
          <p className="text-sm text-muted-foreground">
            Please select a variation to add to cart.
          </p>
        )}
      </div>
    </div>
  );
}

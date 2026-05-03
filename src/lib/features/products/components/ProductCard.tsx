"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Product } from "../types/product.types";

interface ProductCardProps {
  product: Product;
  slug?: string; // kept for API compatibility but no longer used in href
}

export function ProductCard({ product }: ProductCardProps) {
  const primaryImage =
    product.images.find((img) => img.isPrimary) ?? product.images[0];
  const firstCategory = product.categories[0];
  const [imgError, setImgError] = useState(false);

  return (
    <Link href={`/products/${product.id}`}>
      <Card className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer h-full">
        <div className="relative aspect-square bg-muted">
          {primaryImage?.url && !imgError ? (
            <Image
              src={primaryImage.url}
              alt={product.name}
              fill
              className="object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <span className="text-gray-400 text-sm">No image</span>
            </div>
          )}
        </div>
        <CardContent className="p-3 space-y-1">
          <p className="font-medium text-sm line-clamp-2">{product.name}</p>
          <p className="text-sm font-semibold">
            {product.currency} {product.price.toFixed(2)}
          </p>
          {firstCategory && (
            <Badge variant="secondary" className="text-xs">
              {firstCategory.name}
            </Badge>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}

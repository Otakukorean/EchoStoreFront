"use client";

import { useState } from "react";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import type { ProductImage } from "../types/product.types";

interface ProductImageGalleryProps {
  images: ProductImage[];
  productName: string;
  isLoading?: boolean;
}

function sortImages(images: ProductImage[]): ProductImage[] {
  const primary = images.filter((img) => img.isPrimary);
  const rest = images
    .filter((img) => !img.isPrimary)
    .sort((a, b) => a.index - b.index);
  return [...primary, ...rest];
}

function MainImageWithFallback({
  url,
  alt,
}: {
  url: string;
  alt: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className="w-full h-full bg-gray-100 flex items-center justify-center">
        <span className="text-gray-400 text-sm">No image</span>
      </div>
    );
  }

  return (
    <Image
      src={url}
      alt={alt}
      fill
      className="object-cover"
      priority
      onError={() => setImgError(true)}
    />
  );
}

function ThumbnailWithFallback({
  url,
  alt,
}: {
  url: string;
  alt: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return <div className="w-full h-full bg-gray-100" />;
  }

  return (
    <Image
      src={url}
      alt={alt}
      fill
      className="object-cover"
      onError={() => setImgError(true)}
    />
  );
}

export function ProductImageGallerySkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="aspect-square w-full rounded-lg" />
      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="w-16 h-16 rounded-md shrink-0" />
        ))}
      </div>
    </div>
  );
}

export function ProductImageGallery({
  images,
  productName,
  isLoading,
}: ProductImageGalleryProps) {
  const sorted = sortImages(images);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = sorted[activeIndex];

  if (isLoading) {
    return <ProductImageGallerySkeleton />;
  }

  if (sorted.length === 0) {
    return (
      <div className="aspect-square w-full bg-gray-100 rounded-lg flex items-center justify-center">
        <span className="text-gray-400 text-sm">No image available</span>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="relative aspect-square w-full bg-muted rounded-lg overflow-hidden">
        {activeImage?.url ? (
          <MainImageWithFallback url={activeImage.url} alt={productName} />
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <span className="text-gray-400 text-sm">No image</span>
          </div>
        )}
      </div>

      {/* Thumbnail strip */}
      {sorted.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {sorted.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setActiveIndex(i)}
              className={`relative w-16 h-16 shrink-0 rounded-md overflow-hidden border-2 transition-colors ${
                i === activeIndex
                  ? "border-primary"
                  : "border-transparent hover:border-muted-foreground"
              }`}
              aria-label={`View image ${i + 1}`}
            >
              {img.url ? (
                <ThumbnailWithFallback
                  url={img.url}
                  alt={`${productName} thumbnail ${i + 1}`}
                />
              ) : (
                <div className="w-full h-full bg-gray-100" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

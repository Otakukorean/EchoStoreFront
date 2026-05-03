"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Store } from "../types/store.types";

interface StoreHeaderProps {
  store: Store;
  onCartClick: () => void;
}

export function StoreHeader({ store, onCartClick }: StoreHeaderProps) {
  const [coverError, setCoverError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="relative w-full">
      {/* Cover image */}
      <div className="relative w-full h-48 sm:h-64 md:h-80 bg-muted overflow-hidden">
        {store.coverUrl && !coverError ? (
          <Image
            src={store.coverUrl}
            alt={`${store.name} cover`}
            fill
            className="object-cover"
            priority
            onError={() => setCoverError(true)}
          />
        ) : (
          <div className="w-full h-full bg-linear-to-r from-slate-200 to-slate-300" />
        )}
      </div>

      {/* Logo + name + cart row */}
      <div className="relative max-w-5xl mx-auto px-4">
        <div className="flex items-end justify-between -mt-10 pb-4">
          {/* Circular logo */}
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-background bg-muted overflow-hidden shrink-0">
            {store.logoUrl && !logoError ? (
              <Image
                src={store.logoUrl}
                alt={`${store.name} logo`}
                fill
                className="object-cover"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="w-full h-full bg-slate-300 flex items-center justify-center text-slate-600 text-2xl font-bold">
                {store?.name?.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          {/* Cart button */}
          <Button
            variant="outline"
            size="icon"
            onClick={onCartClick}
            aria-label="Open cart"
            className="mb-1"
          >
            <ShoppingCart className="h-5 w-5" />
          </Button>
        </div>

        {/* Store name */}
        <h1 className="text-2xl font-bold tracking-tight mb-4">{store.name}</h1>
      </div>
    </header>
  );
}

export function StoreHeaderSkeleton() {
  return (
    <header className="w-full">
      <Skeleton className="w-full h-48 sm:h-64 md:h-80 rounded-none" />
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-end justify-between -mt-10 pb-4">
          <Skeleton className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-background" />
          <Skeleton className="w-10 h-10 rounded-md mb-1" />
        </div>
        <Skeleton className="h-8 w-48 mb-4" />
      </div>
    </header>
  );
}

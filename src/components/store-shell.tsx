"use client";

import { useState } from "react";
import { CartProvider } from "@/lib/features/cart/context/cart.context";
import { StoreHeader, StoreHeaderSkeleton } from "@/lib/features/store/components/StoreHeader";
import { StoreNotFound } from "@/lib/features/store/components/StoreNotFound";
import { CartDrawer } from "@/lib/features/cart/components/CartDrawer";
import { useStore } from "@/lib/features/store/hooks/use-store";

interface StoreShellInnerProps {
  slug: string;
  children: React.ReactNode;
}

function StoreShellInner({ slug, children }: StoreShellInnerProps) {
  const [cartOpen, setCartOpen] = useState(false);
  const { data: store, isLoading, error } = useStore(slug);

  const is404 =
    error &&
    (error as unknown as { response?: { status?: number } })?.response
      ?.status === 404;

  if (is404) {
    return <StoreNotFound />;
  }

  return (
    <>
      {isLoading || !store ? (
        <StoreHeaderSkeleton />
      ) : (
        <StoreHeader store={store} onCartClick={() => setCartOpen(true)} />
      )}
      <main className="max-w-5xl mx-auto px-4 py-6 w-full flex-1">
        {children}
      </main>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} slug={slug} />
    </>
  );
}

export function StoreShell({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  return (
    <CartProvider slug={slug}>
      <StoreShellInner slug={slug}>{children}</StoreShellInner>
    </CartProvider>
  );
}

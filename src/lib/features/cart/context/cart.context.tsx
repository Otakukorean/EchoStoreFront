"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import type { CartItem, CartContextValue } from "../types/cart.types";

const CartContext = createContext<CartContextValue | null>(null);

interface CartProviderProps {
  slug: string;
  children: React.ReactNode;
}

export function CartProvider({ slug, children }: CartProviderProps) {
  const storageKey = `cart_${slug}`;

  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const stored = localStorage.getItem(storageKey);
      return stored ? (JSON.parse(stored) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  // Persist to localStorage on every change
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, storageKey]);

  const addItem = useCallback((item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.productId === item.productId && i.variationId === item.variationId
      );
      if (existing) {
        return prev.map((i) =>
          i.productId === item.productId && i.variationId === item.variationId
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, item];
    });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, variationId: string | undefined, quantity: number) => {
      if (quantity === 0) {
        setItems((prev) =>
          prev.filter(
            (i) => !(i.productId === productId && i.variationId === variationId)
          )
        );
      } else {
        setItems((prev) =>
          prev.map((i) =>
            i.productId === productId && i.variationId === variationId
              ? { ...i, quantity }
              : i
          )
        );
      }
    },
    []
  );

  const removeItem = useCallback(
    (productId: string, variationId: string | undefined) => {
      setItems((prev) =>
        prev.filter(
          (i) => !(i.productId === productId && i.variationId === variationId)
        )
      );
    },
    []
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const cartTotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        cartTotal,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCartContext must be used within a CartProvider");
  }
  return ctx;
}

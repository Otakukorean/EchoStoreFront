"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCartContext } from "../context/cart.context";
import type { CartItem as CartItemType } from "../types/cart.types";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartContext();
  const [imgError, setImgError] = useState(false);

  function handleDecrement() {
    updateQuantity(item.productId, item.variationId, item.quantity - 1);
  }

  function handleIncrement() {
    updateQuantity(item.productId, item.variationId, item.quantity + 1);
  }

  function handleRemove() {
    removeItem(item.productId, item.variationId);
  }

  return (
    <li className="flex gap-3 py-3">
      {/* Thumbnail */}
      <div className="relative w-16 h-16 shrink-0 rounded-md overflow-hidden bg-muted">
        {item.imageUrl && !imgError ? (
          <Image
            src={item.imageUrl}
            alt={item.productName}
            fill
            className="object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <span className="text-gray-400 text-xs">No img</span>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{item.productName}</p>
        {item.variationValue && (
          <p className="text-xs text-muted-foreground">{item.variationValue}</p>
        )}
        <p className="text-sm font-semibold mt-1">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
        <p className="text-xs text-muted-foreground">
          ${item.price.toFixed(2)} each
        </p>
      </div>

      {/* Quantity controls */}
      <div className="flex flex-col items-end gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-muted-foreground hover:text-destructive"
          onClick={handleRemove}
          aria-label={`Remove ${item.productName}`}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            className="h-6 w-6"
            onClick={handleDecrement}
            aria-label="Decrease quantity"
          >
            <Minus className="h-3 w-3" />
          </Button>
          <span className="text-sm w-6 text-center">{item.quantity}</span>
          <Button
            variant="outline"
            size="icon"
            className="h-6 w-6"
            onClick={handleIncrement}
            aria-label="Increase quantity"
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </li>
  );
}

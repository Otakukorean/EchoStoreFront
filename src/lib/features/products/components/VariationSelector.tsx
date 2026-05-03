"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { ProductVariation } from "../types/product.types";

interface VariationSelectorProps {
  variations: ProductVariation[];
  onSelect: (variation: ProductVariation | null) => void;
}

export function VariationSelector({
  variations,
  onSelect,
}: VariationSelectorProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (variations.length === 0) return null;

  const hasColors = variations.some((v) => v.color && v.color.trim() !== "");

  function handleSelect(variation: ProductVariation) {
    if (selectedId === variation.id) {
      setSelectedId(null);
      onSelect(null);
    } else {
      setSelectedId(variation.id);
      onSelect(variation);
    }
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">
        {hasColors ? "Color" : "Variation"}
      </p>
      <div className="flex flex-wrap gap-2">
        {variations.map((variation) => {
          const isSelected = selectedId === variation.id;

          if (hasColors && variation.color) {
            return (
              <button
                key={variation.id}
                onClick={() => handleSelect(variation)}
                title={variation.value}
                aria-label={`Select ${variation.value}`}
                aria-pressed={isSelected}
                className={`w-8 h-8 rounded-full border-2 transition-all ${
                  isSelected
                    ? "border-primary ring-2 ring-primary ring-offset-2"
                    : "border-transparent hover:border-muted-foreground"
                }`}
                style={{ backgroundColor: variation.color }}
              />
            );
          }

          return (
            <Button
              key={variation.id}
              variant={isSelected ? "default" : "outline"}
              size="sm"
              onClick={() => handleSelect(variation)}
              aria-pressed={isSelected}
            >
              {variation.value}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

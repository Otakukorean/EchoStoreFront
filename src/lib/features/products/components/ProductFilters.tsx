"use client";

import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, X } from "lucide-react";
import type { Category } from "../types/product.types";

interface ProductFiltersProps {
  categories: Category[];
  selectedCategoryId?: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (categoryId: string | undefined) => void;
}

export function ProductFilters({
  categories,
  selectedCategoryId,
  searchValue,
  onSearchChange,
  onCategoryChange,
}: ProductFiltersProps) {
  const [inputValue, setInputValue] = useState(searchValue);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync external searchValue → local input (e.g. on URL param change)
  useEffect(() => {
    setInputValue(searchValue);
  }, [searchValue]);

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setInputValue(val);

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onSearchChange(val);
    }, 300);
  }

  function handleClear() {
    setInputValue("");
    if (debounceRef.current) clearTimeout(debounceRef.current);
    onSearchChange("");
  }

  return (
    <div className="space-y-4">
      {/* Search input */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="Search products..."
          value={inputValue}
          onChange={handleInputChange}
          className="pl-9 pr-9"
          aria-label="Search products"
        />
        {inputValue && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Category filters */}
      {categories.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          <Badge
            variant={selectedCategoryId === undefined ? "default" : "outline"}
            className="cursor-pointer select-none shrink-0"
            onClick={() => onCategoryChange(undefined)}
          >
            All
          </Badge>
          {categories.map((cat) => (
            <Badge
              key={cat.id}
              variant={selectedCategoryId === cat.id ? "default" : "outline"}
              className="cursor-pointer select-none shrink-0"
              onClick={() =>
                onCategoryChange(
                  selectedCategoryId === cat.id ? undefined : cat.id
                )
              }
            >
              {cat.name}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}

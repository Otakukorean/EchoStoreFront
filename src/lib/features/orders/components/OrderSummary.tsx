import type { CartItem } from "@/lib/features/cart/types/cart.types";

interface OrderSummaryProps {
  items: CartItem[];
  cartTotal: number;
}

export function OrderSummary({ items, cartTotal }: OrderSummaryProps) {
  return (
    <div className="rounded-lg border bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>

      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">Your cart is empty.</p>
      ) : (
        <ul className="divide-y">
          {items.map((item) => {
            const lineTotal = item.price * item.quantity;
            return (
              <li
                key={`${item.productId}-${item.variationId ?? "no-variation"}`}
                className="flex items-start justify-between gap-4 py-3"
              >
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium">
                    {item.productName}
                  </p>
                  {item.variationValue && (
                    <p className="text-xs text-muted-foreground">
                      {item.variationValue}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    ${item.price.toFixed(2)} × {item.quantity}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-medium">
                  ${lineTotal.toFixed(2)}
                </p>
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-4 flex items-center justify-between border-t pt-4">
        <span className="font-semibold">Total</span>
        <span className="font-semibold">${cartTotal.toFixed(2)}</span>
      </div>
    </div>
  );
}

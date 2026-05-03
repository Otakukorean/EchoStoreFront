"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Order } from "@/lib/features/orders/types/order.types";

export default function OrderConfirmationPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(`order_${slug}`);
      if (!raw) {
        router.replace(`/store/${slug}`);
        return;
      }
      const parsed: Order = JSON.parse(raw);
      setOrder(parsed);
    } catch {
      router.replace(`/store/${slug}`);
    } finally {
      setReady(true);
    }
  }, [slug, router]);

  // While we're checking sessionStorage, render nothing to avoid flash
  if (!ready || !order) {
    return null;
  }

  const formattedDate = new Date(order.createdAt).toLocaleDateString(
    undefined,
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <div className="max-w-2xl mx-auto py-8 sm:py-12 px-4">
      {/* Success header */}
      <div className="flex flex-col items-center text-center mb-8 sm:mb-10">
        <CheckCircle
          className="text-green-500 mb-4"
          size={56}
          aria-hidden="true"
        />
        <h1 className="text-2xl font-bold mb-1">Order Confirmed!</h1>
        <p className="text-muted-foreground">
          A receipt has been sent to your email.
        </p>
      </div>

      {/* Order meta */}
      <div className="rounded-lg border bg-card p-6 mb-6 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Order number</span>
          <span className="font-medium">{order.orderNumber}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Status</span>
          <span className="font-medium capitalize">{order.status}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Date</span>
          <span className="font-medium">{formattedDate}</span>
        </div>
      </div>

      {/* Line items */}
      <div className="rounded-lg border bg-card p-6 mb-6">
        <h2 className="text-base font-semibold mb-4">Items</h2>
        <ul className="divide-y">
          {order.items.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-4 py-3"
            >
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-medium">
                  {item.productName}
                </p>
                <p className="text-xs text-muted-foreground">
                  ${item.unitPrice.toFixed(2)} × {item.quantity}
                </p>
              </div>
              <p className="shrink-0 text-sm font-medium">
                ${item.lineTotal.toFixed(2)}
              </p>
            </li>
          ))}
        </ul>

        {/* Totals */}
        <div className="mt-4 space-y-2 border-t pt-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>${order.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm font-semibold">
            <span>Total</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Continue shopping */}
      <div className="text-center">
        <Button asChild size="lg">
          <Link href={`/store/${slug}`}>Continue Shopping</Link>
        </Button>
      </div>
    </div>
  );
}

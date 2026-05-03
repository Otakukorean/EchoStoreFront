"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { OrderService } from "../api/order.service";
import { useCart } from "@/lib/features/cart/hooks/use-cart";
import type { CreateOrderRequest, Order } from "../types/order.types";

export function useCreateOrder(slug: string) {
  const router = useRouter();
  const { clearCart } = useCart();

  return useMutation<Order, Error, CreateOrderRequest>({
    mutationFn: (dto: CreateOrderRequest) =>
      OrderService.createOrder(slug, dto),
    onSuccess: (order) => {
      // Persist order data to sessionStorage for the confirmation page
      try {
        sessionStorage.setItem(`order_${slug}`, JSON.stringify(order));
      } catch {
        // ignore storage errors
      }
      clearCart();
      router.push(`/store/${slug}/order-confirmation`);
    },
  });
}

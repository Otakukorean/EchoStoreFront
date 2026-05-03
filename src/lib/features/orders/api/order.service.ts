import { apiClient } from "@/lib/api/client";
import type { CreateOrderRequest, Order } from "../types/order.types";

export class OrderService {
  static async createOrder(
    slug: string,
    dto: CreateOrderRequest
  ): Promise<Order> {
    const response = await apiClient.post<Order>(
      `/storefront/${slug}/orders`,
      dto
    );
    return response.data;
  }
}

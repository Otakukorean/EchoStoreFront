import { apiClient } from "@/lib/api/client";
import type { Store, StoreResponse } from "../types/store.types";

export class StoreService {
  static async getBySlug(slug: string): Promise<Store> {
    const response = await apiClient.get<StoreResponse>(`/stores/${slug}`);
    return response.data.store;
  }
}

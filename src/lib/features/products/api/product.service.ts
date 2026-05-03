import { apiClient } from "@/lib/api/client";
import type {
  Product,
  ProductsPage,
  ProductQueryParams,
  Category,
  ProductsResponse,
  ProductResponse,
} from "../types/product.types";

export class ProductService {
  static async getProducts(
    slug: string,
    params: ProductQueryParams = {}
  ): Promise<ProductsPage> {
    const response = await apiClient.get<ProductsResponse>(
      `/storefront/${slug}/products`,
      { params }
    );
    return response.data.products;
  }

  static async getProductById(
    slug: string,
    productId: string
  ): Promise<Product> {
    const response = await apiClient.get<ProductResponse>(
      `/storefront/${slug}/products/${productId}`
    );
    return response.data.product;
  }

  static async getCategories(slug: string): Promise<Category[]> {
    const response = await apiClient.get<Category[]>(
      `/storefront/${slug}/categories`
    );
    return response.data;
  }
}

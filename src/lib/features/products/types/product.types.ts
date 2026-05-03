export interface ProductsResponse {
  products: ProductsPage
}

export interface ProductResponse 
{
  product: Product
}

export interface ProductImage {
  id: string;
  url: string;
  isPrimary: boolean;
  index: number;
}

export interface ProductVariation {
  id: string;
  value: string;
  price: number;
  active: boolean;
  color: string;
  url: string | null;
  quantity: number;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
}

export interface Product {
  id: string;
  storeId: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  isActive: boolean;
  sku: string;
  categories: ProductCategory[];
  images: ProductImage[];
  variations: ProductVariation[];
}

export interface ProductsPage {
  pageIndex: number;
  pageSize: number;
  totalCount: number;
  hasMore: boolean;
  items: Product[];
}

export interface ProductQueryParams {
  pageIndex?: number;
  pageSize?: number;
  search?: string;
  categoryId?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

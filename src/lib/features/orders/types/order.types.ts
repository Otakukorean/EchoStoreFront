export interface CreateOrderItemDto {
  productId: string;
  quantity: number;
}

export interface CreateOrderDto {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  items: CreateOrderItemDto[];
}

export interface CreateOrderRequest {
  createOrderDto: CreateOrderDto;
}

export interface OrderLineItem {
  id: string;
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  storeId: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  status: string;
  subtotal: number;
  total: number;
  createdAt: string;
  items: OrderLineItem[];
}

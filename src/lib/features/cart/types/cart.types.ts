export interface CartItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  variationId?: string;
  variationValue?: string;
  imageUrl?: string;
}

export interface CartState {
  items: CartItem[];
}

export interface CartContextValue {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  updateQuantity: (
    productId: string,
    variationId: string | undefined,
    quantity: number
  ) => void;
  removeItem: (productId: string, variationId: string | undefined) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
}

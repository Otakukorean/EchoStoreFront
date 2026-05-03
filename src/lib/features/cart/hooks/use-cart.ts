import { useCartContext } from "../context/cart.context";

/**
 * Returns the cart context value.
 * Must be used within a CartProvider — throws otherwise.
 */
export function useCart() {
  return useCartContext();
}

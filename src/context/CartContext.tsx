import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';
import { addItem, countUnits, decrementItem, removeItem, sumAmount } from './cartLogic';

type CartContextValue = {
  cartItems: CartItem[];
  totalItems: number;
  totalAmount: number;
  addToCart: (product: Product) => void;
  decrementQuantity: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  getProductCount: (productId: string) => number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = useCallback((product: Product) => {
    setCartItems((current) => addItem(current, product));
  }, []);

  const decrementQuantity = useCallback((productId: string) => {
    setCartItems((current) => decrementItem(current, productId));
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCartItems((current) => removeItem(current, productId));
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const getProductCount = useCallback(
    (productId: string) => cartItems.find((item) => item.product.id === productId)?.count ?? 0,
    [cartItems],
  );

  const totalItems = countUnits(cartItems);
  const totalAmount = sumAmount(cartItems);

  const value = useMemo(
    () => ({
      cartItems,
      totalItems,
      totalAmount,
      addToCart,
      decrementQuantity,
      removeFromCart,
      clearCart,
      getProductCount,
    }),
    [cartItems, totalItems, totalAmount, addToCart, decrementQuantity, removeFromCart, clearCart, getProductCount],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return context;
}

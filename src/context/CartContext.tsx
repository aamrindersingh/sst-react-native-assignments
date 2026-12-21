import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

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
    setCartItems((current) => {
      const existing = current.find((item) => item.product.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.product.id === product.id ? { ...item, count: item.count + 1 } : item,
        );
      }
      return [...current, { product, count: 1 }];
    });
  }, []);

  const decrementQuantity = useCallback((productId: string) => {
    setCartItems((current) =>
      current
        .map((item) => (item.product.id === productId ? { ...item, count: item.count - 1 } : item))
        .filter((item) => item.count > 0),
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCartItems((current) => current.filter((item) => item.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const getProductCount = useCallback(
    (productId: string) => cartItems.find((item) => item.product.id === productId)?.count ?? 0,
    [cartItems],
  );

  const totalItems = cartItems.reduce((sum, item) => sum + item.count, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + item.product.price * item.count, 0);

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

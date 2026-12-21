import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

export function addItem(items: CartItem[], product: Product): CartItem[] {
  if (!Number.isFinite(product.price) || product.price < 0) return items;
  const existing = items.find((item) => item.product.id === product.id);
  if (existing) {
    return items.map((item) =>
      item.product.id === product.id ? { ...item, count: item.count + 1 } : item,
    );
  }
  return [...items, { product, count: 1 }];
}

export function decrementItem(items: CartItem[], productId: string): CartItem[] {
  return items
    .map((item) => (item.product.id === productId ? { ...item, count: item.count - 1 } : item))
    .filter((item) => item.count > 0);
}

export function removeItem(items: CartItem[], productId: string): CartItem[] {
  return items.filter((item) => item.product.id !== productId);
}

export function countUnits(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.count, 0);
}

export function sumAmount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.product.price * item.count, 0);
}

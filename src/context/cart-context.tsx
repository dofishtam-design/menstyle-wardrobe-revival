import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import {
  addItem,
  cartCount,
  cartTotal,
  removeItem,
  sanitizeCart,
  setQuantity,
  type CartItem,
  type NewCartItem,
} from "@/lib/cart";
import { reconcileCart } from "@/lib/cart-catalog";

const CART_KEY = "menstyle:cart";

interface CartContextValue {
  items: CartItem[];
  /** false cho đến khi giỏ hàng được đọc từ localStorage. */
  ready: boolean;
  count: number;
  total: number;
  add: (item: NewCartItem, quantity: number) => void;
  updateQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  // Đọc giỏ hàng sau khi trang đã hiển thị, để máy chủ và trình duyệt vẽ giống nhau.
  useEffect(() => {
    const read = () => {
      try {
        const stored: unknown = JSON.parse(window.localStorage.getItem(CART_KEY) ?? "[]");
        setItems(reconcileCart(sanitizeCart(stored)));
      } catch {
        setItems([]);
      }
    };
    // Đồng bộ khi tab khác thay đổi giỏ hàng (key null = localStorage.clear()).
    const onStorage = (event: StorageEvent) => {
      if (event.key === CART_KEY || event.key === null) read();
    };
    read();
    setReady(true);
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // Bộ nhớ đầy hoặc bị chặn: giỏ hàng vẫn dùng được trong phiên này.
    }
  }, [items, ready]);

  const add = useCallback((item: NewCartItem, quantity: number) => {
    setItems((current) => addItem(current, item, quantity));
  }, []);
  const updateQuantity = useCallback((key: string, quantity: number) => {
    setItems((current) => setQuantity(current, key, quantity));
  }, []);
  const remove = useCallback((key: string) => {
    setItems((current) => removeItem(current, key));
  }, []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      ready,
      count: cartCount(items),
      total: cartTotal(items),
      add,
      updateQuantity,
      remove,
      clear,
    }),
    [items, ready, add, updateQuantity, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart phải được dùng bên trong CartProvider");
  return context;
}

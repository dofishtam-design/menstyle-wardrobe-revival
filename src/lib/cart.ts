/** Logic giỏ hàng thuần, không phụ thuộc React hay trình duyệt. */
export interface CartItem {
  /** Một dòng = một sản phẩm + kích thước + màu. */
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
}

export type NewCartItem = Omit<CartItem, "key" | "quantity">;

export const MAX_QUANTITY = 10;

export function cartKey(productId: string, size: string, color: string): string {
  return `${productId}|${size}|${color}`;
}

function clampQuantity(quantity: number): number {
  return Math.min(MAX_QUANTITY, Math.max(1, Math.round(quantity)));
}

export function addItem(items: CartItem[], item: NewCartItem, quantity: number): CartItem[] {
  const key = cartKey(item.productId, item.size, item.color);
  const existing = items.find((line) => line.key === key);
  if (existing) {
    return items.map((line) =>
      line.key === key ? { ...line, quantity: clampQuantity(line.quantity + quantity) } : line,
    );
  }
  return [...items, { ...item, key, quantity: clampQuantity(quantity) }];
}

export function setQuantity(items: CartItem[], key: string, quantity: number): CartItem[] {
  return items.map((line) =>
    line.key === key ? { ...line, quantity: clampQuantity(quantity) } : line,
  );
}

export function removeItem(items: CartItem[], key: string): CartItem[] {
  return items.filter((line) => line.key !== key);
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((sum, line) => sum + line.quantity, 0);
}

export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, line) => sum + line.price * line.quantity, 0);
}

/** Lọc dữ liệu đọc từ localStorage: bỏ dòng hỏng, gộp dòng trùng, giới hạn số lượng. */
export function sanitizeCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  return value.reduce<CartItem[]>((items, line: Partial<CartItem> | null) => {
    if (!line) return items;
    const { productId, slug, name, image, price, size, color, quantity } = line;
    if (
      typeof productId !== "string" ||
      typeof slug !== "string" ||
      typeof name !== "string" ||
      typeof image !== "string" ||
      typeof size !== "string" ||
      typeof color !== "string"
    )
      return items;
    if (typeof price !== "number" || !Number.isFinite(price) || price < 0) return items;
    if (typeof quantity !== "number" || !Number.isFinite(quantity)) return items;
    const item: NewCartItem = { productId, slug, name, image, price, size, color };
    return addItem(items, item, quantity);
  }, []);
}

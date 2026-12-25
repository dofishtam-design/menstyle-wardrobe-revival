import { cartTotal, sanitizeCart, type CartItem } from "@/lib/cart";

/** Đơn hàng demo, lưu trong localStorage của trình duyệt. */
export interface Order {
  id: string;
  createdAt: string;
  customer: { name: string; phone: string; address: string; note: string };
  items: CartItem[];
  /** Tổng thanh toán, đã gồm phí vận chuyển. */
  total: number;
  shippingFee: number;
  status: string;
}

export type Customer = Order["customer"];
export type CustomerErrors = Partial<Record<keyof Customer, string>>;

export const SHIPPING_FEE = 30_000;
export const FREE_SHIPPING_FROM = 1_000_000;

export function shippingFee(subtotal: number): number {
  return subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
}

export function validateCustomer({ name, phone, address }: Customer): CustomerErrors {
  const errors: CustomerErrors = {};
  if (name.trim().length < 2) errors.name = "Vui lòng nhập họ tên (ít nhất 2 ký tự).";
  if (!/^(0|\+84)\d{9}$/.test(phone.replace(/[\s.-]/g, "")))
    errors.phone = "Số điện thoại gồm 10 số bắt đầu bằng 0, hoặc dạng +84.";
  if (address.trim().length < 10)
    errors.address = "Vui lòng nhập địa chỉ đầy đủ (ít nhất 10 ký tự).";
  return errors;
}

export function createOrder(customer: Customer, items: CartItem[]): Order {
  if (items.length === 0) throw new Error("Giỏ hàng trống");
  if (Object.keys(validateCustomer(customer)).length) throw new Error("Thông tin không hợp lệ");
  const subtotal = cartTotal(items);
  const fee = shippingFee(subtotal);
  return {
    id: createOrderId(),
    createdAt: new Date().toISOString(),
    customer: {
      name: customer.name.trim(),
      phone: customer.phone.trim(),
      address: customer.address.trim(),
      note: customer.note.trim(),
    },
    items,
    shippingFee: fee,
    total: subtotal + fee,
    status: "Đã tiếp nhận",
  };
}

const ORDERS_KEY = "menstyle:orders";

export function loadOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return (parsed as Partial<Order>[]).flatMap((order) => {
      const items = sanitizeCart(order?.items);
      const valid =
        typeof order?.id === "string" &&
        typeof order.createdAt === "string" &&
        !Number.isNaN(Date.parse(order.createdAt)) &&
        typeof order.customer?.name === "string" &&
        Number.isFinite(order.total) &&
        items.length > 0;
      if (!valid) return [];
      const text = (value: unknown, fallback = "Chưa có") =>
        typeof value === "string" && value.trim() ? value : fallback;
      const { name, phone, address, note } = order.customer!;
      return [
        {
          id: order.id!,
          createdAt: order.createdAt!,
          total: order.total!,
          items,
          shippingFee: Number.isFinite(order.shippingFee) ? order.shippingFee! : 0,
          status: text(order.status, "Đã tiếp nhận"),
          customer: {
            name: text(name),
            phone: text(phone),
            address: text(address),
            note: text(note, ""),
          },
        },
      ];
    });
  } catch {
    return [];
  }
}

export function saveOrder(order: Order): void {
  window.localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...loadOrders()]));
}

export function clearOrders(): void {
  window.localStorage.removeItem(ORDERS_KEY);
}

export function createOrderId(): string {
  const random = Math.random().toString(36).slice(2, 6);
  return `MS${Date.now().toString(36)}-${random}`.toUpperCase();
}

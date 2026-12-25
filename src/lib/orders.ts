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

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function textOr(value: unknown, fallback = "Chưa có"): string {
  return typeof value === "string" && value.trim() ? value : fallback;
}

/** Đọc một đơn hàng từ localStorage; trả về mảng rỗng nếu dữ liệu hỏng. */
function readOrder(value: unknown): Order[] {
  if (!isRecord(value)) return [];
  const items = sanitizeCart(value["items"]);
  const id = value["id"];
  const createdAt = value["createdAt"];
  const customer = value["customer"];
  const total = value["total"];
  const fee = value["shippingFee"];
  if (typeof id !== "string" || typeof createdAt !== "string") return [];
  if (Number.isNaN(Date.parse(createdAt))) return [];
  if (!isRecord(customer) || typeof customer["name"] !== "string") return [];
  if (typeof total !== "number" || !Number.isFinite(total) || items.length === 0) return [];
  return [
    {
      id,
      createdAt,
      total,
      items,
      shippingFee: typeof fee === "number" && Number.isFinite(fee) ? fee : 0,
      status: textOr(value["status"], "Đã tiếp nhận"),
      customer: {
        name: textOr(customer["name"]),
        phone: textOr(customer["phone"]),
        address: textOr(customer["address"]),
        note: textOr(customer["note"], ""),
      },
    },
  ];
}

export function loadOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    const list: unknown[] = parsed;
    return list.flatMap(readOrder);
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

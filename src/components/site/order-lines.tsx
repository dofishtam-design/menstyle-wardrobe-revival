import type { CartItem } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

export function OrderLines({ items }: { items: CartItem[] }) {
  return (
    <ul className="divide-y text-sm">
      {items.map((item) => (
        <li key={item.key} className="flex justify-between gap-4 py-3">
          <span className="min-w-0">
            {item.name}
            <span className="block text-xs text-muted-foreground">
              {item.color} · {item.size} · {formatPrice(item.price)} × {item.quantity}
            </span>
          </span>
          <span className="shrink-0">{formatPrice(item.price * item.quantity)}</span>
        </li>
      ))}
    </ul>
  );
}

export function Totals({ total, fee }: { total: number; fee: number }) {
  return (
    <dl className="space-y-2 border-t pt-4 text-sm">
      <div className="flex justify-between">
        <dt>Tiền hàng</dt>
        <dd>{formatPrice(total - fee)}</dd>
      </div>
      <div className="flex justify-between">
        <dt>Phí vận chuyển</dt>
        <dd>{fee ? formatPrice(fee) : "Miễn phí"}</dd>
      </div>
      <div className="flex justify-between text-base font-semibold">
        <dt>Tổng thanh toán</dt>
        <dd data-testid="grand-total">{formatPrice(total)}</dd>
      </div>
    </dl>
  );
}

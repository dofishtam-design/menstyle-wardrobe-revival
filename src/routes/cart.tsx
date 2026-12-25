import { SafeImg } from "@/components/site/safe-img";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ShoppingBag, Trash2 } from "lucide-react";

import { QuantityStepper } from "@/components/product/quantity-stepper";
import { EmptyState } from "@/components/site/empty-state";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/format";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Giỏ hàng – MENSTYLE" }] }),
  component: CartPage,
});

function CartPage() {
  const { items, ready, total, updateQuantity, remove, clear } = useCart();

  if (!ready) return <p className="py-20 text-center text-sm">Đang tải giỏ hàng…</p>;
  if (items.length === 0)
    return (
      <EmptyState
        icon={<ShoppingBag className="size-7" />}
        title="Giỏ hàng trống"
        description="Bạn chưa thêm sản phẩm nào."
        action={
          <Button asChild size="cta">
            <Link to="/products">Tiếp tục mua sắm</Link>
          </Button>
        }
      />
    );

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold">Giỏ hàng</h1>
      <ul className="mt-8 divide-y border-y">
        {items.map((item) => (
          <li key={item.key} className="flex gap-4 py-5">
            <SafeImg src={item.image} alt={item.name} className="h-28 w-22 bg-muted object-cover" />
            <div className="min-w-0 flex-1">
              <Link to="/products/$slug" params={{ slug: item.slug }} className="font-medium">
                {item.name}
              </Link>
              <p className="text-sm text-muted-foreground">
                Màu: {item.color} · Size: {item.size}
              </p>
              <p className="text-sm">Đơn giá: {formatPrice(item.price)}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <QuantityStepper
                  value={item.quantity}
                  onChange={(value) => updateQuantity(item.key, value)}
                  label={`Số lượng ${item.name}`}
                />
                <span className="font-semibold">{formatPrice(item.price * item.quantity)}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Xóa ${item.name} (${item.color}, ${item.size})`}
                  onClick={() => remove(item.key)}
                >
                  <Trash2 />
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-between text-lg font-semibold">
        <span>Tổng tiền hàng</span>
        <span data-testid="cart-total">{formatPrice(total)}</span>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button
          variant="ghost"
          size="cta"
          onClick={() => {
            if (window.confirm("Xóa toàn bộ giỏ hàng?")) clear();
          }}
        >
          Xóa giỏ hàng
        </Button>
        <Button asChild variant="outline" size="cta">
          <Link to="/products">Tiếp tục mua sắm</Link>
        </Button>
        <Button asChild size="cta">
          <Link to="/checkout">Tiến hành thanh toán</Link>
        </Button>
      </div>
    </div>
  );
}

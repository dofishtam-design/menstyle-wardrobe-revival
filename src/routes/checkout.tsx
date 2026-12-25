import { useRef, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CircleCheck, ShoppingBag } from "lucide-react";

import { EmptyState } from "@/components/site/empty-state";
import { OrderLines, Totals } from "@/components/site/order-lines";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import {
  createOrder,
  saveOrder,
  shippingFee,
  validateCustomer,
  type CustomerErrors,
  type Order,
} from "@/lib/orders";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Thanh toán – MENSTYLE" }] }),
  component: CheckoutPage,
});

const fields = [
  { id: "name", label: "Họ tên", autoComplete: "name" },
  { id: "phone", label: "Số điện thoại", autoComplete: "tel" },
  { id: "address", label: "Địa chỉ giao hàng", autoComplete: "street-address" },
  { id: "note", label: "Ghi chú đơn hàng (không bắt buộc)", autoComplete: "off" },
] as const;

function CheckoutPage() {
  const { items, ready, total, clear } = useCart();
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "", note: "" });
  const [errors, setErrors] = useState<CustomerErrors>({});
  const [saveError, setSaveError] = useState(false);
  const [placed, setPlaced] = useState<Order | null>(null);

  const submitted = useRef(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (submitted.current) return;
    setSaveError(false);
    const found = validateCustomer(customer);
    setErrors(found);
    if (Object.keys(found).length || items.length === 0) return;
    try {
      const order = createOrder(customer, items);
      saveOrder(order);
      submitted.current = true;
      setPlaced(order);
      clear();
    } catch {
      setSaveError(true);
    }
  }

  if (placed)
    return (
      <EmptyState
        icon={<CircleCheck className="size-7" />}
        title="Đặt hàng thành công"
        description={`Mã đơn hàng: ${placed.id}. Đây là đơn demo, không phát sinh thanh toán.`}
        action={
          <Button asChild size="cta">
            <Link to="/account">Xem lịch sử đơn hàng</Link>
          </Button>
        }
      />
    );
  if (!ready) return <p className="py-20 text-center text-sm">Đang tải…</p>;
  if (items.length === 0)
    return (
      <EmptyState
        icon={<ShoppingBag className="size-7" />}
        title="Chưa có gì để thanh toán"
        description="Giỏ hàng đang trống."
        action={
          <Button asChild size="cta">
            <Link to="/products">Tiếp tục mua sắm</Link>
          </Button>
        }
      />
    );

  const fee = shippingFee(total);
  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2">
      <form noValidate onSubmit={submit} className="space-y-5">
        <h1 className="text-3xl font-extrabold">Thanh toán</h1>
        <p className="text-sm text-muted-foreground">
          Thanh toán demo, không thu tiền thật. Thông tin chỉ lưu trên trình duyệt này.
        </p>
        {fields.map(({ id, label, autoComplete }) => (
          <div key={id}>
            <label htmlFor={id} className="text-sm font-medium">
              {label}
            </label>
            <input
              id={id}
              autoComplete={autoComplete}
              value={customer[id]}
              onChange={(event) => setCustomer({ ...customer, [id]: event.target.value })}
              aria-invalid={Boolean(errors[id])}
              aria-describedby={errors[id] ? `${id}-error` : undefined}
              className="mt-1 h-11 w-full border bg-background px-3 text-sm aria-invalid:border-destructive"
            />
            {errors[id] ? (
              <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-destructive">
                {errors[id]}
              </p>
            ) : null}
          </div>
        ))}
        {saveError ? (
          <p role="alert" className="text-sm text-destructive">
            Không lưu được đơn hàng. Hãy kiểm tra bộ nhớ trình duyệt; giỏ hàng vẫn được giữ.
          </p>
        ) : null}
        <Button type="submit" size="cta" className="w-full">
          Xác nhận đặt hàng
        </Button>
      </form>
      <section aria-label="Đơn hàng của bạn">
        <OrderLines items={items} />
        <Totals total={total + fee} fee={fee} />
      </section>
    </div>
  );
}

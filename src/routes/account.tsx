import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { OrderLines, Totals } from "@/components/site/order-lines";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { loadOrders, type Order } from "@/lib/orders";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{ title: "Tài khoản demo – MENSTYLE" }] }),
  component: AccountPage,
});

function AccountPage() {
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => {
    const read = () => setOrders(loadOrders());
    read();
    window.addEventListener("storage", read);
    return () => window.removeEventListener("storage", read);
  }, []);

  const customer = orders?.[0]?.customer;
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold">Tài khoản demo</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Không có đăng nhập hay xác thực. Dữ liệu chỉ lưu trên trình duyệt này.
      </p>
      {customer ? (
        <section className="mt-8 border p-4 text-sm">
          <h2 className="font-semibold">Thông tin khách hàng (từ đơn gần nhất)</h2>
          <p>{customer.name}</p>
          <p>{customer.phone}</p>
          <p>{customer.address}</p>
        </section>
      ) : null}
      <h2 className="mt-10 text-xl font-bold">Lịch sử đơn hàng</h2>
      {orders === null ? <p className="mt-4 text-sm">Đang tải…</p> : null}
      {orders?.length === 0 ? (
        <div className="mt-4 space-y-4 text-sm">
          <p>Bạn chưa có đơn hàng nào.</p>
          <Button asChild size="cta">
            <Link to="/products">Mua sắm ngay</Link>
          </Button>
        </div>
      ) : null}
      {orders?.map((order) => (
        <details key={order.id} className="mt-4 border p-4">
          <summary className="cursor-pointer text-sm">
            <strong>{order.id}</strong> · {new Date(order.createdAt).toLocaleDateString("vi-VN")} ·{" "}
            {formatPrice(order.total)} · {order.status} (demo)
          </summary>
          <p className="mt-3 text-sm">
            Giao đến: {order.customer.name}, {order.customer.phone}, {order.customer.address}
          </p>
          {order.customer.note ? <p className="text-sm">Ghi chú: {order.customer.note}</p> : null}
          <OrderLines items={order.items} />
          <Totals total={order.total} fee={order.shippingFee} />
        </details>
      ))}
    </div>
  );
}

import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { products } from "@/data/products";
import { CartProvider } from "@/context/cart-context";
import { formatPrice } from "@/lib/format";
import { addItem, sanitizeCart } from "@/lib/cart";
import { reconcileCart } from "@/lib/cart-catalog";
import { createOrder, loadOrders, validateCustomer } from "@/lib/orders";
import { Route as Account } from "@/routes/account";
import { Route as Cart } from "@/routes/cart";
import { Route as Checkout } from "@/routes/checkout";
import { routeTree } from "@/routeTree.gen";

const product = products[0]!;
const shirt = {
  productId: product.id,
  slug: product.slug,
  name: product.name,
  image: product.image,
  price: 200_000,
  size: product.sizes[0]!,
  color: product.colors[0]!.name,
};
const seed = () => localStorage.setItem("menstyle:cart", JSON.stringify(addItem([], shirt, 2)));

function open(path: string) {
  const root = createRootRoute({
    component: () => (
      <CartProvider>
        <Outlet />
      </CartProvider>
    ),
  });
  const pages = Object.entries({ "/cart": Cart, "/checkout": Checkout, "/account": Account });
  const router = createRouter({
    routeTree: root.addChildren(
      pages.map(([p, route]) =>
        createRoute({ getParentRoute: () => root, path: p, component: route.options.component! }),
      ),
    ),
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  render(<RouterProvider router={router} />);
}
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const type = (label: RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.restoreAllMocks();
});

describe("routes", () => {
  it.each(["/", "/products", "/products/ao", "/cart", "/checkout", "/account"])("%s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe("__root__");
  });
});

describe("data", () => {
  it("separates size and color, drops corrupt lines", () => {
    let items = addItem([], shirt, 1);
    items = addItem(items, shirt, 1);
    items = addItem(items, { ...shirt, size: product.sizes[1]! }, 1);
    items = addItem(items, { ...shirt, color: "Khác" }, 1);
    expect(items.map((line) => line.quantity)).toEqual([2, 1, 1]);
    expect(sanitizeCart([null, 1, {}, ...items])).toEqual(items);
    localStorage.setItem("menstyle:orders", "[null,{}]");
    expect(loadOrders()).toEqual([]);
  });
  it("validates checkout and creates an order with shipping", () => {
    const customer = { name: "An", phone: "0901234567", address: "12 Phố Huế, Hà Nội", note: "" };
    expect(Object.keys(validateCustomer({ ...customer, phone: "123" }))).toEqual(["phone"]);
    expect(createOrder(customer, addItem([], shirt, 1)).total).toBe(230_000);
    expect(() => createOrder(customer, [])).toThrow();
  });
});

describe("pages", () => {
  it("updates, persists and removes cart lines; syncs other tabs", async () => {
    seed();
    open("/cart");
    await screen.findByText(product.name);
    click("Tăng số lượng");
    expect(screen.getByTestId("cart-total")).toHaveTextContent(formatPrice(product.price * 3));
    expect(localStorage.getItem("menstyle:cart")).toContain('"quantity":3');
    seed();
    act(() => {
      window.dispatchEvent(new StorageEvent("storage", { key: "menstyle:cart" }));
    });
    expect(screen.getByTestId("cart-total")).toHaveTextContent(formatPrice(product.price * 2));
    click(new RegExp(`^Xóa ${product.name}`));
    expect(screen.getByText("Giỏ hàng trống")).toBeInTheDocument();
  });
  it("clears the cart and survives corrupt storage", async () => {
    seed();
    open("/cart");
    await screen.findByText(product.name);
    vi.spyOn(window, "confirm").mockReturnValue(true);
    click("Xóa giỏ hàng");
    expect(screen.getByText("Giỏ hàng trống")).toBeInTheDocument();
    cleanup();
    localStorage.setItem("menstyle:cart", "{broken");
    open("/checkout");
    expect(await screen.findByText("Chưa có gì để thanh toán")).toBeInTheDocument();
  });
  it("checks out, empties the cart and shows history", async () => {
    seed();
    open("/checkout");
    await screen.findByLabelText("Họ tên");
    click("Xác nhận đặt hàng");
    expect(screen.getAllByRole("alert")).toHaveLength(3);
    type(/Họ tên/, "Nguyễn An");
    type(/Số điện thoại/, "0901 234 567");
    type(/Địa chỉ/, "12 Phố Huế, Hà Nội");
    click("Xác nhận đặt hàng");
    expect(screen.getByText("Đặt hàng thành công")).toBeInTheDocument();
    expect(localStorage.getItem("menstyle:cart")).toBe("[]");
    const [order] = loadOrders();
    cleanup();
    open("/account");
    expect(await screen.findByText(order!.id)).toBeInTheDocument();
  });
});

describe("review fixes", () => {
  it("drops unknown products and restores catalog price", () => {
    const stale = addItem(addItem([], { ...shirt, price: 1 }, 1), { ...shirt, productId: "x" }, 1);
    expect(reconcileCart(stale)).toMatchObject([{ price: product.price }]);
  });
  it("keeps the cart when saving fails, and creates one order on double submit", async () => {
    seed();
    open("/checkout");
    await screen.findByLabelText("Họ tên");
    type(/Họ tên/, "Nguyễn An");
    type(/Số điện thoại/, "0901234567");
    type(/Địa chỉ/, "12 Phố Huế, Hà Nội");
    const original = Storage.prototype.setItem.bind(localStorage);
    const spy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(function (key, value) {
      if (key === "menstyle:orders") throw new Error("quota");
      original(key, value);
    });
    click("Xác nhận đặt hàng");
    expect(screen.getByRole("alert")).toHaveTextContent("Không lưu được");
    expect(localStorage.getItem("menstyle:cart")).toContain(product.id);
    spy.mockRestore();
    const form = screen.getByRole("button", { name: "Xác nhận đặt hàng" }).closest("form")!;
    act(() => {
      fireEvent.submit(form);
      fireEvent.submit(form);
    });
    expect(loadOrders()).toHaveLength(1);
  });
  it("shows several orders, even with missing customer fields", async () => {
    const base = { createdAt: new Date().toISOString(), total: 1, items: addItem([], shirt, 1) };
    const orders = ["A1", "A2"].map((id) => ({ ...base, id, customer: { name: "An" } }));
    localStorage.setItem("menstyle:orders", JSON.stringify(orders));
    open("/account");
    expect(await screen.findByText("A2")).toBeInTheDocument();
    expect(screen.getByText("A1")).toBeInTheDocument();
    expect(screen.getAllByText("Chưa có")).not.toHaveLength(0);
  });
});

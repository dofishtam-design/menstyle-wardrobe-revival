import { describe, expect, it } from "vitest";

import {
  addItem,
  cartCount,
  cartTotal,
  removeItem,
  setQuantity,
  type NewCartItem,
} from "@/lib/cart";

const shirt: NewCartItem = {
  productId: "p01",
  slug: "ao",
  name: "Áo",
  image: "",
  price: 590_000,
  size: "M",
  color: "Trắng",
};
const belt: NewCartItem = {
  ...shirt,
  productId: "p11",
  price: 450_000,
  size: "Free size",
  color: "Đen",
};

describe("giỏ hàng", () => {
  it("tính tổng tiền = giá × số lượng của mọi dòng", () => {
    const items = addItem(addItem([], shirt, 2), belt, 1);
    expect(cartTotal(items)).toBe(1_630_000);
    expect(cartCount(items)).toBe(3);
  });

  it("gộp cùng sản phẩm, cùng kích thước và màu vào một dòng", () => {
    const items = addItem(addItem([], shirt, 1), shirt, 2);
    expect(items).toHaveLength(1);
    expect(items[0]?.quantity).toBe(3);
  });

  it("tách dòng khi khác kích thước", () => {
    const items = addItem(addItem([], shirt, 1), { ...shirt, size: "L" }, 1);
    expect(items).toHaveLength(2);
  });

  it("đổi số lượng và xóa sản phẩm", () => {
    const items = addItem(addItem([], shirt, 1), belt, 1);
    const key = items[0]?.key ?? "";
    expect(cartTotal(setQuantity(items, key, 3))).toBe(590_000 * 3 + 450_000);
    expect(cartTotal(removeItem(items, key))).toBe(450_000);
  });
});

import { describe, expect, it } from "vitest";

import { products } from "@/data/products";
import { filterProducts } from "@/lib/catalog";

describe("danh sách sản phẩm", () => {
  it("có ít nhất 12 sản phẩm mẫu", () => {
    expect(products.length).toBeGreaterThanOrEqual(12);
  });

  it("lọc theo danh mục", () => {
    const result = filterProducts(products, { category: "giay" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((product) => product.category === "giay")).toBe(true);
  });

  it("lọc theo khoảng giá", () => {
    const result = filterProducts(products, { price: "duoi-500" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((product) => product.price < 500_000)).toBe(true);
  });

  it("lọc theo kích thước", () => {
    const result = filterProducts(products, { size: "XL" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((product) => product.sizes.includes("XL"))).toBe(true);
  });

  it("tìm kiếm không phân biệt dấu", () => {
    const result = filterProducts(products, { q: "so mi" });
    expect(result.map((product) => product.slug)).toContain("ao-so-mi-oxford-trang");
  });

  it.each([
    ["áo", "ao"],
    ["quần", "quan"],
    ["giày", "giay"],
    ["phụ kiện", "phu-kien"],
  ])("tìm \"%s\" chỉ trả về sản phẩm thuộc danh mục %s", (q, category) => {
    const result = filterProducts(products, { q });
    const expected = products.filter((product) => product.category === category);
    expect(result).toHaveLength(expected.length);
    expect(result.every((product) => product.category === category)).toBe(true);
  });

  it("tìm \"áo\" không trả về giày", () => {
    const result = filterProducts(products, { q: "áo" });
    expect(result.some((product) => product.category === "giay")).toBe(false);
  });

  it("tìm theo tên sản phẩm với nhiều từ khóa", () => {
    const result = filterProducts(products, { q: "sneaker trắng" });
    expect(result.map((product) => product.slug)).toEqual(["giay-sneaker-da-trang"]);
  });

  it("tìm kiếm vẫn kết hợp được với bộ lọc danh mục", () => {
    expect(filterProducts(products, { q: "áo", category: "giay" })).toHaveLength(0);
    const result = filterProducts(products, { q: "da", category: "giay" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((product) => product.category === "giay")).toBe(true);
  });

  it("sắp xếp theo giá tăng dần và giảm dần", () => {
    const up = filterProducts(products, { sort: "gia-tang" }).map((product) => product.price);
    const down = filterProducts(products, { sort: "gia-giam" }).map((product) => product.price);
    expect(up).toEqual(up.toSorted((a, b) => a - b));
    expect(down).toEqual(down.toSorted((a, b) => b - a));
  });

  it("mặc định sắp xếp sản phẩm mới nhất trước", () => {
    const dates = filterProducts(products, {}).map((product) => product.releasedAt);
    expect(dates).toEqual(dates.toSorted().toReversed());
  });
});

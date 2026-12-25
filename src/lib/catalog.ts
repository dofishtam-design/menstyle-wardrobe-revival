import type { Product } from "@/data/products";
import { normalizeText } from "@/lib/format";

/** Trạng thái lọc của trang danh sách sản phẩm, lưu trên URL. */
export interface ProductSearch {
  q?: string;
  category?: string;
  size?: string;
  price?: string;
  sort?: string;
}

export type ProductSearchPatch = { [K in keyof ProductSearch]?: string | undefined };

export const PRICE_RANGES = [
  { id: "duoi-500", label: "Dưới 500.000₫", matches: (price: number) => price < 500_000 },
  {
    id: "500-1000",
    label: "500.000₫ – 1.000.000₫",
    matches: (price: number) => price >= 500_000 && price <= 1_000_000,
  },
  { id: "tren-1000", label: "Trên 1.000.000₫", matches: (price: number) => price > 1_000_000 },
];

export const SORT_OPTIONS = [
  { id: "moi-nhat", label: "Mới nhất" },
  { id: "gia-tang", label: "Giá: thấp đến cao" },
  { id: "gia-giam", label: "Giá: cao đến thấp" },
];

export const DEFAULT_SORT = "moi-nhat";

/** Gộp thay đổi vào bộ lọc hiện tại và bỏ các trường rỗng. */
export function mergeSearch(current: ProductSearch, patch: ProductSearchPatch): ProductSearch {
  const merged: ProductSearchPatch = { ...current, ...patch };
  const next: ProductSearch = {};
  for (const key of ["q", "category", "size", "price", "sort"] as const) {
    const value = merged[key];
    if (value !== undefined && value !== "") next[key] = value;
  }
  return next;
}

export function filterProducts(items: Product[], search: ProductSearch): Product[] {
  const query = search.q ? normalizeText(search.q) : "";
  const range = PRICE_RANGES.find((item) => item.id === search.price);

  const filtered = items.filter((product) => {
    if (search.category && product.category !== search.category) return false;
    if (search.size && !product.sizes.includes(search.size)) return false;
    if (range && !range.matches(product.price)) return false;
    if (query) {
      const haystack = normalizeText(`${product.name} ${product.summary} ${product.material}`);
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  return filtered.sort((a, b) => {
    if (search.sort === "gia-tang") return a.price - b.price;
    if (search.sort === "gia-giam") return b.price - a.price;
    return b.releasedAt.localeCompare(a.releasedAt);
  });
}

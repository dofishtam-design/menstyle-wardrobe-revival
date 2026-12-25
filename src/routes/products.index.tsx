import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, SearchX, SlidersHorizontal, X } from "lucide-react";

import { ProductFilters } from "@/components/product/product-filters";
import { ProductGrid } from "@/components/product/product-grid";
import { EmptyState } from "@/components/site/empty-state";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { getCategory, products } from "@/data/products";
import {
  DEFAULT_SORT,
  filterProducts,
  mergeSearch,
  SORT_OPTIONS,
  type ProductSearch,
  type ProductSearchPatch,
} from "@/lib/catalog";

function readParam(search: Record<string, unknown>, key: string): string | undefined {
  const value = search[key];
  if (typeof value === "string" || typeof value === "number") {
    const text = String(value).trim();
    return text === "" ? undefined : text;
  }
  return undefined;
}

export const Route = createFileRoute("/products/")({
  validateSearch: (search: Record<string, unknown>): ProductSearch =>
    mergeSearch(
      {},
      {
        q: readParam(search, "q"),
        category: readParam(search, "category"),
        size: readParam(search, "size"),
        price: readParam(search, "price"),
        sort: readParam(search, "sort"),
      },
    ),
  head: () => ({
    meta: [
      { title: "Sản phẩm – MENSTYLE" },
      {
        name: "description",
        content:
          "Tất cả áo, quần, giày và phụ kiện nam của MENSTYLE. Lọc theo danh mục, giá và kích thước.",
      },
      { property: "og:title", content: "Sản phẩm – MENSTYLE" },
      {
        property: "og:description",
        content: "Tất cả áo, quần, giày và phụ kiện nam của MENSTYLE.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [text, setText] = useState(search.q ?? "");

  // Đồng bộ ô tìm kiếm khi từ khóa đổi từ nơi khác (ví dụ ô tìm kiếm trên đầu trang).
  useEffect(() => {
    setText(search.q ?? "");
  }, [search.q]);

  function update(patch: ProductSearchPatch) {
    void navigate({
      to: ".",
      search: (prev) => mergeSearch(prev, patch),
      replace: true,
      resetScroll: false,
    });
  }

  const results = filterProducts(products, search);
  const category = search.category ? getCategory(search.category) : undefined;
  const hasFilters = Boolean(search.q || search.category || search.size || search.price);
  const sort = SORT_OPTIONS.some((option) => option.id === search.sort)
    ? (search.sort ?? DEFAULT_SORT)
    : DEFAULT_SORT;

  function clearAll() {
    void navigate({ to: ".", search: {}, replace: true, resetScroll: false });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="border-b pb-8">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
          Cửa hàng
        </p>
        <h1 className="mt-2 text-4xl font-extrabold uppercase sm:text-5xl">
          {category ? category.name : "Tất cả sản phẩm"}
        </h1>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14">
        <aside className="hidden lg:block" aria-label="Bộ lọc">
          <ProductFilters search={search} onChange={update} />
        </aside>

        <div className="min-w-0">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={text}
                onChange={(event) => {
                  setText(event.target.value);
                  update({ q: event.target.value });
                }}
                placeholder="Tìm kiếm sản phẩm…"
                aria-label="Tìm kiếm sản phẩm"
                className="h-11 w-full border border-input bg-background pl-10 pr-3 text-sm outline-hidden transition-colors placeholder:text-muted-foreground focus:border-foreground"
              />
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 sm:flex">
              <Select value={sort} onValueChange={(value) => update({ sort: value })}>
                <SelectTrigger className="h-11 min-w-0 sm:w-52" aria-label="Sắp xếp">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((option) => (
                    <SelectItem key={option.id} value={option.id}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="h-11 shrink-0 lg:hidden">
                    <SlidersHorizontal />
                    Bộ lọc
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-80 max-w-[85vw] overflow-y-auto"
                  aria-describedby={undefined}
                >
                  <SheetTitle className="text-lg font-bold uppercase">Bộ lọc</SheetTitle>
                  <div className="mt-8">
                    <ProductFilters search={search} onChange={update} />
                  </div>
                  <SheetClose asChild>
                    <Button size="cta" className="mt-10 w-full">
                      Xem {results.length} sản phẩm
                    </Button>
                  </SheetClose>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
            <p data-testid="result-count">{results.length} sản phẩm</p>
            {hasFilters ? (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-foreground underline-offset-4 hover:underline"
              >
                <X className="size-3.5" />
                Xóa bộ lọc
              </button>
            ) : null}
          </div>

          <div className="mt-8">
            {results.length > 0 ? (
              <ProductGrid products={results} />
            ) : (
              <EmptyState
                icon={<SearchX className="size-7" />}
                title="Không tìm thấy sản phẩm"
                description="Thử đổi từ khóa hoặc bỏ bớt bộ lọc để xem thêm sản phẩm."
                action={
                  <Button size="cta" onClick={clearAll}>
                    Xóa bộ lọc
                  </Button>
                }
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";

import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/context/cart-context";
import { categories } from "@/data/products";

const iconButton =
  "relative inline-flex h-10 w-10 items-center justify-center transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring";
const navLink =
  "relative py-2 text-xs font-medium uppercase tracking-[0.18em] text-foreground/80 transition-colors hover:text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform after:duration-300 hover:after:scale-x-100";

export function SiteHeader() {
  const { count, ready } = useCart();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    setQuery("");
    void navigate({ to: "/products", search: q ? { q } : {} });
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <Sheet>
            <SheetTrigger className={`${iconButton} -ml-2 lg:hidden`} aria-label="Mở menu">
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-80 max-w-[85vw]" aria-describedby={undefined}>
              <SheetTitle className="font-heading text-lg font-extrabold tracking-[0.2em]">
                MENSTYLE
              </SheetTitle>
              <nav className="mt-8 flex flex-col" aria-label="Menu di động">
                <SheetClose asChild>
                  <Link to="/" className="border-b py-4 text-sm uppercase tracking-[0.18em]">
                    Trang chủ
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    to="/products"
                    className="border-b py-4 text-sm uppercase tracking-[0.18em]"
                  >
                    Tất cả sản phẩm
                  </Link>
                </SheetClose>
                {categories.map((category) => (
                  <SheetClose asChild key={category.id}>
                    <Link
                      to="/products"
                      search={{ category: category.id }}
                      className="border-b py-4 text-sm uppercase tracking-[0.18em]"
                    >
                      {category.name}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link to="/account" className="py-4 text-sm uppercase tracking-[0.18em]">
                    Tài khoản
                  </Link>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Menu chính">
            <Link to="/products" className={navLink}>
              Tất cả
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                to="/products"
                search={{ category: category.id }}
                className={navLink}
              >
                {category.name}
              </Link>
            ))}
          </nav>
        </div>

        <Link
          to="/"
          className="font-heading text-xl font-extrabold tracking-[0.22em] sm:text-2xl"
          aria-label="MENSTYLE – Trang chủ"
        >
          MENSTYLE
        </Link>

        <div className="flex items-center justify-end">
          <button
            type="button"
            className={iconButton}
            aria-label={searchOpen ? "Đóng tìm kiếm" : "Tìm kiếm"}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
          >
            {searchOpen ? <X className="size-5" /> : <Search className="size-5" />}
          </button>
          <Link
            to="/account"
            className={`${iconButton} hidden sm:inline-flex`}
            aria-label="Tài khoản"
          >
            <User className="size-5" />
          </Link>
          <Link to="/cart" className={`${iconButton} -mr-2`} aria-label="Giỏ hàng">
            <ShoppingBag className="size-5" />
            {ready && count > 0 ? (
              <span
                data-testid="cart-count"
                className="absolute right-0.5 top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground"
              >
                {count}
              </span>
            ) : null}
          </Link>
        </div>
      </div>

      {searchOpen ? (
        <div className="border-t motion-safe:animate-page-in">
          <form
            onSubmit={submitSearch}
            role="search"
            className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8"
          >
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              autoFocus
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tìm áo sơ mi, quần jean, sneaker…"
              aria-label="Tìm kiếm sản phẩm"
              className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] underline-offset-4 hover:underline"
            >
              Tìm
            </button>
          </form>
        </div>
      ) : null}
    </header>
  );
}

import { SafeImg } from "@/components/site/safe-img";
import { Link } from "@tanstack/react-router";

import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className="group block focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <SafeImg
          src={product.image}
          alt={product.name}
          width={1152}
          height={1440}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.isNew ? (
            <span className="bg-primary px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-foreground">
              Mới
            </span>
          ) : null}
          {product.originalPrice ? (
            <span className="bg-background px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]">
              Giảm giá
            </span>
          ) : null}
        </div>
        <span className="absolute inset-x-3 bottom-3 translate-y-2 bg-background py-3 text-center text-[11px] font-semibold uppercase tracking-[0.18em] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-md:hidden">
          Xem chi tiết
        </span>
      </div>
      <div className="mt-4 space-y-1">
        <h3 className="font-sans text-sm font-medium leading-snug tracking-normal">
          {product.name}
        </h3>
        <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
          <span className="font-semibold">{formatPrice(product.price)}</span>
          {product.originalPrice ? (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          ) : null}
        </p>
      </div>
    </Link>
  );
}

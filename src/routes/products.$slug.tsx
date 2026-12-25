import { SafeImg } from "@/components/site/safe-img";
import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { Check, ChevronRight, PackageX, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

import { ProductGrid } from "@/components/product/product-grid";
import { QuantityStepper } from "@/components/product/quantity-stepper";
import { EmptyState } from "@/components/site/empty-state";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { getCategory, getProductBySlug, products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const product = loaderData?.product;
    if (!product) {
      return {
        meta: [
          { title: "Không tìm thấy sản phẩm – MENSTYLE" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    return {
      meta: [
        { title: `${product.name} – MENSTYLE` },
        { name: "description", content: product.summary },
        { property: "og:title", content: `${product.name} – MENSTYLE` },
        { property: "og:description", content: product.summary },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductNotFound() {
  return (
    <EmptyState
      icon={<PackageX className="size-7" />}
      title="Không tìm thấy sản phẩm"
      description="Sản phẩm này không tồn tại hoặc đã ngừng bán."
      action={
        <Button asChild size="cta">
          <Link to="/products">Xem tất cả sản phẩm</Link>
        </Button>
      }
    />
  );
}

function ProductError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <EmptyState
      icon={<PackageX className="size-7" />}
      title="Chưa tải được sản phẩm"
      description="Đã có lỗi xảy ra. Vui lòng thử lại sau."
      action={
        <Button asChild size="cta">
          <Link to="/products">Quay lại cửa hàng</Link>
        </Button>
      }
    />
  );
}

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const category = getCategory(product.category);
  const [size, setSize] = useState(product.sizes.length === 1 ? (product.sizes[0] ?? "") : "");
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);

  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  function addToCart() {
    if (!size) {
      setSizeError(true);
      return;
    }
    add(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.image,
        price: product.price,
        size,
        color,
      },
      quantity,
    );
    toast.success("Đã thêm vào giỏ hàng", {
      description: `${product.name} · ${size} · ${color} × ${quantity}`,
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <nav
        aria-label="Đường dẫn"
        className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
      >
        <Link to="/" className="hover:text-foreground">
          Trang chủ
        </Link>
        <ChevronRight className="size-3" />
        <Link to="/products" className="hover:text-foreground">
          Sản phẩm
        </Link>
        {category ? (
          <>
            <ChevronRight className="size-3" />
            <Link
              to="/products"
              search={{ category: category.id }}
              className="hover:text-foreground"
            >
              {category.name}
            </Link>
          </>
        ) : null}
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="aspect-[4/5] overflow-hidden bg-muted lg:sticky lg:top-24 lg:self-start">
          <SafeImg
            src={product.image}
            alt={product.name}
            width={1152}
            height={1440}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="min-w-0">
          {product.isNew ? (
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              Hàng mới về
            </p>
          ) : null}
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{product.name}</h1>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-3">
            <span className="text-2xl font-semibold" data-testid="product-price">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice ? (
              <span className="text-base text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            ) : null}
          </p>
          <p className="mt-6 leading-relaxed text-foreground/80">{product.description}</p>

          <div className="mt-8 space-y-7 border-t pt-8">
            <fieldset>
              <legend className="text-xs font-semibold uppercase tracking-[0.2em]">
                Màu sắc: <span className="font-normal normal-case tracking-normal">{color}</span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.colors.map((option) => {
                  const active = option.name === color;
                  return (
                    <button
                      key={option.name}
                      type="button"
                      aria-label={`Màu ${option.name}`}
                      aria-pressed={active}
                      onClick={() => setColor(option.name)}
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full border p-1 transition-colors",
                        active ? "border-foreground" : "border-transparent hover:border-input",
                      )}
                    >
                      <span
                        className="block h-full w-full rounded-full border"
                        style={{ backgroundColor: option.swatch }}
                      />
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-xs font-semibold uppercase tracking-[0.2em]">
                Kích thước
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((option) => {
                  const active = option === size;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-label={`Kích thước ${option}`}
                      aria-pressed={active}
                      onClick={() => {
                        setSize(option);
                        setSizeError(false);
                      }}
                      className={cn(
                        "h-12 min-w-12 border px-4 text-sm font-medium transition-colors",
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "hover:border-foreground",
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {sizeError ? (
                <p role="alert" className="mt-3 text-sm text-destructive">
                  Vui lòng chọn kích thước.
                </p>
              ) : null}
            </fieldset>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em]">Số lượng</p>
              <div className="mt-3">
                <QuantityStepper value={quantity} onChange={setQuantity} />
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="cta" className="h-14 sm:flex-1" onClick={addToCart}>
                <ShoppingBag />
                Thêm vào giỏ hàng
              </Button>
              <Button asChild size="cta" variant="outline" className="h-14">
                <Link to="/cart">Xem giỏ hàng</Link>
              </Button>
            </div>
          </div>

          <div className="mt-10 border-t pt-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em]">Chi tiết sản phẩm</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-foreground/80">
              {product.details.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <Check className="mt-0.5 size-4 shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm">
              <span className="font-semibold">Chất liệu:</span>{" "}
              <span className="text-foreground/80">{product.material}</span>
            </p>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-24" aria-label="Sản phẩm liên quan">
          <SectionHeading eyebrow="Có thể bạn thích" title="Sản phẩm liên quan" />
          <ProductGrid products={related} />
        </section>
      ) : null}
    </div>
  );
}

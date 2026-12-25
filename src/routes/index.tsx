import { SafeImg } from "@/components/site/safe-img";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import heroImage from "@/assets/hero.asset.json";
import { ProductGrid } from "@/components/product/product-grid";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { bestSellers, categories, newArrivals } from "@/data/products";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MENSTYLE – Thời trang nam tối giản" },
      {
        name: "description",
        content:
          "Bộ sưu tập thời trang nam tối giản của MENSTYLE: áo, quần, giày và phụ kiện tông trắng, đen, xám.",
      },
      { property: "og:title", content: "MENSTYLE – Thời trang nam tối giản" },
      {
        property: "og:description",
        content: "Áo, quần, giày và phụ kiện nam theo phong cách tối giản.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const viewAllLink =
  "group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] underline-offset-4 hover:underline";

function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-muted">
        <SafeImg
          src={heroImage.url}
          alt="Người mẫu nam mặc áo măng tô đen trong bộ sưu tập Thu Đông của MENSTYLE"
          width={1792}
          height={1008}
          fetchPriority="high"
          className="h-80 w-full object-cover object-[82%_center] sm:h-[26rem] md:absolute md:inset-0 md:h-full"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 md:flex md:min-h-[40rem] md:items-center md:py-24 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.28em]">
              Bộ sưu tập mới · Thu Đông 2026
            </p>
            <h1 className="mt-5 text-5xl font-extrabold uppercase leading-[0.95] sm:text-6xl lg:text-7xl">
              Tối giản.
              <br />
              Không thừa.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/80">
              Những món đồ nền tảng tông trắng, đen và xám – được cắt may kỹ lưỡng để bạn mặc mỗi
              ngày, năm này qua năm khác.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="cta">
                <Link to="/products" search={{ sort: "moi-nhat" }}>
                  Mua bộ sưu tập
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="cta" variant="outline">
                <Link to="/products" search={{ category: "ao" }}>
                  Khám phá áo
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-label="Danh mục">
        <SectionHeading eyebrow="Mua theo" title="Danh mục" />
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {categories.map((category) => (
            <li key={category.id}>
              <Link
                to="/products"
                search={{ category: category.id }}
                className="group relative block aspect-[3/4] overflow-hidden bg-muted"
              >
                <SafeImg
                  src={category.image}
                  alt={`Danh mục ${category.name}`}
                  width={1104}
                  height={1472}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-surface-dark/75 via-surface-dark/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-surface-dark-foreground sm:p-6">
                  <h3 className="text-2xl font-extrabold uppercase sm:text-3xl">{category.name}</h3>
                  <p className="mt-1 text-xs text-surface-dark-foreground/80 sm:text-sm">
                    {category.tagline}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em]">
                    Xem ngay
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8" aria-label="Bán chạy">
        <SectionHeading
          eyebrow="Được chọn nhiều nhất"
          title="Sản phẩm bán chạy"
          action={
            <Link to="/products" className={viewAllLink}>
              Xem tất cả
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          }
        />
        <ProductGrid products={bestSellers.slice(0, 4)} />
      </section>

      <section className="bg-surface-dark text-surface-dark-foreground">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-surface-dark-muted">
            Triết lý MENSTYLE
          </p>
          <p className="mt-6 font-heading text-3xl font-bold leading-tight sm:text-4xl">
            Mua ít hơn, chọn kỹ hơn. Mỗi món đồ đều phối được với mọi món còn lại trong tủ.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-label="Hàng mới">
        <SectionHeading
          eyebrow="Vừa lên kệ"
          title="Sản phẩm mới"
          action={
            <Link to="/products" search={{ sort: "moi-nhat" }} className={viewAllLink}>
              Xem tất cả
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          }
        />
        <ProductGrid products={newArrivals.slice(0, 4)} />
      </section>
    </>
  );
}

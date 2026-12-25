import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { categories } from "@/data/products";

const footerLink =
  "text-sm text-surface-dark-muted transition-colors hover:text-surface-dark-foreground";

export function SiteFooter() {
  return (
    <footer className="bg-surface-dark text-surface-dark-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-heading text-xl font-extrabold tracking-[0.22em]">MENSTYLE</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-surface-dark-muted">
            Thời trang nam tối giản: ít món hơn, chất lượng hơn, mặc được lâu hơn.
          </p>
        </div>

        <nav aria-label="Danh mục">
          <p className="text-xs font-semibold uppercase tracking-[0.2em]">Mua sắm</p>
          <ul className="mt-5 space-y-3">
            <li>
              <Link to="/products" className={footerLink}>
                Tất cả sản phẩm
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.id}>
                <Link to="/products" search={{ category: category.id }} className={footerLink}>
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Hỗ trợ">
          <p className="text-xs font-semibold uppercase tracking-[0.2em]">Tài khoản</p>
          <ul className="mt-5 space-y-3">
            <li>
              <Link to="/account" className={footerLink}>
                Đơn hàng của tôi
              </Link>
            </li>
            <li>
              <Link to="/cart" className={footerLink}>
                Giỏ hàng
              </Link>
            </li>
            <li>
              <Link to="/checkout" className={footerLink}>
                Thanh toán
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em]">Liên hệ</p>
          <ul className="mt-5 space-y-3 text-sm text-surface-dark-muted">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              <span>123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0" />
              <a href="tel:19000000" className="hover:text-surface-dark-foreground">
                1900 0000
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0" />
              <a href="mailto:hello@menstyle.vn" className="hover:text-surface-dark-foreground">
                hello@menstyle.vn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-surface-dark-foreground/15">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs text-surface-dark-muted sm:px-6 lg:px-8">
          © 2026 MENSTYLE. Website demo – không xử lý thanh toán thật.
        </p>
      </div>
    </footer>
  );
}

import { products } from "@/data/products";
import { addItem, type CartItem } from "@/lib/cart";

/** Đối chiếu giỏ với danh mục: bỏ hàng không còn bán, lấy lại tên, ảnh và giá hiện tại. */
export function reconcileCart(items: CartItem[]): CartItem[] {
  return items.reduce<CartItem[]>((result, line) => {
    const product = products.find((item) => item.id === line.productId);
    const sold =
      product?.sizes.includes(line.size) && product.colors.some((c) => c.name === line.color);
    if (!product || !sold) return result;
    const { id: productId, slug, name, image, price } = product;
    const { size, color, quantity } = line;
    return addItem(result, { productId, slug, name, image, price, size, color }, quantity);
  }, []);
}

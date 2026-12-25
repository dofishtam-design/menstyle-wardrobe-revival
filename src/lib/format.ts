const priceFormatter = new Intl.NumberFormat("vi-VN");

/** 590000 -> "590.000₫" */
export function formatPrice(value: number): string {
  return `${priceFormatter.format(value)}₫`;
}

/** Bỏ dấu tiếng Việt và viết thường, để tìm kiếm không phân biệt dấu. */
export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

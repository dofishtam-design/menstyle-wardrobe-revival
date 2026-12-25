import { useEffect, useRef, useState, type ComponentProps } from "react";

/** Ảnh có ảnh giữ chỗ khi tải lỗi, chỉ đổi sau khi chính nó đã hydrate. */
export function SafeImg({ src, alt, ...props }: ComponentProps<"img">) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState<string>();

  // Lỗi xảy ra trước khi hydrate thì onError không được gọi.
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth === 0) setFailed(src);
  }, [src]);

  return (
    <img
      {...props}
      ref={ref}
      alt={alt}
      src={failed === src ? "/placeholder.svg" : src}
      onError={() => setFailed(src)}
    />
  );
}

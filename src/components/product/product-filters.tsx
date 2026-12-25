import { allSizes, categories } from "@/data/products";
import { PRICE_RANGES, type ProductSearch, type ProductSearchPatch } from "@/lib/catalog";
import { cn } from "@/lib/utils";

interface ProductFiltersProps {
  search: ProductSearch;
  onChange: (patch: ProductSearchPatch) => void;
}

const groupTitle = "text-xs font-semibold uppercase tracking-[0.2em]";

function optionClass(active: boolean) {
  return cn(
    "block w-full py-1.5 text-left text-sm transition-colors hover:text-foreground",
    active ? "font-semibold text-foreground underline underline-offset-4" : "text-muted-foreground",
  );
}

export function ProductFilters({ search, onChange }: ProductFiltersProps) {
  return (
    <div className="space-y-9">
      <fieldset>
        <legend className={groupTitle}>Danh mục</legend>
        <div className="mt-4">
          <button
            type="button"
            aria-pressed={!search.category}
            className={optionClass(!search.category)}
            onClick={() => onChange({ category: undefined })}
          >
            Tất cả
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={search.category === category.id}
              className={optionClass(search.category === category.id)}
              onClick={() => onChange({ category: category.id })}
            >
              {category.name}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={groupTitle}>Giá</legend>
        <div className="mt-4">
          <button
            type="button"
            aria-pressed={!search.price}
            className={optionClass(!search.price)}
            onClick={() => onChange({ price: undefined })}
          >
            Mọi mức giá
          </button>
          {PRICE_RANGES.map((range) => (
            <button
              key={range.id}
              type="button"
              aria-pressed={search.price === range.id}
              className={optionClass(search.price === range.id)}
              onClick={() => onChange({ price: range.id })}
            >
              {range.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={groupTitle}>Kích thước</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {allSizes.map((size) => {
            const active = search.size === size;
            return (
              <button
                key={size}
                type="button"
                aria-pressed={active}
                aria-label={`Kích thước ${size}`}
                className={cn(
                  "h-10 min-w-10 border px-3 text-xs font-medium transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "hover:border-foreground",
                )}
                onClick={() => onChange({ size: active ? undefined : size })}
              >
                {size}
              </button>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}

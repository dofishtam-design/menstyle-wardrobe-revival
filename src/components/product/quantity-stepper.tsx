import { Minus, Plus } from "lucide-react";

import { MAX_QUANTITY } from "@/lib/cart";

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  label?: string;
}

const stepButton =
  "inline-flex h-10 w-10 items-center justify-center transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-40";

export function QuantityStepper({ value, onChange, label = "Số lượng" }: QuantityStepperProps) {
  return (
    <div className="inline-flex items-center border" role="group" aria-label={label}>
      <button
        type="button"
        className={stepButton}
        aria-label="Giảm số lượng"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <Minus className="size-4" />
      </button>
      <span className="w-10 text-center text-sm font-medium tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={stepButton}
        aria-label="Tăng số lượng"
        disabled={value >= MAX_QUANTITY}
        onClick={() => onChange(value + 1)}
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}

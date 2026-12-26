import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
  label?: string;
}

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  size = 'sm',
  label = 'Quantity',
}: QuantitySelectorProps) {
  const heightClass = size === 'sm' ? 'h-9' : 'h-11';
  const btnClass = size === 'sm' ? 'w-8 h-9' : 'w-10 h-11';
  const textClass = size === 'sm' ? 'w-8 text-xs' : 'w-10 text-sm';

  const handleDecrement = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  const handleIncrement = () => {
    if (value < max) {
      onChange(value + 1);
    }
  };

  return (
    <div
      className={`inline-flex items-center rounded-md border border-hairline bg-ivory/60 ${heightClass}`}
      aria-label={label}
    >
      <button
        type="button"
        onClick={handleDecrement}
        disabled={value <= min}
        aria-label={`Decrease ${label.toLowerCase()}`}
        className={`inline-flex items-center justify-center rounded-l-md text-espresso transition-colors hover:bg-beige disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${btnClass}`}
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <span
        className={`inline-flex select-none items-center justify-center font-medium text-espresso tabular-nums ${textClass}`}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={handleIncrement}
        disabled={value >= max}
        aria-label={`Increase ${label.toLowerCase()}`}
        className={`inline-flex items-center justify-center rounded-r-md text-espresso transition-colors hover:bg-beige disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${btnClass}`}
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

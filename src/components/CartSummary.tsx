import type { ReactNode } from 'react';
import type { OrderPricing } from '../types/store';
import { formatPaisa, TAX_RATE_LABEL } from '../utils/priceCalculations';

interface CartSummaryProps {
  pricing: OrderPricing;
  title?: string;
  children?: ReactNode;
  note?: string;
}

export function CartSummary({
  pricing,
  title = 'Order Summary',
  children,
  note = 'Tax of 17% is calculated on the product subtotal. Delivery is Rs. 150 once per order across Pakistan.',
}: CartSummaryProps) {
  return (
    <aside className="rounded-lg border border-hairline bg-surface p-6">
      <h2 className="font-serif text-2xl font-semibold text-espresso">{title}</h2>

      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex items-center justify-between text-taupe">
          <dt>
            Subtotal ({pricing.itemCount} {pricing.itemCount === 1 ? 'item' : 'items'})
          </dt>
          <dd className="font-medium text-espresso tabular-nums">
            {formatPaisa(pricing.subtotalPaisa)}
          </dd>
        </div>

        <div className="flex items-center justify-between text-taupe">
          <dt>Tax ({TAX_RATE_LABEL})</dt>
          <dd className="font-medium text-espresso tabular-nums">
            {formatPaisa(pricing.taxPaisa)}
          </dd>
        </div>

        <div className="flex items-center justify-between text-taupe">
          <dt>Delivery Charges</dt>
          <dd className="font-medium text-espresso tabular-nums">
            {formatPaisa(pricing.deliveryPaisa)}
          </dd>
        </div>

        <div className="flex items-center justify-between border-t border-hairline pt-4 text-base font-semibold text-espresso">
          <dt>Final Amount</dt>
          <dd className="text-lg tabular-nums">{formatPaisa(pricing.finalTotalPaisa)}</dd>
        </div>
      </dl>

      {note && <p className="mt-4 text-xs leading-relaxed text-taupe">{note}</p>}

      {children && <div className="mt-6">{children}</div>}
    </aside>
  );
}

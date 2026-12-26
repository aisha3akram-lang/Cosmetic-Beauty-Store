import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import type { OrderConfirmationRecord } from '../types/store';
import { loadLastOrder } from '../utils/cartUtils';
import { formatPaisa, TAX_RATE_LABEL } from '../utils/priceCalculations';

export function OrderConfirmationPage() {
  const location = useLocation();
  const stateOrder = (location.state as { order?: OrderConfirmationRecord } | null)?.order;
  const order = stateOrder ?? loadLastOrder();

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl font-semibold text-espresso">No recent order found</h1>
        <p className="mt-3 text-sm text-taupe">
          Complete the demonstration checkout to view an order confirmation summary.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex h-12 items-center justify-center rounded-md bg-champagne px-7 text-sm font-medium text-white transition-colors hover:bg-champagne-dark"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="rounded-lg border border-hairline bg-surface p-6 sm:p-10">
        <div className="text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-champagne-dark" aria-hidden="true" />
          <h1 className="mt-5 font-serif text-[clamp(2rem,3.6vw,2.75rem)] leading-tight font-semibold text-espresso">
            Thank You for Shopping with Cosmetic Beauty Store!
          </h1>
          <p className="mt-3 text-sm text-taupe">
            Your demonstration order summary has been prepared below. No real payment has been
            charged and no order has been transmitted to a backend server.
          </p>
        </div>

        <dl className="mt-8 grid grid-cols-1 gap-4 rounded-lg border border-hairline bg-ivory/60 p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-taupe">Order Confirmation Number</dt>
            <dd className="mt-0.5 font-semibold text-espresso tabular-nums">
              {order.orderNumber}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-taupe">Customer Name</dt>
            <dd className="mt-0.5 font-semibold text-espresso">{order.customer.fullName}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-taupe">Delivery Details</dt>
            <dd className="mt-0.5 text-espresso">
              {order.customer.address}, {order.customer.city}, {order.customer.province}
              {order.customer.postalCode ? ` (${order.customer.postalCode})` : ''}
            </dd>
          </div>
        </dl>

        {/* Itemized Products */}
        <div className="mt-8">
          <h2 className="font-serif text-2xl font-semibold text-espresso">Ordered Products</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[440px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline text-xs text-taupe">
                  <th className="py-3 font-medium">Product</th>
                  <th className="py-3 text-right font-medium">Unit Price</th>
                  <th className="py-3 text-right font-medium">Qty</th>
                  <th className="py-3 text-right font-medium">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {order.items.map((item) => (
                  <tr key={item.product.id}>
                    <td className="py-3.5 pr-4 font-medium text-espresso">{item.product.name}</td>
                    <td className="py-3.5 text-right text-taupe tabular-nums">
                      {formatPaisa(item.unitPricePaisa)}
                    </td>
                    <td className="py-3.5 text-right text-taupe tabular-nums">{item.quantity}</td>
                    <td className="py-3.5 text-right font-medium text-espresso tabular-nums">
                      {formatPaisa(item.lineTotalPaisa)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Totals */}
        <dl className="mt-6 space-y-2.5 border-t border-hairline pt-6 text-sm">
          <div className="flex justify-between text-taupe">
            <dt>Subtotal</dt>
            <dd className="font-medium text-espresso tabular-nums">
              {formatPaisa(order.pricing.subtotalPaisa)}
            </dd>
          </div>
          <div className="flex justify-between text-taupe">
            <dt>Tax ({TAX_RATE_LABEL})</dt>
            <dd className="font-medium text-espresso tabular-nums">
              {formatPaisa(order.pricing.taxPaisa)}
            </dd>
          </div>
          <div className="flex justify-between text-taupe">
            <dt>Delivery Charges</dt>
            <dd className="font-medium text-espresso tabular-nums">
              {formatPaisa(order.pricing.deliveryPaisa)}
            </dd>
          </div>
          <div className="flex justify-between border-t border-hairline pt-3 text-base font-semibold text-espresso">
            <dt>Final Amount</dt>
            <dd className="text-lg tabular-nums">
              {formatPaisa(order.pricing.finalTotalPaisa)}
            </dd>
          </div>
        </dl>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/shop"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-champagne px-8 text-sm font-medium text-white transition-colors hover:bg-champagne-dark sm:w-auto"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/"
            className="inline-flex h-12 w-full items-center justify-center rounded-md border border-hairline bg-ivory/60 px-8 text-sm font-medium text-espresso transition-colors hover:bg-beige sm:w-auto"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

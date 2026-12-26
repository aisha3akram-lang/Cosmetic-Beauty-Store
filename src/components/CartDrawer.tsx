import { Link } from 'react-router-dom';
import { Check, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPaisa, TAX_RATE_LABEL } from '../utils/priceCalculations';
import { ProductMediaFrame } from './ProductMediaFrame';
import { QuantitySelector } from './QuantitySelector';

export function CartDrawer() {
  const {
    items,
    pricing,
    isDrawerOpen,
    toast,
    closeDrawer,
    dismissToast,
    openDrawer,
    updateQuantity,
    removeFromCart,
  } = useCart();

  return (
    <>
      {/* Subtle add-to-cart confirmation toast */}
      {toast && !isDrawerOpen && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-rise fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-lg border border-hairline bg-surface px-4 py-3 shadow-[0_12px_32px_rgba(74,60,50,0.14)]"
        >
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-champagne/20 text-espresso">
            <Check className="h-4 w-4 text-champagne-dark" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-espresso">{toast.productName}</p>
            <p className="text-xs text-taupe">
              Added {toast.quantity} to your shopping cart
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              dismissToast();
              openDrawer();
            }}
            className="shrink-0 text-xs font-semibold text-champagne-dark underline-offset-4 hover:underline"
          >
            View Bag
          </button>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="shrink-0 text-taupe hover:text-espresso"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Slide-over Shopping Bag Drawer */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          <div
            className="animate-fade-in fixed inset-0 bg-espresso/40 backdrop-blur-[2px]"
            onClick={closeDrawer}
          />

          <div className="animate-drawer-in relative z-10 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl">
            <div className="flex items-center justify-between border-b border-hairline bg-surface px-6 py-4">
              <div className="flex items-baseline gap-2">
                <h2 className="font-serif text-2xl font-semibold text-espresso">Shopping Bag</h2>
                <span className="text-xs text-taupe tabular-nums">
                  {pricing.itemCount} {pricing.itemCount === 1 ? 'item' : 'items'}
                </span>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close shopping bag"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-espresso transition-colors hover:bg-beige"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <ShoppingBag className="h-10 w-10 text-champagne" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-2xl font-medium text-espresso">
                  Your bag is empty
                </h3>
                <p className="mt-2 max-w-xs text-sm text-taupe">
                  Explore our collection of makeup, skincare, haircare, and beauty tools.
                </p>
                <Link
                  to="/shop"
                  onClick={closeDrawer}
                  className="mt-6 inline-flex h-11 items-center justify-center rounded-md bg-champagne px-6 text-sm font-medium text-white transition-colors hover:bg-champagne-dark"
                >
                  Shop Collection
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-hairline overflow-y-auto px-6 py-4">
                  {items.map((item) => (
                    <li key={item.product.id} className="flex gap-4 py-4">
                      <Link
                        to={`/product/${item.product.slug}`}
                        onClick={closeDrawer}
                        className="h-20 w-24 shrink-0 overflow-hidden rounded-md border border-hairline bg-beige"
                      >
                        <ProductMediaFrame
                          media={item.product.media}
                          alt={item.product.name}
                          aspectClassName="aspect-[4/3] h-full w-full"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${item.product.slug}`}
                            onClick={closeDrawer}
                            className="font-serif text-base leading-snug font-semibold text-espresso hover:text-taupe"
                          >
                            {item.product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.product.id)}
                            aria-label={`Remove ${item.product.name}`}
                            className="p-1 text-taupe transition-colors hover:text-espresso"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="text-xs text-taupe tabular-nums">
                          {formatPaisa(item.unitPricePaisa)} each
                        </p>

                        <div className="mt-2 flex items-center justify-between gap-3">
                          <QuantitySelector
                            value={item.quantity}
                            onChange={(qty) => updateQuantity(item.product.id, qty)}
                            size="sm"
                            label={`Quantity for ${item.product.name}`}
                          />
                          <span className="text-sm font-semibold text-espresso tabular-nums">
                            {formatPaisa(item.lineTotalPaisa)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-hairline bg-surface px-6 py-5">
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between text-taupe">
                      <dt>Subtotal</dt>
                      <dd className="tabular-nums text-espresso">
                        {formatPaisa(pricing.subtotalPaisa)}
                      </dd>
                    </div>
                    <div className="flex justify-between text-taupe">
                      <dt>Tax ({TAX_RATE_LABEL})</dt>
                      <dd className="tabular-nums text-espresso">
                        {formatPaisa(pricing.taxPaisa)}
                      </dd>
                    </div>
                    <div className="flex justify-between text-taupe">
                      <dt>Delivery Charges</dt>
                      <dd className="tabular-nums text-espresso">
                        {formatPaisa(pricing.deliveryPaisa)}
                      </dd>
                    </div>
                    <div className="flex justify-between border-t border-hairline pt-2.5 text-base font-semibold text-espresso">
                      <dt>Final Amount</dt>
                      <dd className="tabular-nums">{formatPaisa(pricing.finalTotalPaisa)}</dd>
                    </div>
                  </dl>

                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <Link
                      to="/cart"
                      onClick={closeDrawer}
                      className="inline-flex h-11 items-center justify-center rounded-md border border-espresso/25 bg-surface px-4 text-sm font-medium text-espresso whitespace-nowrap transition-colors hover:bg-beige/60"
                    >
                      View Full Cart
                    </Link>
                    <Link
                      to="/checkout"
                      onClick={closeDrawer}
                      className="inline-flex h-11 items-center justify-center rounded-md bg-champagne px-4 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-champagne-dark"
                    >
                      Checkout
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

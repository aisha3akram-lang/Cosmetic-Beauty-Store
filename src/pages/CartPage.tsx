import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { CartSummary } from '../components/CartSummary';
import { ProductMediaFrame } from '../components/ProductMediaFrame';
import { QuantitySelector } from '../components/QuantitySelector';
import { useCart } from '../context/CartContext';
import { formatPaisa } from '../utils/priceCalculations';

export function CartPage() {
  const { items, pricing, updateQuantity, removeFromCart, clearCart } = useCart();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end">
        <div>
          <nav aria-label="Breadcrumb" className="text-xs text-taupe">
            <Link to="/" className="hover:text-espresso">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-espresso">Shopping Cart</span>
          </nav>
          <h1 className="mt-3 font-serif text-[clamp(2.1rem,3.6vw,3rem)] font-semibold text-espresso">
            Your Shopping Cart
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="self-start text-xs font-medium text-taupe underline-offset-4 transition-colors hover:text-espresso hover:underline sm:self-auto"
          >
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-lg border border-hairline bg-surface px-6 py-20 text-center">
          <ShoppingBag className="mx-auto h-11 w-11 text-champagne" aria-hidden="true" />
          <h2 className="mt-4 font-serif text-3xl font-medium text-espresso">
            Your cart is currently empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-taupe">
            Add products from our collection to calculate your subtotal, 17% tax, and flat Rs. 150
            delivery charge.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-champagne px-7 text-sm font-medium text-white transition-colors hover:bg-champagne-dark"
          >
            <span>Explore Products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Section: Cart Items */}
          <div className="overflow-hidden rounded-lg border border-hairline bg-surface lg:col-span-8">
            <ul className="divide-y divide-hairline">
              {items.map((item) => (
                <li
                  key={item.product.id}
                  className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6"
                >
                  <Link
                    to={`/product/${item.product.slug}`}
                    className="h-28 w-full shrink-0 overflow-hidden rounded-md border border-hairline bg-beige sm:h-24 sm:w-32"
                  >
                    <ProductMediaFrame
                      media={item.product.media}
                      alt={item.product.name}
                      aspectClassName="aspect-[4/3] h-full w-full"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <Link
                        to={`/category/${item.product.category}`}
                        className="text-xs text-taupe hover:text-espresso"
                      >
                        {item.product.categoryName}
                      </Link>
                      <Link
                        to={`/product/${item.product.slug}`}
                        className="mt-0.5 block font-serif text-xl font-semibold text-espresso hover:text-taupe"
                      >
                        {item.product.name}
                      </Link>
                      <p className="mt-1 text-sm text-taupe tabular-nums">
                        Unit Price: {formatPaisa(item.unitPricePaisa)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-3">
                      <div className="flex items-center gap-3">
                        <QuantitySelector
                          value={item.quantity}
                          onChange={(qty) => updateQuantity(item.product.id, qty)}
                          size="sm"
                          label={`Quantity for ${item.product.name}`}
                        />
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id)}
                          aria-label={`Remove ${item.product.name} from cart`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline text-taupe transition-colors hover:bg-beige hover:text-espresso"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-[11px] text-taupe">Item Total</span>
                        <p className="text-base font-semibold text-espresso tabular-nums">
                          {formatPaisa(item.lineTotalPaisa)}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Section: Order Summary */}
          <div className="lg:sticky lg:top-32 lg:col-span-4">
            <CartSummary pricing={pricing}>
              <div className="space-y-3">
                <Link
                  to="/checkout"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-champagne px-6 text-sm font-medium text-white transition-colors hover:bg-champagne-dark focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/shop"
                  className="inline-flex h-11 w-full items-center justify-center rounded-md border border-hairline bg-ivory/60 px-6 text-sm font-medium text-espresso transition-colors hover:bg-beige"
                >
                  Continue Shopping
                </Link>
              </div>
            </CartSummary>
          </div>
        </div>
      )}
    </div>
  );
}

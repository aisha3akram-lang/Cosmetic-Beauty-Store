import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ShoppingBag } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ProductMediaFrame } from '../components/ProductMediaFrame';
import { QuantitySelector } from '../components/QuantitySelector';
import { useCart } from '../context/CartContext';
import { getProductBySlug, getProductsByCategory } from '../data/products';
import { DELIVERY_CHARGE_PKR, formatPKR, TAX_RATE_LABEL } from '../utils/priceCalculations';

export function ProductDetailsPage() {
  const { productSlug } = useParams<{ productSlug: string }>();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const product = productSlug ? getProductBySlug(productSlug) : undefined;

  useEffect(() => {
    setQuantity(1);
    setJustAdded(false);
  }, [productSlug]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl font-semibold text-espresso">Product not found</h1>
        <p className="mt-3 text-sm text-taupe">
          The product you are looking for is not available in our catalog.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-flex h-11 items-center justify-center rounded-md bg-champagne px-6 text-sm font-medium text-white transition-colors hover:bg-champagne-dark"
        >
          Browse All Products
        </Link>
      </div>
    );
  }

  const relatedProducts = getProductsByCategory(product.category)
    .filter((item) => item.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <nav aria-label="Breadcrumb" className="text-xs text-taupe">
        <Link to="/" className="hover:text-espresso">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <Link to={`/category/${product.category}`} className="hover:text-espresso">
          {product.categoryName}
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span className="text-espresso">{product.name}</span>
      </nav>

      <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Sticky Gallery */}
        <div className="lg:sticky lg:top-32 lg:col-span-7">
          <div className="overflow-hidden rounded-lg border border-hairline bg-surface">
            <ProductMediaFrame
              media={product.media}
              alt={product.name}
              aspectClassName="aspect-[4/3]"
            />
          </div>
        </div>

        {/* Right Purchase Module */}
        <div className="rounded-lg border border-hairline bg-surface p-6 sm:p-8 lg:col-span-5">
          <div className="flex items-center gap-2 text-xs text-taupe">
            <Link
              to={`/category/${product.category}`}
              className="transition-colors hover:text-espresso"
            >
              {product.categoryName}
            </Link>
            <span aria-hidden="true">·</span>
            <span>{product.inStock ? 'In Stock' : 'Out of Stock'}</span>
          </div>

          <h1 className="mt-3 font-serif text-[clamp(2rem,3vw,2.65rem)] leading-tight font-semibold text-espresso">
            {product.name}
          </h1>

          <p className="mt-4 text-2xl font-semibold text-espresso tabular-nums">
            {formatPKR(product.pricePKR)}
          </p>

          <p className="mt-5 text-sm leading-relaxed text-taupe">{product.description}</p>

          <div className="mt-7 border-t border-hairline pt-6">
            <label className="block text-xs font-medium text-taupe">Select Quantity</label>
            <div className="mt-2.5 flex flex-wrap items-center gap-3">
              <QuantitySelector
                value={quantity}
                onChange={setQuantity}
                size="md"
                label={`Quantity for ${product.name}`}
              />
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md px-6 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  justAdded
                    ? 'bg-espresso text-ivory'
                    : 'bg-champagne text-white hover:bg-champagne-dark'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-taupe">
              <span className="tabular-nums">
                Item Total: {formatPKR(product.pricePKR * quantity)}
              </span>
              <Link
                to="/cart"
                className="font-medium text-espresso underline-offset-4 hover:underline"
              >
                Go to Shopping Cart
              </Link>
            </div>
          </div>

          <dl className="mt-7 space-y-2.5 border-t border-hairline pt-6 text-xs text-taupe">
            <div className="flex justify-between">
              <dt>Currency</dt>
              <dd className="text-espresso">Pakistani Rupees (PKR)</dd>
            </div>
            <div className="flex justify-between">
              <dt>Tax Rate</dt>
              <dd className="text-espresso tabular-nums">{TAX_RATE_LABEL} on subtotal</dd>
            </div>
            <div className="flex justify-between">
              <dt>Delivery Charges</dt>
              <dd className="text-espresso tabular-nums">
                {formatPKR(DELIVERY_CHARGE_PKR)} per order
              </dd>
            </div>
          </dl>

          <Link
            to={`/category/${product.category}`}
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-taupe transition-colors hover:text-espresso"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to {product.categoryName}</span>
          </Link>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-hairline pt-14 lg:mt-20">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-serif text-3xl font-semibold text-espresso">
              More in {product.categoryName}
            </h2>
            <Link
              to={`/category/${product.category}`}
              className="text-xs font-medium text-taupe underline-offset-4 hover:text-espresso hover:underline"
            >
              View Category
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

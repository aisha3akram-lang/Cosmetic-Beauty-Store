import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { Product } from '../types/store';
import { formatPKR } from '../utils/priceCalculations';
import { ProductMediaFrame } from './ProductMediaFrame';
import { QuantitySelector } from './QuantitySelector';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-hairline bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(74,60,50,0.08)]">
      <Link
        to={`/product/${product.slug}`}
        className="block overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
        aria-label={`View details for ${product.name}`}
      >
        <ProductMediaFrame
          media={product.media}
          alt={product.name}
          aspectClassName="aspect-[4/3]"
          hoverZoom
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-taupe">
          <Link
            to={`/category/${product.category}`}
            className="truncate transition-colors hover:text-espresso"
          >
            {product.categoryName}
          </Link>
          <span aria-hidden="true">·</span>
          <span className="shrink-0">{product.inStock ? 'In Stock' : 'Out of Stock'}</span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="mt-2 block text-espresso transition-colors hover:text-taupe"
        >
          <h3 className="font-serif text-[1.3rem] leading-snug font-semibold text-espresso">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 text-[15px] font-semibold text-espresso tabular-nums">
          {formatPKR(product.pricePKR)}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex items-center gap-2.5">
            <QuantitySelector
              value={quantity}
              onChange={setQuantity}
              size="sm"
              label={`Quantity for ${product.name}`}
            />
            <button
              type="button"
              onClick={handleAdd}
              disabled={!product.inStock}
              className={`inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md px-3 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                justAdded
                  ? 'bg-espresso text-ivory'
                  : 'bg-champagne text-white hover:bg-champagne-dark'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>

          <Link
            to={`/product/${product.slug}`}
            className="mt-3 block text-center text-xs font-medium text-taupe underline-offset-4 transition-colors hover:text-espresso hover:underline"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

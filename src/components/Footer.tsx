import { Link } from 'react-router-dom';
import { Facebook, Globe, Instagram } from 'lucide-react';
import { CATEGORIES } from '../data/products';

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-beige text-espresso">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:pr-6">
            <Link to="/" className="font-serif text-2xl font-semibold text-espresso">
              Cosmetic Beauty Store
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-taupe">
              Your daily dose of authentic beauty, delivered across Pakistan.
            </p>
            <div className="mt-5 flex items-center gap-3" aria-label="Social media placeholders">
              <span
                title="Instagram link coming soon"
                aria-label="Instagram placeholder"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-champagne/40 bg-ivory/70 text-taupe"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </span>
              <span
                title="Facebook link coming soon"
                aria-label="Facebook placeholder"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-champagne/40 bg-ivory/70 text-taupe"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </span>
              <span
                title="Website link placeholder"
                aria-label="Website placeholder"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-champagne/40 bg-ivory/70 text-taupe"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-2 text-[11px] text-taupe">
              Social profile links will be added when official channels go live.
            </p>
          </div>

          {/* Navigation column */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-espresso">Store</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-taupe">
              <li>
                <Link to="/" className="transition-colors hover:text-espresso">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="transition-colors hover:text-espresso">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition-colors hover:text-espresso">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="transition-colors hover:text-espresso">
                  Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories column */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-espresso">Categories</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-taupe">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/category/${category.slug}`}
                    className="transition-colors hover:text-espresso"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies column */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-espresso">Customer Policies</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-taupe">
              <li>
                <Link to="/delivery-information" className="transition-colors hover:text-espresso">
                  Delivery Information
                </Link>
              </li>
              <li>
                <Link to="/return-policy" className="transition-colors hover:text-espresso">
                  Return Policy
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="transition-colors hover:text-espresso">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="transition-colors hover:text-espresso">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-champagne/30 pt-6 text-xs text-taupe sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Cosmetic Beauty Store. All rights reserved.</p>
          <p>Prices shown in Pakistani Rupees (PKR)</p>
        </div>
      </div>
    </footer>
  );
}

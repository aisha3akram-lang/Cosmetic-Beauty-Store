import { useEffect, useState, type FormEvent } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CATEGORIES } from '../data/products';

const POLICY_LINKS = [
  { to: '/delivery-information', label: 'Delivery Information' },
  { to: '/return-policy', label: 'Return Policy' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms-and-conditions', label: 'Terms & Conditions' },
];

export function Navbar() {
  const { pricing, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  const handleSearchSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = searchValue.trim();
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/shop');
    }
    setSearchOpen(false);
  };

  return (
    <>
      <div className="bg-espresso px-4 py-2 text-center text-xs tracking-[0.02em] text-ivory">
        Your daily dose of authentic beauty, delivered across Pakistan.
      </div>

      <header className="sticky top-0 z-40 border-b border-hairline bg-ivory/95 backdrop-blur-md">
        {/* Main single-line bar */}
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-espresso transition-colors hover:bg-beige xl:hidden focus-visible:outline-2"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <Link
              to="/"
              className="font-serif text-xl font-semibold tracking-tight text-espresso whitespace-nowrap shrink-0 sm:text-2xl"
            >
              Cosmetic Beauty Store
            </Link>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 text-sm font-medium text-taupe xl:flex"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 underline-offset-8 transition-colors hover:text-espresso ${
                  isActive ? 'text-espresso underline decoration-champagne' : ''
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/shop"
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 underline-offset-8 transition-colors hover:text-espresso ${
                  isActive ? 'text-espresso underline decoration-champagne' : ''
                }`
              }
            >
              Shop All
            </NavLink>
            <NavLink
              to="/delivery-information"
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 underline-offset-8 transition-colors hover:text-espresso ${
                  isActive ? 'text-espresso underline decoration-champagne' : ''
                }`
              }
            >
              Delivery Info
            </NavLink>
            <NavLink
              to="/return-policy"
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 underline-offset-8 transition-colors hover:text-espresso ${
                  isActive ? 'text-espresso underline decoration-champagne' : ''
                }`
              }
            >
              Return Policy
            </NavLink>
          </nav>

          <div className="flex items-center gap-2 shrink-0 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-expanded={searchOpen}
              aria-label="Toggle product search"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-espresso transition-colors hover:bg-beige focus-visible:outline-2"
            >
              {searchOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Search className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping bag with ${pricing.itemCount} items`}
              className="inline-flex h-10 items-center gap-2 rounded-md border border-hairline bg-surface px-3 text-sm font-medium text-espresso whitespace-nowrap transition-colors hover:border-champagne hover:bg-beige/40 focus-visible:outline-2"
            >
              <ShoppingBag className="h-4 w-4 shrink-0 text-champagne-dark" aria-hidden="true" />
              <span className="tabular-nums">{pricing.itemCount}</span>
            </button>
          </div>
        </div>

        {/* Desktop category navigation bar */}
        <nav
          aria-label="Product categories"
          className="hidden border-t border-hairline/70 bg-ivory xl:block"
        >
          <div className="mx-auto flex h-11 max-w-7xl items-center justify-center gap-7 px-8 text-[13px] font-medium text-taupe">
            {CATEGORIES.map((category) => (
              <NavLink
                key={category.slug}
                to={`/category/${category.slug}`}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 underline-offset-[10px] transition-colors hover:text-espresso ${
                    isActive ? 'text-espresso underline decoration-champagne' : ''
                  }`
                }
              >
                {category.name}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Expandable Search Panel */}
        {searchOpen && (
          <div className="animate-fade-in border-t border-hairline bg-surface px-4 py-4 sm:px-6 lg:px-8">
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-2xl items-center gap-3"
              role="search"
            >
              <label htmlFor="header-search-input" className="sr-only">
                Search products by name
              </label>
              <input
                id="header-search-input"
                type="search"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Search foundation, serum, lipstick, brushes..."
                autoFocus
                className="h-11 flex-1 rounded-md border border-hairline bg-ivory/50 px-4 text-sm text-espresso placeholder:text-taupe/70 focus:border-champagne focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center rounded-md bg-champagne px-5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-champagne-dark focus-visible:outline-2"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Responsive Drawer */}
        {mobileOpen && (
          <div className="animate-fade-in max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-hairline bg-ivory px-4 pb-6 pt-4 xl:hidden">
            <div className="space-y-1">
              <Link
                to="/"
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-espresso transition-colors hover:bg-beige"
              >
                Home
              </Link>
              <Link
                to="/shop"
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-espresso transition-colors hover:bg-beige"
              >
                Shop All Products
              </Link>
              <Link
                to="/cart"
                className="flex min-h-[44px] items-center justify-between rounded-md px-3 text-sm font-medium text-espresso transition-colors hover:bg-beige"
              >
                <span>Shopping Cart</span>
                <span className="text-xs text-taupe tabular-nums">{pricing.itemCount} items</span>
              </Link>
            </div>

            <div className="mt-5 border-t border-hairline pt-4">
              <p className="px-3 text-xs font-medium text-taupe">Categories</p>
              <div className="mt-2 space-y-1">
                {CATEGORIES.map((category) => (
                  <Link
                    key={category.slug}
                    to={`/category/${category.slug}`}
                    className="flex min-h-[44px] items-center rounded-md px-3 text-sm text-espresso transition-colors hover:bg-beige"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-hairline pt-4">
              <p className="px-3 text-xs font-medium text-taupe">Customer Policies</p>
              <div className="mt-2 space-y-1">
                {POLICY_LINKS.map((policy) => (
                  <Link
                    key={policy.to}
                    to={policy.to}
                    className="flex min-h-[44px] items-center rounded-md px-3 text-sm text-taupe transition-colors hover:bg-beige hover:text-espresso"
                  >
                    {policy.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { CATEGORIES, getCategoryBySlug, PRODUCTS } from '../data/products';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export function ShopPage() {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialQuery = searchParams.get('q') ?? '';
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const activeCategory = categorySlug ? getCategoryBySlug(categorySlug) : undefined;
  const searchQuery = initialQuery;

  const filteredProducts = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();

    const matches = PRODUCTS.filter((product) => {
      const categoryMatch = categorySlug ? product.category === categorySlug : true;
      const queryMatch = normalized
        ? product.name.toLowerCase().includes(normalized) ||
          product.categoryName.toLowerCase().includes(normalized)
        : true;
      return categoryMatch && queryMatch;
    });

    if (sortBy === 'price-asc') {
      return [...matches].sort((a, b) => a.pricePKR - b.pricePKR);
    }
    if (sortBy === 'price-desc') {
      return [...matches].sort((a, b) => b.pricePKR - a.pricePKR);
    }
    return matches;
  }, [categorySlug, searchQuery, sortBy]);

  const handleSearchChange = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set('q', value);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const handleClearFilters = () => {
    setSortBy('featured');
    setSearchParams({}, { replace: true });
    if (categorySlug) {
      navigate('/shop');
    }
  };

  const hasActiveFilters = Boolean(categorySlug || searchQuery.trim() || sortBy !== 'featured');

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Page Header */}
      <div className="border-b border-hairline pb-8">
        <nav aria-label="Breadcrumb" className="text-xs text-taupe">
          <Link to="/" className="hover:text-espresso">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          {activeCategory ? (
            <>
              <Link to="/shop" className="hover:text-espresso">
                Shop All
              </Link>
              <span className="mx-2" aria-hidden="true">
                /
              </span>
              <span className="text-espresso">{activeCategory.name}</span>
            </>
          ) : (
            <span className="text-espresso">Shop All</span>
          )}
        </nav>

        <h1 className="mt-3 font-serif text-[clamp(2.1rem,3.6vw,3.1rem)] font-semibold text-espresso">
          {activeCategory ? activeCategory.name : 'All Beauty Essentials'}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-taupe">
          {activeCategory
            ? activeCategory.description
            : 'Browse our complete catalog of 37 beauty products across 7 categories with transparent PKR pricing.'}
        </p>
      </div>

      {/* Category Filter Strip */}
      <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
        <Link
          to={searchQuery.trim() ? `/shop?q=${encodeURIComponent(searchQuery)}` : '/shop'}
          className={`inline-flex h-9 items-center rounded-md px-3.5 text-xs font-medium whitespace-nowrap transition-colors ${
            !categorySlug
              ? 'bg-espresso text-ivory'
              : 'border border-hairline bg-surface text-taupe hover:border-champagne hover:text-espresso'
          }`}
        >
          All Categories
        </Link>
        {CATEGORIES.map((category) => {
          const isActive = category.slug === categorySlug;
          const target = searchQuery.trim()
            ? `/category/${category.slug}?q=${encodeURIComponent(searchQuery)}`
            : `/category/${category.slug}`;
          return (
            <Link
              key={category.slug}
              to={target}
              className={`inline-flex h-9 items-center rounded-md px-3.5 text-xs font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-espresso text-ivory'
                  : 'border border-hairline bg-surface text-taupe hover:border-champagne hover:text-espresso'
              }`}
            >
              {category.name}
            </Link>
          );
        })}
      </div>

      {/* Search, Sort & Count Toolbar */}
      <div className="mt-6 flex flex-col gap-4 rounded-lg border border-hairline bg-surface p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 md:max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe"
            aria-hidden="true"
          />
          <label htmlFor="catalog-search" className="sr-only">
            Search products by name
          </label>
          <input
            id="catalog-search"
            type="search"
            value={searchQuery}
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Search products by name..."
            className="h-10 w-full rounded-md border border-hairline bg-ivory/60 pl-10 pr-4 text-sm text-espresso placeholder:text-taupe/70 focus:border-champagne focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-taupe" aria-hidden="true" />
            <label htmlFor="catalog-sort" className="text-xs font-medium text-taupe whitespace-nowrap">
              Sort by
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="h-10 rounded-md border border-hairline bg-ivory/60 px-3 text-sm text-espresso focus:border-champagne focus:outline-none"
            >
              <option value="featured">Default Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-hairline px-3.5 text-xs font-medium text-taupe whitespace-nowrap transition-colors hover:bg-beige hover:text-espresso"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <p className="mt-5 text-xs text-taupe tabular-nums">
        Showing {filteredProducts.length} of {PRODUCTS.length} products
        {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
      </p>

      {/* Product Grid or Friendly Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="mt-8 rounded-lg border border-hairline bg-surface px-6 py-16 text-center">
          <h2 className="font-serif text-3xl font-medium text-espresso">No matching products</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-taupe">
            We could not find any products matching your current search or category selection.
            Try clearing your filters to explore all 37 essentials.
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="mt-6 inline-flex h-11 items-center justify-center rounded-md bg-champagne px-6 text-sm font-medium text-white transition-colors hover:bg-champagne-dark"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

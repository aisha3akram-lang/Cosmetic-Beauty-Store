import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Receipt, ShoppingBag, Truck } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ProductMediaFrame } from '../components/ProductMediaFrame';
import {
  BOUTIQUE_HERO_IMAGE,
  CATEGORIES,
  getFeaturedProducts,
  getProductsByCategory,
} from '../data/products';

const STORE_BENEFITS = [
  {
    icon: CheckCircle2,
    title: 'Authentic Beauty Essentials',
    description: 'Curated everyday cosmetics, skincare, haircare, body care, and beauty tools.',
  },
  {
    icon: ShoppingBag,
    title: 'Easy Online Shopping',
    description: 'Simple search, category browsing, and a persistent shopping bag across visits.',
  },
  {
    icon: Receipt,
    title: 'Transparent Pricing',
    description: 'Clear PKR prices with 17% tax and flat Rs. 150 delivery shown before checkout.',
  },
  {
    icon: Truck,
    title: 'Delivery Across Pakistan',
    description: 'Prepared for customers across all provinces and territories of Pakistan.',
  },
];

export function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-hairline bg-beige">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:min-h-[580px] lg:grid-cols-12">
          <div className="flex flex-col justify-center px-4 py-14 sm:px-6 md:py-20 lg:col-span-5 lg:py-24 lg:pl-8 lg:pr-10">
            <h1 className="font-serif text-[clamp(2.5rem,4.4vw,3.85rem)] leading-[1.08] font-semibold text-espresso">
              Discover Your Beauty Essentials
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-taupe">
              Your daily dose of authentic beauty, delivered across Pakistan.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/shop"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-champagne px-7 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-champagne-dark focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span>Shop Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#categories"
                className="inline-flex h-12 items-center justify-center rounded-md border border-espresso/25 bg-ivory/70 px-7 text-sm font-medium text-espresso whitespace-nowrap transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Explore Categories
              </a>
            </div>
          </div>

          <div className="relative min-h-[300px] lg:col-span-7 lg:min-h-full">
            <img
              src={BOUTIQUE_HERO_IMAGE}
              alt="Minimalist luxury cosmetic beauty boutique shelves with warm beige walls and champagne-gold accents"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/20 via-transparent to-transparent lg:bg-gradient-to-r lg:from-beige/35 lg:via-transparent lg:to-transparent" />
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] font-semibold text-espresso">
              Shop by Category
            </h2>
            <p className="mt-2 max-w-xl text-sm text-taupe">
              Explore all 37 beauty essentials organized across 7 curated collections.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-espresso underline-offset-4 whitespace-nowrap transition-colors hover:text-taupe hover:underline"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category, index) => {
            const count = getProductsByCategory(category.slug).length;
            const isHeroCategory = index === 0;
            return (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                className={`group flex flex-col overflow-hidden rounded-lg border border-hairline bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(74,60,50,0.08)] ${
                  isHeroCategory ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="relative overflow-hidden">
                  <ProductMediaFrame
                    media={category.media}
                    alt={category.name}
                    aspectClassName={isHeroCategory ? 'aspect-[16/9] lg:aspect-[16/7.6]' : 'aspect-[4/3]'}
                    hoverZoom
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl font-semibold text-espresso">
                      {category.name}
                    </h3>
                    <span className="shrink-0 text-xs text-taupe tabular-nums">
                      {count} {count === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-taupe">
                    {category.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-champagne-dark transition-colors group-hover:text-espresso">
                    <span>Browse Products</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="border-y border-hairline bg-beige/45">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] font-semibold text-espresso">
                Featured Selection
              </h2>
              <p className="mt-2 max-w-xl text-sm text-taupe">
                A curated highlight from our catalog of everyday cosmetics, skincare, and tools.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex h-10 items-center justify-center rounded-md border border-espresso/25 bg-surface px-5 text-sm font-medium text-espresso whitespace-nowrap transition-colors hover:bg-beige"
            >
              View All 37 Products
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Store Benefits Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 divide-y divide-hairline sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {STORE_BENEFITS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="px-2 py-6 sm:px-6 lg:py-2">
              <Icon className="h-6 w-6 text-champagne-dark" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-espresso">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-taupe">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <div className="relative overflow-hidden rounded-lg border border-hairline bg-espresso">
          <img
            src={BOUTIQUE_HERO_IMAGE}
            alt="Cosmetic Beauty Store display shelf"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-[50%_60%] opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso-deep/90 via-espresso/75 to-espresso/45" />
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 px-8 py-14 sm:px-12 md:flex-row md:items-center md:py-16">
            <div className="max-w-xl">
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-tight font-semibold text-ivory">
                Your Beauty Essentials, All in One Place.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-beige/90">
                Browse transparent PKR pricing across face makeup, eye makeup, lip products,
                skincare, haircare, body care, and beauty tools.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-champagne px-8 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-champagne-dark focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <span>Shop Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

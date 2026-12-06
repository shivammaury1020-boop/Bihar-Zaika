import React from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  BRAND_INFO,
  CategorySlug,
  Product,
  PRODUCT_CATEGORIES,
} from '../data/products';
import { ProductCard } from './ProductCard';

interface ShopViewProps {
  products: Product[];
  selectedCategory: CategorySlug;
  onSelectCategory: (cat: CategorySlug) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: 'featured' | 'price-asc' | 'price-desc';
  onSortChange: (s: 'featured' | 'price-asc' | 'price-desc') => void;
  onAddToCart: (product: Product, packSizeId: string, quantity: number) => void;
  onQuickView: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onAddToCart,
  onQuickView,
  onSelectProduct,
}) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Top Shop Banner */}
      <div className="bg-[#401419] text-[#FFF8EC] rounded-2xl p-6 sm:p-10 border border-[#D99B36]/30 royal-jharokha-bg">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-semibold tracking-wider text-[#D99B36] uppercase">
            {BRAND_INFO.name} · {BRAND_INFO.tagline}
          </span>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-bold">
            Traditional Bihari Delicacies & Festive Hampers
          </h1>
          <p className="text-sm sm:text-base text-[#F2E7D5]/85 leading-relaxed">
            Explore our collection of Desi Ghee Thekua, Traditional Mathari,
            Sattu Drink, Petha, and curated celebration boxes. All prices shown
            are sample demo prices until confirmed by the business owner.
          </p>
        </div>
      </div>

      {/* Filter Bar & Search Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#641E24]/15">
        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-[#641E24] text-[#FFF8EC]'
                : 'bg-[#F2E7D5] text-[#241C19] hover:bg-[#641E24]/15'
            }`}
          >
            All Products
          </button>
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.slug}
              onClick={() => onSelectCategory(cat.slug)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat.slug
                  ? 'bg-[#641E24] text-[#FFF8EC]'
                  : 'bg-[#F2E7D5] text-[#241C19] hover:bg-[#641E24]/15'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-[#641E24]/70 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              aria-label="Search products in catalog"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Thekua, Sattu, Petha..."
              className="w-full pl-9 pr-8 py-2 rounded-lg bg-[#FFF8EC] border border-[#641E24]/25 text-xs sm:text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#241C19]/60 hover:text-[#641E24]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="inline-flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#641E24] shrink-0" />
            <label htmlFor="shop-sort-select" className="sr-only">
              Sort products
            </label>
            <select
              id="shop-sort-select"
              value={sortBy}
              onChange={(e) =>
                onSortChange(
                  e.target.value as 'featured' | 'price-asc' | 'price-desc'
                )
              }
              className="px-3 py-2 rounded-lg bg-[#F2E7D5] border border-[#641E24]/20 text-xs font-semibold text-[#241C19] focus:outline-none focus:border-[#641E24]"
            >
              <option value="featured">Sort: Featured Heritage</option>
              <option value="price-asc">Demo Price: Low to High</option>
              <option value="price-desc">Demo Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {products.length === 0 ? (
        <div className="py-16 text-center bg-[#F2E7D5]/45 rounded-2xl border border-[#641E24]/15 space-y-3">
          <h2 className="font-serif-display text-2xl font-bold text-[#241C19]">
            No Matching Products Found
          </h2>
          <p className="text-sm text-[#241C19]/75 max-w-md mx-auto">
            We couldn’t find any delicacies matching your current filter or
            search term. Reset filters to view all Bihar Zaika products.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('all');
              onSearchChange('');
            }}
            className="px-5 py-2.5 rounded-xl bg-[#641E24] text-[#FFF8EC] text-xs font-semibold hover:bg-[#401419] transition-colors"
          >
            Reset Filters & View All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      )}
    </section>
  );
};

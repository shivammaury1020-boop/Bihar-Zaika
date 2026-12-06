/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Gift,
  MessageCircle,
  Search,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  BRAND_INFO,
  CategorySlug,
  FESTIVAL_COLLECTIONS,
  IMAGE_ASSETS,
  Product,
  PRODUCT_CATEGORIES,
  PRODUCTS,
  WHY_CHOOSE_FEATURES,
} from './data/products';
import {
  addItemToCart,
  calculateCartTotals,
  CartItem,
  CustomerCheckoutInfo,
  filterAndSearchProducts,
  removeCartItem,
  updateCartItemQuantity,
} from './utils/commerce';
import { AppView, Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { ProductCard } from './components/ProductCard';
import { QuickViewModal } from './components/QuickViewModal';
import { ProductDetailView } from './components/ProductDetailView';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutView } from './components/CheckoutView';
import { WholesaleSection } from './components/WholesaleSection';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { AccountModal, SavedOrderEnquiry } from './components/AccountModal';
import { ShopView } from './components/ShopView';
import { Footer } from './components/Footer';

const CART_STORAGE_KEY = 'bihar_zaika_cart_v1';
const CUSTOMER_STORAGE_KEY = 'bihar_zaika_customer_v1';
const ENQUIRIES_STORAGE_KEY = 'bihar_zaika_enquiries_v1';

const DEFAULT_CUSTOMER_INFO: CustomerCheckoutInfo = {
  fullName: '',
  mobileNumber: '',
  email: '',
  deliveryAddress: '',
  city: '',
  state: 'Bihar',
  pinCode: '',
  paymentMethod: 'cod',
  orderNotes: '',
};

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>(
    'featured'
  );
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [accountModalOpen, setAccountModalOpen] = useState<boolean>(false);

  // Persisted Cart State
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  // Persisted Customer Profile State
  const [savedCustomerInfo, setSavedCustomerInfo] =
    useState<CustomerCheckoutInfo>(() => {
      try {
        const raw = localStorage.getItem(CUSTOMER_STORAGE_KEY);
        if (raw) {
          return { ...DEFAULT_CUSTOMER_INFO, ...JSON.parse(raw) };
        }
      } catch {
        // ignore
      }
      return DEFAULT_CUSTOMER_INFO;
    });

  // Persisted Recent WhatsApp Order Enquiries
  const [recentEnquiries, setRecentEnquiries] = useState<SavedOrderEnquiry[]>(
    () => {
      try {
        const raw = localStorage.getItem(ENQUIRIES_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch {
        // ignore
      }
      return [];
    }
  );

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(
        CUSTOMER_STORAGE_KEY,
        JSON.stringify(savedCustomerInfo)
      );
    } catch {
      // ignore
    }
  }, [savedCustomerInfo]);

  useEffect(() => {
    try {
      localStorage.setItem(
        ENQUIRIES_STORAGE_KEY,
        JSON.stringify(recentEnquiries)
      );
    } catch {
      // ignore
    }
  }, [recentEnquiries]);

  // Dynamic SEO Document Title Update per View
  useEffect(() => {
    const viewTitles: Record<AppView, string> = {
      home: `${BRAND_INFO.name} – ${BRAND_INFO.tagline} | Traditional Bihari Food`,
      shop: `Shop Traditional Bihari Food | ${BRAND_INFO.name}`,
      story: `Our Story & Bihari Culinary Heritage | ${BRAND_INFO.name}`,
      wholesale: `Wholesale & Bulk Orders | ${BRAND_INFO.name}`,
      contact: `Contact ${BRAND_INFO.name} (${BRAND_INFO.phoneDisplay})`,
      'product-detail': `${selectedProduct.name} | ${BRAND_INFO.name}`,
      checkout: `Checkout & WhatsApp Order Confirmation | ${BRAND_INFO.name}`,
    };
    document.title = viewTitles[currentView] || BRAND_INFO.name;
  }, [currentView, selectedProduct]);

  const cartTotals = useMemo(() => calculateCartTotals(cart), [cart]);

  const filteredProducts = useMemo(
    () =>
      filterAndSearchProducts(PRODUCTS, selectedCategory, searchQuery, sortBy),
    [selectedCategory, searchQuery, sortBy]
  );

  const handleNavigate = (view: AppView, sectionId?: string) => {
    setCurrentView(view);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExploreCategory = (catSlug: CategorySlug) => {
    setSelectedCategory(catSlug);
    setCurrentView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (
    product: Product,
    packSizeId: string,
    quantity: number
  ) => {
    setCart((prev) => addItemToCart(prev, product, packSizeId, quantity));
  };

  const handleBuyNow = (
    product: Product,
    packSizeId: string,
    quantity: number
  ) => {
    setCart((prev) => addItemToCart(prev, product, packSizeId, quantity));
    setCurrentView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateQuantity = (cartItemId: string, nextQuantity: number) => {
    setCart((prev) => updateCartItemQuantity(prev, cartItemId, nextQuantity));
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCart((prev) => removeCartItem(prev, cartItemId));
  };

  const handleRecordOrderEnquiry = (
    summaryText: string,
    totalAmount: number
  ) => {
    const entry: SavedOrderEnquiry = {
      id: `${Date.now()}`,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      totalAmount,
      summaryText,
    };
    setRecentEnquiries((prev) => [entry, ...prev.slice(0, 9)]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#241C19]">
      {/* Sticky Navigation & Announcement Bar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        cartCount={cartTotals.itemCount}
        onOpenCart={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenAccountModal={() => setAccountModalOpen(true)}
      />

      {/* Main Content Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <div>
            {/* 1. HERO SECTION */}
            <section className="relative overflow-hidden bg-[#401419] text-[#FFF8EC] border-b border-[#D99B36]/25">
              {/* Background Subtle Lattice */}
              <div
                className="absolute inset-0 royal-jharokha-bg opacity-80 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Left Editorial Column (6 cols) */}
                  <div className="lg:col-span-6 space-y-6 animate-fade-in-up">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider text-[#D99B36] uppercase">
                      <span>{BRAND_INFO.name}</span>
                      <span aria-hidden="true">·</span>
                      <span>{BRAND_INFO.tagline}</span>
                    </div>

                    <h1
                      className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FFF8EC] leading-[1.08]"
                      style={{ textWrap: 'balance' }}
                    >
                      Bringing the Authentic Taste of Bihar to Your Home.
                    </h1>

                    <p className="text-base sm:text-lg text-[#F2E7D5]/90 leading-relaxed max-w-xl">
                      Discover traditional flavours, handcrafted food
                      experiences and the timeless taste of Bihar.
                    </p>

                    {/* Primary & Secondary CTAs */}
                    <div className="pt-2 flex flex-wrap items-center gap-3.5">
                      <button
                        type="button"
                        onClick={() =>
                          handleNavigate('home', 'bestsellers-section')
                        }
                        className="px-6 py-3.5 rounded-xl bg-[#D99B36] text-[#241C19] hover:bg-[#c58827] font-semibold text-sm sm:text-base transition-colors inline-flex items-center gap-2 shadow-lg whitespace-nowrap shrink-0"
                      >
                        <span>Explore Our Products</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleNavigate('shop')}
                        className="px-6 py-3.5 rounded-xl bg-[#FFF8EC]/12 text-[#FFF8EC] hover:bg-[#FFF8EC]/20 border border-[#FFF8EC]/25 font-semibold text-sm sm:text-base transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                      >
                        <ShoppingBag className="w-4 h-4 text-[#D99B36]" />
                        <span>Shop Now</span>
                      </button>
                    </div>

                    {/* Clean Unboxed Heritage Highlights */}
                    <div className="pt-4 border-t border-[#D99B36]/20 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#F2E7D5]/80">
                      <span>Desi Ghee Thekua</span>
                      <span aria-hidden="true">·</span>
                      <span>Traditional Mathari</span>
                      <span aria-hidden="true">·</span>
                      <span>Roasted Sattu Drink</span>
                      <span aria-hidden="true">·</span>
                      <span>Petha & Festive Hampers</span>
                    </div>
                  </div>

                  {/* Right Cinematic Photography Showcase (6 cols) */}
                  <div className="lg:col-span-6 animate-scale-fade-in">
                    <div className="relative rounded-2xl overflow-hidden border-2 border-[#D99B36]/40 shadow-2xl aspect-[16/10] bg-[#641E24]">
                      <ResilientImage
                        src={IMAGE_ASSETS.heroSpread}
                        alt="Authentic Bihari traditional food spread featuring Desi Ghee Thekua, flaky Mathari, Sattu Drink in a kulhad, and Petha on a brass thali"
                        priority
                        className="w-full h-full"
                        imgClassName="hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#241C19]/75 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-[#FFF8EC]">
                        <div>
                          <span className="text-xs font-medium text-[#D99B36]">
                            Signature Bihari Platter
                          </span>
                          <p className="font-serif-display text-xl sm:text-2xl font-bold">
                            Thekua · Mathari · Sattu · Petha
                          </p>
                        </div>
                        <span className="text-xs text-[#F2E7D5]/85 shrink-0">
                          {BRAND_INFO.instagramHandle}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. PRODUCT CATEGORIES SECTION */}
            <section
              id="categories-section"
              className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#641E24] uppercase">
                    Curated Regional Offerings
                  </span>
                  <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#241C19] mt-1">
                    Explore Our Product Categories
                  </h2>
                </div>
                <p className="text-sm text-[#241C19]/75 max-w-md">
                  From everyday Bihari staples to festive gift collections,
                  explore our six signature traditional food categories.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {PRODUCT_CATEGORIES.map((category) => (
                  <article
                    key={category.slug}
                    className="group bg-[#FFF8EC] border border-[#641E24]/15 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div>
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#F2E7D5]">
                        <ResilientImage
                          src={category.image}
                          alt={`${category.fullName} - Bihar Zaika`}
                          className="w-full h-full"
                          imgClassName="group-hover:scale-105 transition-transform duration-700"
                          fallbackTitle={category.name}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#241C19]/60 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4 text-[#FFF8EC]">
                          <span className="text-xs text-[#D99B36] font-medium">
                            {category.fullName}
                          </span>
                          <h3 className="font-serif-display text-2xl font-bold">
                            {category.name}
                          </h3>
                        </div>
                      </div>

                      <div className="p-5">
                        <p className="text-sm text-[#241C19]/80 leading-relaxed">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-1">
                      <button
                        type="button"
                        onClick={() => handleExploreCategory(category.slug)}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#F2E7D5] text-[#401419] group-hover:bg-[#641E24] group-hover:text-[#FFF8EC] text-xs sm:text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
                      >
                        <span>Explore Category</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 3. BESTSELLER PRODUCTS SECTION */}
            <section
              id="bestsellers-section"
              className="py-16 sm:py-20 bg-[#F2E7D5]/60 border-y border-[#641E24]/12 heritage-lattice-bg"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold tracking-wider text-[#641E24] uppercase">
                      Signature Delicacies · Sample Demo Pricing
                    </span>
                    <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#241C19] mt-1">
                      Bestseller Products
                    </h2>
                    <p className="text-sm text-[#241C19]/75 mt-1 max-w-2xl">
                      Select your preferred pack size and add items to your
                      cart. All prices displayed below are sample demo prices
                      until the business owner confirms final pricing.
                    </p>
                  </div>

                  {/* Inline Product Search Input */}
                  <div className="relative w-full lg:w-72">
                    <Search className="w-4 h-4 text-[#641E24]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      aria-label="Search bestseller products"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter by name (e.g. Thekua, Sattu)..."
                      className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-[#FFF8EC] border border-[#641E24]/25 text-xs sm:text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear product search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#241C19]/60 hover:text-[#641E24]"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Interactive Category Filter Buttons */}
                <div
                  role="tablist"
                  aria-label="Filter bestseller products by category"
                  className="flex items-center gap-2 overflow-x-auto pb-2"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === 'all'}
                    onClick={() => setSelectedCategory('all')}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      selectedCategory === 'all'
                        ? 'bg-[#641E24] text-[#FFF8EC] shadow-xs'
                        : 'bg-[#FFF8EC] text-[#241C19] border border-[#641E24]/15 hover:bg-[#641E24]/10'
                    }`}
                  >
                    All Bestsellers
                  </button>
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      role="tab"
                      aria-selected={selectedCategory === cat.slug}
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        selectedCategory === cat.slug
                          ? 'bg-[#641E24] text-[#FFF8EC] shadow-xs'
                          : 'bg-[#FFF8EC] text-[#241C19] border border-[#641E24]/15 hover:bg-[#641E24]/10'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>

                {/* Product Grid */}
                {filteredProducts.length === 0 ? (
                  <div className="bg-[#FFF8EC] border border-[#641E24]/15 rounded-2xl p-10 text-center space-y-3">
                    <p className="font-serif-display text-2xl font-bold text-[#241C19]">
                      No products match your current filter.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory('all');
                        setSearchQuery('');
                      }}
                      className="px-5 py-2.5 rounded-xl bg-[#641E24] text-[#FFF8EC] text-xs font-semibold"
                    >
                      Show All Bestseller Products
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={handleAddToCart}
                        onQuickView={(p) => setQuickViewProduct(p)}
                        onSelectProduct={handleSelectProduct}
                      />
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* 4. BRAND STORY SECTION */}
            <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-6 order-2 lg:order-1 grid grid-cols-2 gap-4">
                  <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#641E24]/15 shadow-md">
                    <ResilientImage
                      src={IMAGE_ASSETS.thekua}
                      alt="Traditional Desi Ghee Thekua embossed with floral mould pattern"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#641E24]/15 shadow-md mt-6">
                    <ResilientImage
                      src={IMAGE_ASSETS.sattu}
                      alt="Authentic Bihari Sattu Drink served in terracotta kulhad cups"
                      className="w-full h-full"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
                  <span className="text-xs font-semibold tracking-wider text-[#641E24] uppercase">
                    Our Cultural Connection · {BRAND_INFO.tagline}
                  </span>
                  <h2
                    className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#241C19] leading-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    More Than Food, It’s the Taste of Bihar.
                  </h2>
                  <p className="text-base text-[#241C19]/80 leading-relaxed">
                    Every dish from Bihar carries a deep connection to the land,
                    seasons, and warm household hospitality. From the intricate
                    wooden mould impressions on Desi Ghee Thekua to the cooling
                    comfort of roasted Sattu served in earthen kulhads, Bihari
                    food culture celebrates simplicity, community, and festive
                    devotion.
                  </p>
                  <p className="text-sm sm:text-base text-[#241C19]/75 leading-relaxed">
                    <strong>{BRAND_INFO.name}</strong> brings together these
                    cherished regional delicacies—Thekua, Mathari, Sattu, Petha,
                    and traditional snack assortments—so families across India
                    can savour and gift the familiar flavours of Bihar.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleNavigate('story')}
                      className="px-6 py-3 rounded-xl bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] text-sm font-semibold transition-colors inline-flex items-center gap-2"
                    >
                      <span>Read Our Full Story</span>
                      <ArrowRight className="w-4 h-4 text-[#D99B36]" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 5. WHY CHOOSE BIHAR ZAIKA SECTION */}
            <section className="py-16 bg-[#F2E7D5]/75 border-y border-[#641E24]/12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="text-xs font-semibold tracking-wider text-[#641E24] uppercase">
                    The Bihar Zaika Experience
                  </span>
                  <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#241C19] mt-1">
                    Why Choose Bihar Zaika
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {WHY_CHOOSE_FEATURES.map((feat, index) => {
                    const icons = [
                      UtensilsCrossed,
                      Sparkles,
                      MessageCircle,
                      Gift,
                    ];
                    const IconComponent = icons[index % icons.length];
                    return (
                      <div
                        key={feat.id}
                        className="bg-[#FFF8EC] border border-[#641E24]/15 rounded-2xl p-6 space-y-3 transition-all hover:border-[#641E24]/40"
                      >
                        <div className="w-11 h-11 rounded-xl bg-[#641E24] text-[#D99B36] flex items-center justify-center">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <h3 className="font-serif-display text-2xl font-bold text-[#241C19]">
                          {feat.title}
                        </h3>
                        <p className="text-sm text-[#241C19]/75 leading-relaxed">
                          {feat.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 6. FESTIVAL COLLECTION SECTION */}
            <section
              id="festival-section"
              className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#641E24] uppercase">
                    Auspicious Celebrations & Gifting
                  </span>
                  <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#241C19] mt-1">
                    Festival & Gifting Collection
                  </h2>
                  <p className="text-sm text-[#241C19]/75 mt-1 max-w-xl">
                    Celebrate Indian festivals and family occasions with
                    traditional food gifting inspired by Bihar’s culinary
                    heritage.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleExploreCategory('festival')}
                  className="px-6 py-3.5 rounded-xl bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] text-sm font-semibold transition-colors inline-flex items-center gap-2 self-start lg:self-auto whitespace-nowrap shrink-0"
                >
                  <span>Explore Festival Collection</span>
                  <ArrowRight className="w-4 h-4 text-[#D99B36]" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {FESTIVAL_COLLECTIONS.map((item) => {
                  const linkedProduct =
                    PRODUCTS.find((p) => p.id === item.linkedProductId) ||
                    PRODUCTS[0];
                  return (
                    <article
                      key={item.id}
                      className="group bg-[#FFF8EC] border border-[#641E24]/15 rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 transition-all hover:shadow-lg"
                    >
                      <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-[#F2E7D5]">
                        <ResilientImage
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full"
                          imgClassName="group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                        <div>
                          <span className="text-xs font-semibold text-[#641E24]">
                            {item.occasion}
                          </span>
                          <h3 className="font-serif-display text-2xl font-bold text-[#241C19] mt-0.5">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm text-[#241C19]/75 leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#641E24]/10 flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#641E24] tabular-nums">
                            {item.demoPriceLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleSelectProduct(linkedProduct)}
                            className="text-xs font-semibold text-[#401419] hover:text-[#641E24] inline-flex items-center gap-1"
                          >
                            <span>View Collection</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* 7. WHOLESALE & BULK ORDER SECTION */}
            <WholesaleSection />
          </div>
        )}

        {currentView === 'shop' && (
          <ShopView
            products={filteredProducts}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onAddToCart={handleAddToCart}
            onQuickView={(p) => setQuickViewProduct(p)}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentView === 'product-detail' && (
          <ProductDetailView
            product={selectedProduct}
            relatedProducts={PRODUCTS.filter(
              (p) => p.id !== selectedProduct.id
            )}
            onBackToShop={() => handleNavigate('shop')}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutView
            cart={cart}
            totals={cartTotals}
            savedCustomerInfo={savedCustomerInfo}
            onSaveCustomerInfo={setSavedCustomerInfo}
            onRecordOrderEnquiry={handleRecordOrderEnquiry}
            onBackToShop={() => handleNavigate('shop')}
          />
        )}

        {currentView === 'story' && (
          <AboutView
            onExploreCategory={handleExploreCategory}
            onNavigateContact={() => handleNavigate('contact')}
            onNavigateWholesale={() => handleNavigate('wholesale')}
          />
        )}

        {currentView === 'wholesale' && <WholesaleSection />}

        {currentView === 'contact' && (
          <ContactView
            onNavigateWholesale={() => handleNavigate('wholesale')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onSelectCategory={handleExploreCategory}
      />

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenFullDetails={handleSelectProduct}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        totals={cartTotals}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setCartOpen(false);
          handleNavigate('checkout');
        }}
        onContinueShopping={() => {
          setCartOpen(false);
          if (currentView === 'checkout') {
            handleNavigate('shop');
          }
        }}
      />

      {/* Customer Account Profile Modal */}
      <AccountModal
        isOpen={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        savedCustomerInfo={savedCustomerInfo}
        recentEnquiries={recentEnquiries}
        onClearHistory={() => setRecentEnquiries([])}
      />
    </div>
  );
}

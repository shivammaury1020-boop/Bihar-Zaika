import React, { useState } from 'react';
import {
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  PhoneCall,
  ArrowRight,
} from 'lucide-react';
import { BRAND_INFO } from '../data/products';

export type AppView =
  | 'home'
  | 'shop'
  | 'story'
  | 'wholesale'
  | 'contact'
  | 'product-detail'
  | 'checkout';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView, sectionId?: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenAccountModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
  onOpenAccountModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleNavClick = (view: AppView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(view, sectionId);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    onNavigate('shop');
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Slim Announcement Bar (<= 36px for mobile sticky cap compliance) */}
      <div className="bg-[#401419] text-[#FFF8EC] px-4 py-1.5 text-xs border-b border-[#D99B36]/25">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <p className="font-medium tracking-wide truncate">
            {BRAND_INFO.announcement} ·{' '}
            <span className="text-[#D99B36] font-semibold">
              {BRAND_INFO.tagline}
            </span>
          </p>
          <div className="hidden sm:flex items-center gap-4 text-[#F2E7D5] shrink-0">
            <span>Demo Storefront (Sample Pricing)</span>
            <span aria-hidden="true">·</span>
            <a
              href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D99B36] transition-colors inline-flex items-center gap-1 font-medium"
            >
              <PhoneCall className="w-3 h-3 text-[#D99B36]" />
              WhatsApp: {BRAND_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="bg-[#FFF8EC]/95 backdrop-blur-md border-b border-[#641E24]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#641E24] rounded-md shrink-0"
            aria-label="Bihar Zaika Home"
          >
            <span className="block font-serif-display text-2xl sm:text-3xl font-bold tracking-tight text-[#641E24] group-hover:text-[#401419] transition-colors whitespace-nowrap">
              BIHAR ZAIKA
            </span>
          </button>

          {/* Zone 2: Primary Single-Line Navigation Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#241C19]"
          >
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                currentView === 'home'
                  ? 'border-[#641E24] text-[#641E24] font-semibold'
                  : 'border-transparent hover:text-[#641E24]'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('shop')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                currentView === 'shop' || currentView === 'product-detail'
                  ? 'border-[#641E24] text-[#641E24] font-semibold'
                  : 'border-transparent hover:text-[#641E24]'
              }`}
            >
              Shop
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('story')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                currentView === 'story'
                  ? 'border-[#641E24] text-[#641E24] font-semibold'
                  : 'border-transparent hover:text-[#641E24]'
              }`}
            >
              Our Story
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'bestsellers-section')}
              className="py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 border-transparent hover:text-[#641E24]"
            >
              Products
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('wholesale')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                currentView === 'wholesale'
                  ? 'border-[#641E24] text-[#641E24] font-semibold'
                  : 'border-transparent hover:text-[#641E24]'
              }`}
            >
              Wholesale
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                currentView === 'contact'
                  ? 'border-[#641E24] text-[#641E24] font-semibold'
                  : 'border-transparent hover:text-[#641E24]'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: Actions (Search, Account, Shopping Cart, Mobile Drawer Toggle) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle product search"
              aria-expanded={searchOpen}
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#241C19] hover:bg-[#F2E7D5] hover:text-[#641E24] transition-colors focus-visible:ring-2 focus-visible:ring-[#641E24]"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onOpenAccountModal}
              aria-label="Customer account and saved order profile"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#241C19] hover:bg-[#F2E7D5] hover:text-[#641E24] transition-colors focus-visible:ring-2 focus-visible:ring-[#641E24]"
            >
              <User className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping cart with ${cartCount} items`}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] transition-colors text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 focus-visible:ring-2 focus-visible:ring-[#D99B36]"
            >
              <ShoppingBag className="w-4 h-4 text-[#D99B36]" />
              <span className="hidden sm:inline">Cart</span>
              <span
                data-testid="cart-count-badge"
                className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-[#D99B36] text-[#241C19] font-bold text-xs tabular-nums"
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center text-[#241C19] hover:bg-[#F2E7D5] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#641E24]/10 bg-[#F2E7D5]/70 px-4 py-3">
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-3xl mx-auto flex items-center gap-2"
            >
              <label htmlFor="header-product-search" className="sr-only">
                Search Bihar Zaika products
              </label>
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#641E24]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="header-product-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search Desi Ghee Thekua, Mathari, Sattu Drink, Petha, Hampers..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#FFF8EC] border border-[#641E24]/20 text-sm text-[#241C19] placeholder:text-[#241C19]/50 focus:outline-none focus:border-[#641E24]"
                  autoFocus
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-lg bg-[#641E24] text-[#FFF8EC] text-sm font-medium hover:bg-[#401419] transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <span>View Results</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            role="dialog"
            aria-label="Mobile Navigation Drawer"
            className="lg:hidden border-t border-[#641E24]/15 bg-[#FFF8EC] px-4 pt-3 pb-6 shadow-xl"
          >
            <nav className="flex flex-col space-y-1">
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                className="w-full text-left px-3 py-3 rounded-lg text-base font-medium text-[#241C19] hover:bg-[#F2E7D5] hover:text-[#641E24] transition-colors"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('shop')}
                className="w-full text-left px-3 py-3 rounded-lg text-base font-medium text-[#241C19] hover:bg-[#F2E7D5] hover:text-[#641E24] transition-colors"
              >
                Shop All Categories
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('story')}
                className="w-full text-left px-3 py-3 rounded-lg text-base font-medium text-[#241C19] hover:bg-[#F2E7D5] hover:text-[#641E24] transition-colors"
              >
                Our Story
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('home', 'bestsellers-section')}
                className="w-full text-left px-3 py-3 rounded-lg text-base font-medium text-[#241C19] hover:bg-[#F2E7D5] hover:text-[#641E24] transition-colors"
              >
                Products
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('wholesale')}
                className="w-full text-left px-3 py-3 rounded-lg text-base font-medium text-[#241C19] hover:bg-[#F2E7D5] hover:text-[#641E24] transition-colors"
              >
                Wholesale & Bulk Orders
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="w-full text-left px-3 py-3 rounded-lg text-base font-medium text-[#241C19] hover:bg-[#F2E7D5] hover:text-[#641E24] transition-colors"
              >
                Contact Us
              </button>
            </nav>

            <div className="mt-4 pt-4 border-t border-[#641E24]/10 flex flex-col gap-2 text-xs text-[#241C19]/80">
              <p className="font-semibold text-[#641E24]">
                {BRAND_INFO.name} — {BRAND_INFO.tagline}
              </p>
              <p>WhatsApp Enquiries: {BRAND_INFO.phoneDisplay}</p>
              <p>Instagram: {BRAND_INFO.instagramHandle}</p>
            </div>
          </div>
        )}
      </header>
    </div>
  );
};

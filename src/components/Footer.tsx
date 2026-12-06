import React from 'react';
import { Instagram, MessageCircle, Phone } from 'lucide-react';
import {
  BRAND_INFO,
  CategorySlug,
  PRODUCT_CATEGORIES,
} from '../data/products';
import { AppView } from './Navbar';

interface FooterProps {
  onNavigate: (view: AppView, sectionId?: string) => void;
  onSelectCategory: (category: CategorySlug) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectCategory,
}) => {
  return (
    <footer className="bg-[#241C19] text-[#FFF8EC] border-t border-[#D99B36]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FFF8EC]/12">
          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <span className="block font-serif-display text-3xl font-bold tracking-tight text-[#D99B36]">
              BIHAR ZAIKA
            </span>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F2E7D5]/80">
              {BRAND_INFO.tagline} · {BRAND_INFO.category}
            </p>
            <p className="text-sm text-[#F2E7D5]/75 leading-relaxed">
              Bringing the authentic taste of Bihar to your home. Discover
              traditional flavours, handcrafted food experiences, and regional
              specialities for everyday enjoyment and festive gifting.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order on WhatsApp"
                className="px-3.5 py-2 rounded-lg bg-[#641E24] hover:bg-[#D99B36] hover:text-[#241C19] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Bihar Zaika on Instagram"
                className="px-3.5 py-2 rounded-lg bg-[#FFF8EC]/10 hover:bg-[#D99B36] hover:text-[#241C19] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>{BRAND_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Categories Column (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-serif-display text-xl font-bold text-[#D99B36]">
              Product Categories
            </h3>
            <ul className="space-y-2 text-sm text-[#F2E7D5]/80">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.slug)}
                    className="hover:text-[#D99B36] transition-colors text-left"
                  >
                    {cat.fullName}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif-display text-xl font-bold text-[#D99B36]">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-[#F2E7D5]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#D99B36] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="hover:text-[#D99B36] transition-colors"
                >
                  Shop Catalogue
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('story')}
                  className="hover:text-[#D99B36] transition-colors"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('wholesale')}
                  className="hover:text-[#D99B36] transition-colors"
                >
                  Wholesale & Bulk
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#D99B36] transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Column (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-serif-display text-xl font-bold text-[#D99B36]">
              Direct Ordering & Support
            </h3>
            <div className="space-y-2 text-sm text-[#F2E7D5]/80">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D99B36] shrink-0" />
                <a
                  href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D99B36] font-semibold tabular-nums"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-[#D99B36] shrink-0" />
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D99B36]"
                >
                  {BRAND_INFO.instagramHandle}
                </a>
              </p>
              <p className="text-xs text-[#F2E7D5]/60 pt-2 leading-relaxed">
                {BRAND_INFO.demoDisclaimer}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F2E7D5]/60">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.name} ({BRAND_INFO.tagline}
            ). All rights reserved.
          </p>
          <p>
            Demo Storefront Preview · Sample Pricing Subject to Business
            Confirmation
          </p>
        </div>
      </div>
    </footer>
  );
};

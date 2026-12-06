import React from 'react';
import {
  ArrowRight,
  Compass,
  HeartHandshake,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import {
  BRAND_INFO,
  CategorySlug,
  IMAGE_ASSETS,
  PRODUCT_CATEGORIES,
} from '../data/products';
import { ResilientImage } from './ResilientImage';

interface AboutViewProps {
  onExploreCategory: (categorySlug: CategorySlug) => void;
  onNavigateContact: () => void;
  onNavigateWholesale: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onExploreCategory,
  onNavigateContact,
  onNavigateWholesale,
}) => {
  return (
    <div className="space-y-16 sm:space-y-24 py-10 sm:py-16">
      {/* 1. Brand Introduction Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="text-xs font-semibold tracking-wider text-[#641E24] uppercase">
              {BRAND_INFO.name} · {BRAND_INFO.tagline}
            </div>
            <h1
              className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#241C19] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              More Than Food, It’s the Taste of Bihar.
            </h1>
            <p className="text-base sm:text-lg text-[#241C19]/80 leading-relaxed">
              <strong>{BRAND_INFO.name}</strong> celebrates the rich culinary
              traditions of Bihar by bringing iconic regional favourites—from
              Desi Ghee Thekua and flaky Mathari to roasted Sattu Drink, Petha,
              and festive snack hampers—into a modern, accessible online
              storefront.
            </p>
            <p className="text-sm sm:text-base text-[#241C19]/75 leading-relaxed">
              Guided by our tagline, <em>“{BRAND_INFO.tagline}”</em>, our focus
              is on sharing the warmth, familiarity, and festive generosity that
              define traditional Bihari food culture across homes in India.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onExploreCategory('all')}
                className="px-6 py-3.5 rounded-xl bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] text-sm font-semibold transition-colors inline-flex items-center gap-2"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4 text-[#D99B36]" />
              </button>
              <button
                type="button"
                onClick={onNavigateContact}
                className="px-6 py-3.5 rounded-xl bg-[#F2E7D5] text-[#401419] hover:bg-[#D99B36]/25 text-sm font-semibold transition-colors"
              >
                Connect With Us
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/11] rounded-2xl overflow-hidden border border-[#641E24]/20 shadow-xl">
              <ResilientImage
                src={IMAGE_ASSETS.heroSpread}
                alt="Traditional Bihari food platter featuring Desi Ghee Thekua, Mathari, Sattu Drink, and Petha"
                priority
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Vision & 3. Traditional Food Culture */}
      <section className="bg-[#F2E7D5]/65 border-y border-[#641E24]/12 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-[#FFF8EC] border border-[#641E24]/15 rounded-2xl p-7 sm:p-9 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-[#641E24] text-[#D99B36] flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="font-serif-display text-3xl font-bold text-[#241C19]">
              Our Vision
            </h2>
            <p className="text-sm sm:text-base text-[#241C19]/80 leading-relaxed">
              Our vision at {BRAND_INFO.name} is to make traditional Bihari
              delicacies and regional snacks effortless to discover, appreciate,
              and share. Whether for a quiet evening cup of tea, a nostalgic
              taste of home for families living across cities, or auspicious
              festival gifting, we aim to present Bihar’s culinary identity with
              the dignity and care it deserves.
            </p>
          </div>

          <div className="bg-[#FFF8EC] border border-[#641E24]/15 rounded-2xl p-7 sm:p-9 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-[#641E24] text-[#D99B36] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="font-serif-display text-3xl font-bold text-[#241C19]">
              Traditional Food Culture of Bihar
            </h2>
            <p className="text-sm sm:text-base text-[#241C19]/80 leading-relaxed">
              In Bihari households, food is deeply intertwined with season,
              community, and celebration. From the sacred preparation of Thekua
              during Chhath Puja to the everyday refreshment of Sattu Sharbat in
              earthen kulhads and the sharing of flaky Mathari and Petha with
              visiting guests, every dish carries a story of hospitality and
              togetherness.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Product Categories Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-semibold tracking-wider text-[#641E24] uppercase">
            Our Culinary Portfolio
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#241C19] mt-1">
            Product Categories at Bihar Zaika
          </h2>
          <p className="text-sm sm:text-base text-[#241C19]/75 mt-2">
            Explore our six core categories celebrating traditional Indian food
            and Bihari regional specialities.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCT_CATEGORIES.map((cat) => (
            <div
              key={cat.slug}
              className="bg-[#FFF8EC] border border-[#641E24]/15 rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-[#F2E7D5]">
                  <ResilientImage
                    src={cat.image}
                    alt={cat.fullName}
                    className="w-full h-full"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif-display text-2xl font-bold text-[#241C19]">
                    {cat.fullName}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#241C19]/75 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => onExploreCategory(cat.slug)}
                  className="text-xs font-semibold text-[#641E24] hover:text-[#401419] inline-flex items-center gap-1.5"
                >
                  <span>Browse {cat.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Contact Information Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#401419] text-[#FFF8EC] p-8 sm:p-12 border border-[#D99B36]/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D99B36] uppercase">
              <HeartHandshake className="w-4 h-4" />
              <span>Direct Customer & Business Connect</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold">
              Get in Touch With {BRAND_INFO.name}
            </h2>
            <p className="text-sm text-[#F2E7D5]/85 leading-relaxed">
              Have questions about our products, current availability, confirmed
              pricing, or festive bulk hampers? Connect with us directly on
              WhatsApp or follow our culinary journey on Instagram.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#D99B36] font-medium">
              <span>WhatsApp: {BRAND_INFO.phoneDisplay}</span>
              <span aria-hidden="true">·</span>
              <span>Instagram: {BRAND_INFO.instagramHandle}</span>
              <span aria-hidden="true">·</span>
              <span>Category: {BRAND_INFO.category}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-[#D99B36] text-[#241C19] hover:bg-[#c58827] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={onNavigateWholesale}
              className="px-5 py-3.5 rounded-xl bg-[#FFF8EC]/10 text-[#FFF8EC] hover:bg-[#FFF8EC]/20 border border-[#FFF8EC]/20 text-sm font-semibold transition-colors"
            >
              Wholesale Enquiries
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

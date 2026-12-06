import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  ZoomIn,
  Info,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO, Product } from '../data/products';
import {
  buildDirectProductWhatsAppMessage,
  createWhatsAppUrl,
  formatINR,
} from '../utils/commerce';
import { ResilientImage } from './ResilientImage';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
  onBackToShop: () => void;
  onAddToCart: (product: Product, packSizeId: string, quantity: number) => void;
  onBuyNow: (product: Product, packSizeId: string, quantity: number) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  relatedProducts,
  onBackToShop,
  onAddToCart,
  onBuyNow,
  onSelectProduct,
}) => {
  const [selectedPackId, setSelectedPackId] = useState<string>(
    product.packSizes[0].id
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);
  const [showWaPreview, setShowWaPreview] = useState<boolean>(false);

  const activePack =
    product.packSizes.find((p) => p.id === selectedPackId) ||
    product.packSizes[0];

  const gallery = product.gallery.length > 0
    ? product.gallery
    : [{ url: product.image, caption: product.name }];

  const currentGalleryItem = gallery[activeImageIndex] || gallery[0];

  const directWaMessage = buildDirectProductWhatsAppMessage(
    product,
    activePack.label,
    activePack.demoPrice,
    quantity
  );
  const directWaUrl = createWhatsAppUrl(directWaMessage);

  const handleAddToCartClick = () => {
    onAddToCart(product, activePack.id, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Top Breadcrumb Navigation */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToShop}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#641E24] hover:text-[#401419] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Bihar Zaika Collection</span>
        </button>

        <div className="text-xs text-[#241C19]/65 hidden sm:block">
          <span>{BRAND_INFO.name}</span>
          <span className="mx-1.5" aria-hidden="true">·</span>
          <span>{product.categoryName}</span>
          <span className="mx-1.5" aria-hidden="true">·</span>
          <span className="font-medium text-[#241C19]">{product.name}</span>
        </div>
      </div>

      {/* Main Contiguous Purchase Module Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Large Product Image Gallery (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#F2E7D5] border border-[#641E24]/15">
            <div
              onClick={() => setIsZoomed((z) => !z)}
              className="w-full h-full cursor-zoom-in"
            >
              <ResilientImage
                src={currentGalleryItem.url}
                alt={currentGalleryItem.caption}
                priority
                className="w-full h-full"
                imgClassName={`transition-transform duration-500 ${
                  isZoomed ? 'scale-125' : 'scale-100 hover:scale-105'
                }`}
                fallbackTitle={product.name}
              />
            </div>

            <button
              type="button"
              onClick={() => setIsZoomed((z) => !z)}
              aria-label={isZoomed ? 'Reset image zoom' : 'Zoom product image'}
              className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-[#FFF8EC]/90 backdrop-blur-xs text-[#241C19] text-xs font-medium inline-flex items-center gap-1.5 shadow-xs hover:bg-[#641E24] hover:text-[#FFF8EC] transition-colors"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>{isZoomed ? 'Reset Zoom' : 'Tap to Zoom'}</span>
            </button>
          </div>

          <p className="text-xs text-[#241C19]/70 italic text-center">
            {currentGalleryItem.caption}
          </p>

          {/* Thumbnail Selector Strip */}
          {gallery.length > 1 && (
            <div className="grid grid-cols-3 gap-3">
              {gallery.map((item, idx) => (
                <button
                  key={`${item.url}-${idx}`}
                  type="button"
                  onClick={() => {
                    setActiveImageIndex(idx);
                    setIsZoomed(false);
                  }}
                  aria-label={`View gallery photo ${idx + 1}: ${item.caption}`}
                  className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${
                    activeImageIndex === idx
                      ? 'border-[#641E24] shadow-sm'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <ResilientImage
                    src={item.url}
                    alt={item.caption}
                    className="w-full h-full"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Purchase Module (5 cols) */}
        <div className="lg:col-span-5 bg-[#F2E7D5]/60 border border-[#641E24]/15 rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#641E24]">
              <span>{product.categoryName}</span>
              <span aria-hidden="true">·</span>
              <span>{product.highlightTag}</span>
              <span aria-hidden="true">·</span>
              <span>Demo Product</span>
            </div>

            <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#241C19]">
              {product.name}
            </h1>

            {/* Demo Price Callout */}
            <div className="mt-4 pb-4 border-b border-[#641E24]/12">
              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl font-bold text-[#641E24] tabular-nums">
                  {formatINR(activePack.demoPrice)}
                </span>
                <span className="text-xs font-semibold text-[#401419]">
                  · Demo / Sample Price
                </span>
              </div>
              <p className="mt-1 text-xs text-[#241C19]/70">
                Sample price shown for {activePack.label}. Final pricing will be
                confirmed directly by Bihar Zaika on order confirmation.
              </p>
            </div>
          </div>

          {/* Pack Size Selector */}
          <div>
            <label className="block text-xs font-semibold text-[#241C19] mb-2">
              Select Pack Size:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {product.packSizes.map((pack) => {
                const isSelected = pack.id === activePack.id;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => setSelectedPackId(pack.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-[#641E24] text-[#FFF8EC] border-[#641E24]'
                        : 'bg-[#FFF8EC] text-[#241C19] border-[#641E24]/20 hover:border-[#641E24]'
                    }`}
                  >
                    <span className="block text-xs font-semibold">
                      {pack.label}
                    </span>
                    <span
                      className={`block text-sm font-bold tabular-nums mt-0.5 ${
                        isSelected ? 'text-[#D99B36]' : 'text-[#641E24]'
                      }`}
                    >
                      {formatINR(pack.demoPrice)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-semibold text-[#241C19]">
              Quantity:
            </span>
            <div className="inline-flex items-center rounded-xl border border-[#641E24]/25 bg-[#FFF8EC]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-10 flex items-center justify-center text-[#241C19] hover:text-[#641E24]"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span
                data-testid="pdp-quantity-value"
                className="w-12 text-center text-base font-bold tabular-nums text-[#241C19]"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-10 h-10 flex items-center justify-center text-[#241C19] hover:text-[#641E24]"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="text-right">
              <span className="block text-xs text-[#241C19]/65">
                Line Subtotal (Demo)
              </span>
              <span className="text-lg font-bold text-[#641E24] tabular-nums">
                {formatINR(activePack.demoPrice * quantity)}
              </span>
            </div>
          </div>

          {/* Action Buttons: Add to Cart, Buy Now, WhatsApp Order */}
          <div className="space-y-3 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleAddToCartClick}
                className="w-full py-3.5 px-4 rounded-xl bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4 text-[#D99B36]" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#D99B36]" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onBuyNow(product, activePack.id, quantity)}
                className="w-full py-3.5 px-4 rounded-xl bg-[#D99B36] text-[#241C19] hover:bg-[#c58827] font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Buy Now</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowWaPreview((prev) => !prev)}
              className="w-full py-3 px-4 rounded-xl bg-[#FFF8EC] border border-[#641E24]/30 text-[#401419] hover:bg-[#641E24]/10 font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#641E24]" />
              <span>WhatsApp Order ({BRAND_INFO.phoneDisplay})</span>
            </button>

            {showWaPreview && (
              <div className="p-4 rounded-xl bg-[#FFF8EC] border border-[#641E24]/25 space-y-3">
                <p className="text-xs font-semibold text-[#641E24]">
                  Ready to send your order enquiry to Bihar Zaika on WhatsApp:
                </p>
                <pre className="text-xs bg-[#F2E7D5]/60 p-3 rounded-lg whitespace-pre-wrap font-sans text-[#241C19]/85">
                  {directWaMessage}
                </pre>
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#D99B36]" />
                  <span>Open WhatsApp & Send Order Enquiry</span>
                </a>
              </div>
            )}
          </div>

          {/* Product Description & Cultural Notes */}
          <div className="space-y-4 pt-4 border-t border-[#641E24]/12 text-sm text-[#241C19]/85 leading-relaxed">
            <div>
              <h2 className="font-serif-display text-xl font-bold text-[#241C19] mb-1">
                Product Description
              </h2>
              <p>{product.fullDescription}</p>
            </div>

            <div>
              <h3 className="font-serif-display text-lg font-bold text-[#241C19] mb-1">
                Cultural Heritage & Serving Notes
              </h3>
              <p>{product.culturalContext}</p>
              <p className="mt-1.5 text-[#641E24] font-medium">
                Serving Note: {product.servingNotes}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FFF8EC] border border-[#641E24]/15 flex items-start gap-2.5 text-xs text-[#241C19]/75">
              <Info className="w-4 h-4 text-[#641E24] shrink-0 mt-0.5" />
              <p>
                <strong>Demo Product Information Notice:</strong> Displayed
                pricing, pack weights, and availability are sample preview
                details. Please confirm final product specifications directly
                with Bihar Zaika ({BRAND_INFO.phoneDisplay}).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Traditional Delicacies */}
      {relatedProducts.length > 0 && (
        <div className="mt-16 pt-12 border-t border-[#641E24]/12">
          <div className="flex items-end justify-between mb-6">
            <div>
              <span className="text-xs font-semibold text-[#641E24] tracking-wide">
                Explore More From Bihar Zaika
              </span>
              <h2 className="font-serif-display text-3xl font-bold text-[#241C19] mt-1">
                Pair With Other Traditional Specialities
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.slice(0, 3).map((rel) => (
              <div
                key={rel.id}
                onClick={() => {
                  onSelectProduct(rel);
                  setSelectedPackId(rel.packSizes[0].id);
                  setActiveImageIndex(0);
                  setQuantity(1);
                }}
                className="cursor-pointer group bg-[#FFF8EC] border border-[#641E24]/15 rounded-2xl p-4 flex items-center gap-4 hover:border-[#641E24]/40 transition-all"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
                  <ResilientImage
                    src={rel.image}
                    alt={rel.name}
                    className="w-full h-full"
                  />
                </div>
                <div>
                  <span className="text-xs text-[#641E24] font-medium">
                    {rel.categoryName}
                  </span>
                  <h3 className="font-serif-display text-xl font-bold text-[#241C19] group-hover:text-[#641E24]">
                    {rel.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#641E24] mt-1 tabular-nums">
                    From {formatINR(rel.packSizes[0].demoPrice)} · Demo Price
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

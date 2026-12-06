import React, { useState } from 'react';
import { X, Minus, Plus, ShoppingBag, ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND_INFO, Product } from '../data/products';
import {
  buildDirectProductWhatsAppMessage,
  createWhatsAppUrl,
  formatINR,
} from '../utils/commerce';
import { ResilientImage } from './ResilientImage';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, packSizeId: string, quantity: number) => void;
  onOpenFullDetails: (product: Product) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onOpenFullDetails,
}) => {
  const [selectedPackId, setSelectedPackId] = useState<string>(
    product?.packSizes[0].id || ''
  );
  const [quantity, setQuantity] = useState<number>(1);

  if (!product) return null;

  const activePack =
    product.packSizes.find((p) => p.id === selectedPackId) ||
    product.packSizes[0];

  const directWaUrl = createWhatsAppUrl(
    buildDirectProductWhatsAppMessage(
      product,
      activePack.label,
      activePack.demoPrice,
      quantity
    )
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view for ${product.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241C19]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FFF8EC] border border-[#641E24]/20 rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view modal"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#FFF8EC]/90 text-[#241C19] hover:bg-[#641E24] hover:text-[#FFF8EC] flex items-center justify-center transition-colors shadow-xs"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Image Column */}
        <div className="aspect-[4/3] md:aspect-auto md:h-full bg-[#F2E7D5]">
          <ResilientImage
            src={product.image}
            alt={product.name}
            className="w-full h-full"
            fallbackTitle={product.name}
          />
        </div>

        {/* Right Details Column */}
        <div className="p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#641E24]">
              <span>{product.categoryName}</span>
              <span aria-hidden="true">·</span>
              <span>{product.highlightTag}</span>
            </div>

            <h2 className="mt-1 font-serif-display text-3xl font-bold text-[#241C19]">
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-[#641E24] tabular-nums">
                {formatINR(activePack.demoPrice)}
              </span>
              <span className="text-xs font-medium text-[#241C19]/70">
                · Sample / Demo Price ({activePack.label})
              </span>
            </div>

            <p className="mt-3 text-sm text-[#241C19]/80 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Pack Size Selection */}
            <div className="mt-4">
              <span className="block text-xs font-semibold text-[#241C19] mb-2">
                Select Pack Size:
              </span>
              <div className="flex flex-wrap gap-2">
                {product.packSizes.map((pack) => (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => setSelectedPackId(pack.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      pack.id === activePack.id
                        ? 'bg-[#641E24] text-[#FFF8EC]'
                        : 'bg-[#F2E7D5] text-[#241C19] hover:bg-[#641E24]/15'
                    }`}
                  >
                    {pack.label} — {formatINR(pack.demoPrice)}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="mt-4 flex items-center gap-4">
              <span className="text-xs font-semibold text-[#241C19]">
                Quantity:
              </span>
              <div className="inline-flex items-center border border-[#641E24]/25 rounded-lg bg-[#F2E7D5]/60">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 flex items-center justify-center text-[#241C19] hover:text-[#641E24]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-9 h-9 flex items-center justify-center text-[#241C19] hover:text-[#641E24]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-[#641E24]/12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, activePack.id, quantity);
                  onClose();
                }}
                className="w-full px-4 py-3 rounded-lg bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 text-[#D99B36]" />
                <span>Add to Cart</span>
              </button>

              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-4 py-3 rounded-lg bg-[#F2E7D5] text-[#401419] hover:bg-[#D99B36]/25 text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#641E24]" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenFullDetails(product);
              }}
              className="w-full py-2 text-xs font-semibold text-[#641E24] hover:text-[#401419] inline-flex items-center justify-center gap-1"
            >
              <span>View Full Product Details & Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <p className="text-[11px] text-[#241C19]/60 text-center">
              {BRAND_INFO.demoDisclaimer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

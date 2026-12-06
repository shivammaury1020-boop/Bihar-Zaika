import React from 'react';
import {
  X,
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '../data/products';
import {
  CartItem,
  CartTotals,
  DEMO_FREE_DELIVERY_THRESHOLD,
  formatINR,
} from '../utils/commerce';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  totals: CartTotals;
  onUpdateQuantity: (cartItemId: string, nextQuantity: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onProceedToCheckout: () => void;
  onContinueShopping: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  totals,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onContinueShopping,
}) => {
  if (!isOpen) return null;

  const amountToFreeDelivery = Math.max(
    0,
    DEMO_FREE_DELIVERY_THRESHOLD - totals.subtotal
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      className="fixed inset-0 z-50 flex justify-end bg-[#241C19]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FFF8EC] h-full shadow-2xl border-l border-[#641E24]/20 flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Drawer Header */}
        <div className="p-5 border-b border-[#641E24]/15 flex items-center justify-between bg-[#F2E7D5]/60">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#641E24]" />
            <h2 className="font-serif-display text-2xl font-bold text-[#241C19]">
              Your Shopping Cart
            </h2>
            <span className="text-xs font-semibold text-[#641E24] tabular-nums">
              ({totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'})
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#241C19] hover:bg-[#641E24] hover:text-[#FFF8EC] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress Bar (Demo Config) */}
        {cart.length > 0 && (
          <div className="px-5 py-2.5 bg-[#401419] text-[#FFF8EC] text-xs flex items-center justify-between">
            {amountToFreeDelivery > 0 ? (
              <span>
                Add <strong>{formatINR(amountToFreeDelivery)}</strong> more for
                Free Demo Delivery
              </span>
            ) : (
              <span className="text-[#D99B36] font-semibold inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Eligible for Free Demo Delivery!
              </span>
            )}
            <span className="text-[11px] text-[#F2E7D5]/75">Demo Config</span>
          </div>
        )}

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#F2E7D5] flex items-center justify-center text-[#641E24] mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-serif-display text-2xl font-bold text-[#241C19]">
                Your Cart is Empty
              </h3>
              <p className="mt-2 text-sm text-[#241C19]/70 max-w-xs">
                Explore authentic Desi Ghee Thekua, flaky Mathari, Sattu Drink,
                and festive hampers from Bihar Zaika.
              </p>
              <button
                type="button"
                onClick={onContinueShopping}
                className="mt-6 px-6 py-3 rounded-xl bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] text-sm font-semibold transition-colors"
              >
                Explore Products
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartItemId}
                className="p-3.5 rounded-xl bg-[#F2E7D5]/55 border border-[#641E24]/15 flex gap-3.5 items-center"
              >
                <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-[#F2E7D5]">
                  <ResilientImage
                    src={item.image}
                    alt={item.productName}
                    className="w-full h-full"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-serif-display text-lg font-bold text-[#241C19] truncate">
                        {item.productName}
                      </h3>
                      <p className="text-xs text-[#641E24] font-medium">
                        {item.packSizeLabel} · {formatINR(item.unitDemoPrice)}{' '}
                        (Demo)
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.cartItemId)}
                      aria-label={`Remove ${item.productName} (${item.packSizeLabel}) from cart`}
                      className="p-1.5 text-[#241C19]/60 hover:text-[#641E24] transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-lg border border-[#641E24]/20 bg-[#FFF8EC]">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(item.cartItemId, item.quantity - 1)
                        }
                        aria-label={`Decrease quantity of ${item.productName}`}
                        className="w-7 h-7 flex items-center justify-center text-[#241C19] hover:text-[#641E24]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(item.cartItemId, item.quantity + 1)
                        }
                        aria-label={`Increase quantity of ${item.productName}`}
                        className="w-7 h-7 flex items-center justify-center text-[#241C19] hover:text-[#641E24]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-sm font-bold text-[#641E24] tabular-nums">
                      {formatINR(item.unitDemoPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Footer Summary */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-[#641E24]/15 bg-[#F2E7D5]/70 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#241C19]/80">
                <span>Subtotal (Demo Prices)</span>
                <span className="font-semibold tabular-nums">
                  {formatINR(totals.subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#241C19]/80">
                <span>Delivery Charges (Demo Config)</span>
                <span className="font-semibold tabular-nums">
                  {totals.demoDeliveryCharge === 0
                    ? 'FREE'
                    : formatINR(totals.demoDeliveryCharge)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#641E24]/15 flex justify-between items-baseline text-base font-bold text-[#641E24]">
                <span>Estimated Total (Demo)</span>
                <span
                  data-testid="cart-final-total"
                  className="text-xl tabular-nums"
                >
                  {formatINR(totals.finalTotal)}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={onProceedToCheckout}
                className="w-full py-3.5 px-4 rounded-xl bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#D99B36]" />
              </button>

              <button
                type="button"
                onClick={onContinueShopping}
                className="w-full py-2.5 px-4 rounded-xl bg-[#FFF8EC] border border-[#641E24]/20 text-[#241C19] hover:bg-[#F2E7D5] font-medium text-xs transition-colors"
              >
                Continue Shopping
              </button>
            </div>

            <p className="text-[11px] text-[#241C19]/65 text-center">
              {BRAND_INFO.demoDisclaimer}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

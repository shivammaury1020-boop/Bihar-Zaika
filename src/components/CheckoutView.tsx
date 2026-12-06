import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Lock,
  MessageCircle,
  ShieldAlert,
  ShoppingBag,
} from 'lucide-react';
import { BRAND_INFO } from '../data/products';
import {
  buildWhatsAppOrderMessage,
  CartItem,
  CartTotals,
  createWhatsAppUrl,
  CustomerCheckoutInfo,
  formatINR,
  validateCheckoutForm,
} from '../utils/commerce';
import { ResilientImage } from './ResilientImage';

interface CheckoutViewProps {
  cart: CartItem[];
  totals: CartTotals;
  savedCustomerInfo: CustomerCheckoutInfo;
  onSaveCustomerInfo: (info: CustomerCheckoutInfo) => void;
  onRecordOrderEnquiry: (summaryText: string, totalAmount: number) => void;
  onBackToShop: () => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  cart,
  totals,
  savedCustomerInfo,
  onSaveCustomerInfo,
  onRecordOrderEnquiry,
  onBackToShop,
}) => {
  const [formData, setFormData] = useState<CustomerCheckoutInfo>(
    savedCustomerInfo
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrderText, setConfirmedOrderText] = useState<string | null>(
    null
  );
  const [copied, setCopied] = useState<boolean>(false);

  const handleFieldChange = (
    field: keyof CustomerCheckoutInfo,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSaveCustomerInfo(formData);
    const formattedOrder = buildWhatsAppOrderMessage(cart, totals, formData);
    setConfirmedOrderText(formattedOrder);
    onRecordOrderEnquiry(formattedOrder, totals.finalTotal);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopySummary = async () => {
    if (!confirmedOrderText) return;
    try {
      await navigator.clipboard.writeText(confirmedOrderText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  if (cart.length === 0 && !confirmedOrderText) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-[#F2E7D5] flex items-center justify-center text-[#641E24] mx-auto mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="font-serif-display text-3xl font-bold text-[#241C19]">
          Your Cart is Empty
        </h1>
        <p className="mt-2 text-sm text-[#241C19]/75">
          Add traditional Bihari delicacies to your cart before proceeding to
          checkout.
        </p>
        <button
          type="button"
          onClick={onBackToShop}
          className="mt-6 px-6 py-3 rounded-xl bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] text-sm font-semibold transition-colors"
        >
          Browse Bihar Zaika Shop
        </button>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#641E24] hover:text-[#401419] transition-colors mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </button>
          <h1 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#241C19]">
            Checkout & WhatsApp Order Confirmation
          </h1>
        </div>
        <div className="px-4 py-2.5 rounded-xl bg-[#F2E7D5] border border-[#641E24]/20 text-xs text-[#401419] max-w-md">
          <strong>Demo Storefront Notice:</strong> No real online payments or
          financial credentials are collected. Orders are confirmed directly via
          WhatsApp with Bihar Zaika ({BRAND_INFO.phoneDisplay}).
        </div>
      </div>

      {/* Explicit Post-Confirmation WhatsApp Order Summary State */}
      {confirmedOrderText && (
        <div
          data-testid="whatsapp-order-confirmation-card"
          className="mb-10 p-6 sm:p-8 rounded-2xl bg-[#F2E7D5] border-2 border-[#641E24] shadow-lg space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#641E24]/15 pb-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-7 h-7 text-[#641E24] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#241C19]">
                  Order Summary Prepared for WhatsApp Confirmation
                </h2>
                <p className="text-sm text-[#241C19]/80 mt-0.5">
                  Please review your formatted order summary below and click{' '}
                  <strong>Open WhatsApp to Send Order</strong> to transmit your
                  enquiry to <strong>{BRAND_INFO.phoneDisplay}</strong>.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#FFF8EC] border border-[#641E24]/20 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#641E24]">
                Formatted WhatsApp Order Message ({BRAND_INFO.phoneDisplay})
              </span>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#F2E7D5] hover:bg-[#641E24] hover:text-[#FFF8EC] text-xs font-medium text-[#241C19] transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
              </button>
            </div>
            <pre
              data-testid="whatsapp-formatted-summary"
              className="text-xs sm:text-sm font-sans whitespace-pre-wrap text-[#241C19] leading-relaxed"
            >
              {confirmedOrderText}
            </pre>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <a
              href={createWhatsAppUrl(confirmedOrderText)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="open-whatsapp-order-link"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <MessageCircle className="w-5 h-5 text-[#D99B36]" />
              <span>
                Open WhatsApp to Send Order ({BRAND_INFO.phoneDisplay})
              </span>
            </a>

            <button
              type="button"
              onClick={() => setConfirmedOrderText(null)}
              className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-[#FFF8EC] border border-[#641E24]/25 text-[#241C19] hover:bg-[#FFF8EC]/80 text-sm font-medium transition-colors"
            >
              Edit Customer Details
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Customer Information & Demo Payment Options (7 cols) */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-[#F2E7D5]/55 border border-[#641E24]/15 rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div>
            <h2 className="font-serif-display text-2xl font-bold text-[#241C19]">
              1. Customer & Delivery Information
            </h2>
            <p className="text-xs text-[#241C19]/70 mt-1">
              Enter your contact and delivery details to generate your formatted
              WhatsApp order summary.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="sm:col-span-2">
              <label
                htmlFor="checkout-fullName"
                className="block text-xs font-semibold text-[#241C19] mb-1.5"
              >
                Full Name *
              </label>
              <input
                id="checkout-fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => handleFieldChange('fullName', e.target.value)}
                placeholder="e.g., Aarav Sinha"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF8EC] border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-[#641E24] font-medium">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Mobile Number */}
            <div>
              <label
                htmlFor="checkout-mobileNumber"
                className="block text-xs font-semibold text-[#241C19] mb-1.5"
              >
                Mobile Number (WhatsApp) *
              </label>
              <input
                id="checkout-mobileNumber"
                type="tel"
                required
                value={formData.mobileNumber}
                onChange={(e) =>
                  handleFieldChange('mobileNumber', e.target.value)
                }
                placeholder="e.g., 9876543210"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF8EC] border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
              />
              {errors.mobileNumber && (
                <p className="mt-1 text-xs text-[#641E24] font-medium">
                  {errors.mobileNumber}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="checkout-email"
                className="block text-xs font-semibold text-[#241C19] mb-1.5"
              >
                Email Address *
              </label>
              <input
                id="checkout-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                placeholder="e.g., aarav@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF8EC] border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-[#641E24] font-medium">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Delivery Address */}
            <div className="sm:col-span-2">
              <label
                htmlFor="checkout-deliveryAddress"
                className="block text-xs font-semibold text-[#241C19] mb-1.5"
              >
                Delivery Address (House No., Street, Landmark) *
              </label>
              <textarea
                id="checkout-deliveryAddress"
                rows={2}
                required
                value={formData.deliveryAddress}
                onChange={(e) =>
                  handleFieldChange('deliveryAddress', e.target.value)
                }
                placeholder="e.g., House 42, Boring Road, Near Crossing"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF8EC] border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
              />
              {errors.deliveryAddress && (
                <p className="mt-1 text-xs text-[#641E24] font-medium">
                  {errors.deliveryAddress}
                </p>
              )}
            </div>

            {/* City */}
            <div>
              <label
                htmlFor="checkout-city"
                className="block text-xs font-semibold text-[#241C19] mb-1.5"
              >
                City *
              </label>
              <input
                id="checkout-city"
                type="text"
                required
                value={formData.city}
                onChange={(e) => handleFieldChange('city', e.target.value)}
                placeholder="e.g., Patna"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF8EC] border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
              />
              {errors.city && (
                <p className="mt-1 text-xs text-[#641E24] font-medium">
                  {errors.city}
                </p>
              )}
            </div>

            {/* State */}
            <div>
              <label
                htmlFor="checkout-state"
                className="block text-xs font-semibold text-[#241C19] mb-1.5"
              >
                State *
              </label>
              <input
                id="checkout-state"
                type="text"
                required
                value={formData.state}
                onChange={(e) => handleFieldChange('state', e.target.value)}
                placeholder="e.g., Bihar"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF8EC] border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
              />
              {errors.state && (
                <p className="mt-1 text-xs text-[#641E24] font-medium">
                  {errors.state}
                </p>
              )}
            </div>

            {/* PIN Code */}
            <div>
              <label
                htmlFor="checkout-pinCode"
                className="block text-xs font-semibold text-[#241C19] mb-1.5"
              >
                PIN Code (6 digits) *
              </label>
              <input
                id="checkout-pinCode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                value={formData.pinCode}
                onChange={(e) => handleFieldChange('pinCode', e.target.value)}
                placeholder="e.g., 800001"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF8EC] border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
              />
              {errors.pinCode && (
                <p className="mt-1 text-xs text-[#641E24] font-medium">
                  {errors.pinCode}
                </p>
              )}
            </div>

            {/* Optional Order Notes */}
            <div>
              <label
                htmlFor="checkout-orderNotes"
                className="block text-xs font-semibold text-[#241C19] mb-1.5"
              >
                Special Note / Gift Message (Optional)
              </label>
              <input
                id="checkout-orderNotes"
                type="text"
                value={formData.orderNotes || ''}
                onChange={(e) =>
                  handleFieldChange('orderNotes', e.target.value)
                }
                placeholder="e.g., Festive gift box preference"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF8EC] border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
              />
            </div>
          </div>

          {/* 2. Demo Payment Options */}
          <div className="pt-4 border-t border-[#641E24]/15 space-y-4">
            <div>
              <h2 className="font-serif-display text-2xl font-bold text-[#241C19]">
                2. Payment Preference (Demo Configuration)
              </h2>
              <p className="text-xs text-[#241C19]/70 mt-1">
                No payment credentials are requested on this page. Select your
                preferred option to include in your WhatsApp order enquiry.
              </p>
            </div>

            <div className="space-y-3">
              {/* Option 1: Cash on Delivery */}
              <label
                className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                  formData.paymentMethod === 'cod'
                    ? 'bg-[#FFF8EC] border-[#641E24] ring-1 ring-[#641E24]'
                    : 'bg-[#FFF8EC]/60 border-[#641E24]/20 hover:border-[#641E24]/50'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={formData.paymentMethod === 'cod'}
                  onChange={() => handleFieldChange('paymentMethod', 'cod')}
                  className="mt-1 accent-[#641E24]"
                />
                <div>
                  <span className="block text-sm font-bold text-[#241C19]">
                    Cash on Delivery (Subject to business confirmation)
                  </span>
                  <span className="block text-xs text-[#241C19]/70 mt-0.5">
                    Request Cash on Delivery when confirming your order on
                    WhatsApp with Bihar Zaika.
                  </span>
                </div>
              </label>

              {/* Option 2: UPI Demo Interface Only */}
              <label
                className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                  formData.paymentMethod === 'upi_demo'
                    ? 'bg-[#FFF8EC] border-[#641E24] ring-1 ring-[#641E24]'
                    : 'bg-[#FFF8EC]/60 border-[#641E24]/20 hover:border-[#641E24]/50'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="upi_demo"
                  checked={formData.paymentMethod === 'upi_demo'}
                  onChange={() =>
                    handleFieldChange('paymentMethod', 'upi_demo')
                  }
                  className="mt-1 accent-[#641E24]"
                />
                <div>
                  <span className="block text-sm font-bold text-[#241C19]">
                    UPI (Demo Interface Only)
                  </span>
                  <span className="block text-xs text-[#241C19]/70 mt-0.5">
                    Indicate preference for UPI payment. Official UPI QR/ID will
                    be shared directly by Bihar Zaika on WhatsApp after checking
                    stock and final total.
                  </span>
                </div>
              </label>

              {/* Option 3: Online Payment (Disabled) */}
              <div
                aria-disabled="true"
                className="flex items-start gap-3 p-4 rounded-xl border border-[#641E24]/15 bg-[#F2E7D5]/40 opacity-65 cursor-not-allowed"
              >
                <input
                  type="radio"
                  disabled
                  className="mt-1"
                  aria-label="Online Payment (disabled until real gateway integration)"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#241C19]">
                      Online Payment Gateway (Cards / NetBanking)
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#641E24]">
                      <Lock className="w-3.5 h-3.5" />
                      Disabled in Demo
                    </span>
                  </div>
                  <span className="block text-xs text-[#241C19]/70 mt-0.5">
                    Disabled until real payment gateway integration is enabled
                    by the business owner.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-4 px-6 rounded-xl bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] font-semibold text-base transition-colors inline-flex items-center justify-center gap-2 shadow-md"
            >
              <MessageCircle className="w-5 h-5 text-[#D99B36]" />
              <span>Confirm & Prepare WhatsApp Order Summary</span>
            </button>
          </div>
        </form>

        {/* Right Column: Order Summary Card (5 cols) */}
        <aside className="lg:col-span-5 bg-[#FFF8EC] border border-[#641E24]/20 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-[#641E24]/12 pb-4">
            <h2 className="font-serif-display text-2xl font-bold text-[#241C19]">
              Order Summary
            </h2>
            <span className="text-xs font-semibold text-[#641E24] tabular-nums">
              {totals.itemCount} {totals.itemCount === 1 ? 'Item' : 'Items'}
            </span>
          </div>

          {/* Itemized List */}
          <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div
                key={item.cartItemId}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-[#F2E7D5]">
                    <ResilientImage
                      src={item.image}
                      alt={item.productName}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif-display text-base font-bold text-[#241C19] truncate">
                      {item.productName}
                    </h3>
                    <p className="text-xs text-[#241C19]/70">
                      {item.packSizeLabel} × {item.quantity}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="block text-sm font-bold text-[#641E24] tabular-nums">
                    {formatINR(item.unitDemoPrice * item.quantity)}
                  </span>
                  <span className="block text-[10px] text-[#241C19]/60">
                    Demo Price
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Totals Calculation */}
          <div className="pt-4 border-t border-[#641E24]/15 space-y-2.5 text-sm">
            <div className="flex justify-between text-[#241C19]/80">
              <span>Subtotal (Sample / Demo Prices)</span>
              <span className="font-semibold tabular-nums">
                {formatINR(totals.subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-[#241C19]/80">
              <span>Delivery Charges (Demo Configuration)</span>
              <span className="font-semibold tabular-nums">
                {totals.demoDeliveryCharge === 0
                  ? 'FREE (Demo)'
                  : formatINR(totals.demoDeliveryCharge)}
              </span>
            </div>
            <div className="pt-3 border-t border-[#641E24]/15 flex justify-between items-baseline">
              <div>
                <span className="block text-base font-bold text-[#241C19]">
                  Final Total (Demo)
                </span>
                <span className="block text-xs text-[#241C19]/65">
                  Subject to confirmation by Bihar Zaika
                </span>
              </div>
              <span
                data-testid="checkout-final-total"
                className="text-2xl font-bold text-[#641E24] tabular-nums"
              >
                {formatINR(totals.finalTotal)}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F2E7D5]/70 border border-[#641E24]/15 flex items-start gap-2.5 text-xs text-[#241C19]/80">
            <ShieldAlert className="w-4 h-4 text-[#641E24] shrink-0 mt-0.5" />
            <p>
              <strong>Transparent Demo Checkout:</strong> Clicking confirm
              prepares a formatted order message for WhatsApp{' '}
              <strong>{BRAND_INFO.phoneDisplay}</strong>. No money is charged on
              this website.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Copy,
  MessageCircle,
  PackageCheck,
} from 'lucide-react';
import { BRAND_INFO, PRODUCTS } from '../data/products';
import {
  buildWholesaleWhatsAppMessage,
  createWhatsAppUrl,
  WholesaleEnquiryInfo,
} from '../utils/commerce';

export const WholesaleSection: React.FC = () => {
  const [formData, setFormData] = useState<WholesaleEnquiryInfo>({
    businessName: '',
    contactPerson: '',
    mobileNumber: '',
    email: '',
    productInterest: 'Desi Ghee Thekua & Festival Gift Hampers',
    estimatedQuantity: '',
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const handleChange = (
    field: keyof WholesaleEnquiryInfo,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.businessName.trim() ||
      !formData.contactPerson.trim() ||
      !formData.mobileNumber.trim() ||
      !formData.email.trim() ||
      !formData.estimatedQuantity.trim()
    ) {
      setErrorMsg(
        'Please complete Business Name, Contact Person, Mobile Number, Email, and Estimated Quantity.'
      );
      return;
    }

    const msg = buildWholesaleWhatsAppMessage(formData);
    setPreparedMessage(msg);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="wholesale-section"
      className="py-16 sm:py-24 bg-[#401419] text-[#FFF8EC] royal-jharokha-bg border-y border-[#D99B36]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: B2B Narrative (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#D99B36] uppercase">
              <Building2 className="w-4 h-4" />
              <span>B2B · Corporate & Retail Enquiries</span>
            </div>

            <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#FFF8EC] leading-tight">
              Looking for Bulk Orders?
            </h2>

            <p className="text-base sm:text-lg text-[#F2E7D5]/90 leading-relaxed">
              Connect with Bihar Zaika for wholesale and bulk product enquiries.
              Whether you are planning festive gifting for Diwali and Chhath
              Puja, family wedding celebrations, or retail distribution, share
              your requirements directly with our team.
            </p>

            <div className="space-y-4 pt-4 border-t border-[#D99B36]/20 text-sm text-[#F2E7D5]/85">
              <div className="flex items-start gap-3">
                <PackageCheck className="w-5 h-5 text-[#D99B36] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-[#FFF8EC]">
                    Custom Festive & Corporate Hampers
                  </h3>
                  <p className="text-xs text-[#F2E7D5]/75 mt-0.5">
                    Tailored combinations of Desi Ghee Thekua, Mathari, Petha,
                    and traditional Bihari snacks for bulk gifting.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-[#D99B36] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-[#FFF8EC]">
                    Direct WhatsApp Coordination ({BRAND_INFO.phoneDisplay})
                  </h3>
                  <p className="text-xs text-[#F2E7D5]/75 mt-0.5">
                    Discuss pack sizes, customization options, and confirmed
                    wholesale quotes directly with Bihar Zaika.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Wholesale Enquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#FFF8EC] text-[#241C19] rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#D99B36]/30">
            <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#241C19] mb-1">
              Wholesale & Bulk Order Enquiry
            </h3>
            <p className="text-xs text-[#241C19]/70 mb-6">
              Complete the details below to format and send your business
              enquiry via WhatsApp to {BRAND_INFO.phoneDisplay}.
            </p>

            {preparedMessage ? (
              <div
                data-testid="wholesale-confirmation-box"
                className="p-5 rounded-xl bg-[#F2E7D5] border border-[#641E24]/30 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#641E24] font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Business Enquiry Ready for WhatsApp</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FFF8EC] text-xs font-medium text-[#241C19] hover:bg-[#641E24] hover:text-[#FFF8EC] transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copied ? 'Copied' : 'Copy Text'}</span>
                  </button>
                </div>

                <pre className="p-3 rounded-lg bg-[#FFF8EC] text-xs font-sans whitespace-pre-wrap text-[#241C19]">
                  {preparedMessage}
                </pre>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={createWhatsAppUrl(preparedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#D99B36]" />
                    <span>
                      Open WhatsApp & Send Enquiry ({BRAND_INFO.phoneDisplay})
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreparedMessage(null)}
                    className="py-3 px-4 rounded-xl bg-[#FFF8EC] border border-[#641E24]/25 text-xs font-semibold text-[#241C19]"
                  >
                    Edit Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {errorMsg && (
                  <div className="p-3 rounded-lg bg-[#641E24]/10 border border-[#641E24]/30 text-xs font-semibold text-[#641E24]">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="b2b-businessName"
                      className="block text-xs font-semibold text-[#241C19] mb-1"
                    >
                      Business / Organization Name *
                    </label>
                    <input
                      id="b2b-businessName"
                      type="text"
                      required
                      value={formData.businessName}
                      onChange={(e) =>
                        handleChange('businessName', e.target.value)
                      }
                      placeholder="e.g., Magadh Retail & Gifting"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E7D5]/50 border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="b2b-contactPerson"
                      className="block text-xs font-semibold text-[#241C19] mb-1"
                    >
                      Contact Person *
                    </label>
                    <input
                      id="b2b-contactPerson"
                      type="text"
                      required
                      value={formData.contactPerson}
                      onChange={(e) =>
                        handleChange('contactPerson', e.target.value)
                      }
                      placeholder="e.g., Rajesh Kumar"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E7D5]/50 border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="b2b-mobileNumber"
                      className="block text-xs font-semibold text-[#241C19] mb-1"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="b2b-mobileNumber"
                      type="tel"
                      required
                      value={formData.mobileNumber}
                      onChange={(e) =>
                        handleChange('mobileNumber', e.target.value)
                      }
                      placeholder="e.g., +91 9876543210"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E7D5]/50 border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="b2b-email"
                      className="block text-xs font-semibold text-[#241C19] mb-1"
                    >
                      Email Address *
                    </label>
                    <input
                      id="b2b-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="e.g., procurement@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E7D5]/50 border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="b2b-productInterest"
                      className="block text-xs font-semibold text-[#241C19] mb-1"
                    >
                      Product Interest *
                    </label>
                    <select
                      id="b2b-productInterest"
                      value={formData.productInterest}
                      onChange={(e) =>
                        handleChange('productInterest', e.target.value)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E7D5]/50 border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
                    >
                      <option value="Desi Ghee Thekua & Festival Gift Hampers">
                        Desi Ghee Thekua & Festival Gift Hampers
                      </option>
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                      <option value="Full Product Catalogue Assortment">
                        Full Product Catalogue Assortment
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="b2b-estimatedQuantity"
                      className="block text-xs font-semibold text-[#241C19] mb-1"
                    >
                      Estimated Quantity *
                    </label>
                    <input
                      id="b2b-estimatedQuantity"
                      type="text"
                      required
                      value={formData.estimatedQuantity}
                      onChange={(e) =>
                        handleChange('estimatedQuantity', e.target.value)
                      }
                      placeholder="e.g., 50 Gift Boxes / 25 kg"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E7D5]/50 border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="b2b-message"
                      className="block text-xs font-semibold text-[#241C19] mb-1"
                    >
                      Message / Custom Packaging Requirements
                    </label>
                    <textarea
                      id="b2b-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Share your preferred delivery location, event date, or custom gift hamper notes..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E7D5]/50 border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-[#D99B36]" />
                  <span>Send Business Enquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

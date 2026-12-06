import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  Instagram,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND_INFO } from '../data/products';
import {
  buildContactWhatsAppMessage,
  ContactFormInfo,
  createWhatsAppUrl,
} from '../utils/commerce';

interface ContactViewProps {
  onNavigateWholesale: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({
  onNavigateWholesale,
}) => {
  const [form, setForm] = useState<ContactFormInfo>({
    name: '',
    phone: '',
    email: '',
    subject: 'Product Availability & Order Enquiry',
    message: '',
  });
  const [error, setError] = useState<string>('');
  const [preparedWaMsg, setPreparedWaMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setError('Please enter your Name, Mobile Number, and Message.');
      return;
    }
    setError('');
    setPreparedWaMsg(buildContactWhatsAppMessage(form));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      {/* Page Header */}
      <div className="max-w-2xl">
        <span className="text-xs font-semibold tracking-wider text-[#641E24] uppercase">
          Connect With {BRAND_INFO.name}
        </span>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#241C19] mt-1">
          We’d Love to Hear From You
        </h1>
        <p className="text-sm sm:text-base text-[#241C19]/75 mt-2 leading-relaxed">
          Reach out to {BRAND_INFO.name} ({BRAND_INFO.tagline}) for product
          enquiries, confirmed pricing, festival gift hampers, or wholesale
          partnerships.
        </p>
      </div>

      {/* Main Contact Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Channels & Business Enquiry Card (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#F2E7D5]/70 border border-[#641E24]/15 rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-xs font-semibold text-[#641E24]">
                Official Brand Details
              </span>
              <h2 className="font-serif-display text-3xl font-bold text-[#241C19] mt-0.5">
                {BRAND_INFO.name}
              </h2>
              <p className="text-xs text-[#241C19]/70 mt-1">
                {BRAND_INFO.category} · {BRAND_INFO.tagline}
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[#641E24]/12">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#641E24] text-[#D99B36] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-[#241C19]/70">
                    Contact / WhatsApp Ordering
                  </span>
                  <a
                    href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-bold text-[#641E24] hover:underline tabular-nums"
                  >
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#641E24] text-[#D99B36] flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-[#241C19]/70">
                    Official Instagram
                  </span>
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-bold text-[#641E24] hover:underline"
                  >
                    {BRAND_INFO.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D99B36]" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-[#FFF8EC] border border-[#641E24]/25 text-[#401419] hover:bg-[#641E24] hover:text-[#FFF8EC] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Business Enquiry Section Callout */}
          <div className="bg-[#401419] text-[#FFF8EC] rounded-2xl p-6 sm:p-8 border border-[#D99B36]/30 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D99B36] uppercase">
              <Building2 className="w-4 h-4" />
              <span>Business & Wholesale Enquiries</span>
            </div>
            <h3 className="font-serif-display text-2xl font-bold">
              Partner With Bihar Zaika for Bulk & Festive Gifting
            </h3>
            <p className="text-xs sm:text-sm text-[#F2E7D5]/85 leading-relaxed">
              Need bulk packs of Desi Ghee Thekua, Mathari, Petha, or festive
              gift hampers for corporate events, weddings, or retail shelves?
            </p>
            <button
              type="button"
              onClick={onNavigateWholesale}
              className="w-full py-3 px-4 rounded-xl bg-[#D99B36] text-[#241C19] hover:bg-[#c58827] text-xs sm:text-sm font-semibold transition-colors"
            >
              Open Wholesale & Bulk Enquiry Form
            </button>
          </div>
        </div>

        {/* Right Column: Contact Form (7 cols) */}
        <div className="lg:col-span-7 bg-[#FFF8EC] border border-[#641E24]/20 rounded-2xl p-6 sm:p-8 shadow-sm">
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#241C19] mb-1">
            Send Us a Message
          </h2>
          <p className="text-xs text-[#241C19]/70 mb-6">
            Fill out the form below to prepare a direct message for the Bihar
            Zaika team on WhatsApp ({BRAND_INFO.phoneDisplay}).
          </p>

          {preparedWaMsg ? (
            <div
              data-testid="contact-wa-confirmation"
              className="p-5 rounded-xl bg-[#F2E7D5] border border-[#641E24]/30 space-y-4"
            >
              <div className="flex items-center gap-2 text-[#641E24] font-bold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                <span>Your Message is Ready to Send on WhatsApp</span>
              </div>
              <pre className="p-3.5 rounded-lg bg-[#FFF8EC] text-xs font-sans whitespace-pre-wrap text-[#241C19]">
                {preparedWaMsg}
              </pre>
              <div className="flex flex-wrap gap-3">
                <a
                  href={createWhatsAppUrl(preparedWaMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#D99B36]" />
                  <span>Open WhatsApp ({BRAND_INFO.phoneDisplay})</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreparedWaMsg(null)}
                  className="px-4 py-3 rounded-xl bg-[#FFF8EC] border border-[#641E24]/20 text-xs font-semibold text-[#241C19]"
                >
                  Edit Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div className="p-3 rounded-lg bg-[#641E24]/10 border border-[#641E24]/30 text-xs font-semibold text-[#641E24]">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#241C19] mb-1"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="e.g., Priya Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E7D5]/45 border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold text-[#241C19] mb-1"
                  >
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="e.g., +91 9876543210"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E7D5]/45 border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#241C19] mb-1"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="e.g., priya@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E7D5]/45 border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#241C19] mb-1"
                  >
                    Enquiry Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E7D5]/45 border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
                  >
                    <option value="Product Availability & Order Enquiry">
                      Product Availability & Order Enquiry
                    </option>
                    <option value="Festival Gift Hampers">
                      Festival Gift Hampers
                    </option>
                    <option value="Wholesale & Bulk Order">
                      Wholesale & Bulk Order
                    </option>
                    <option value="General Feedback">General Feedback</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#241C19] mb-1"
                >
                  Your Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="How can Bihar Zaika help you today?"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2E7D5]/45 border border-[#641E24]/25 text-sm text-[#241C19] focus:outline-none focus:border-[#641E24]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-[#D99B36]" />
                <span>Prepare WhatsApp Enquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { X, User, Clock, MessageCircle } from 'lucide-react';
import {
  createWhatsAppUrl,
  CustomerCheckoutInfo,
  formatINR,
} from '../utils/commerce';

export interface SavedOrderEnquiry {
  id: string;
  createdAt: string;
  totalAmount: number;
  summaryText: string;
}

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedCustomerInfo: CustomerCheckoutInfo;
  recentEnquiries: SavedOrderEnquiry[];
  onClearHistory: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  onClose,
  savedCustomerInfo,
  recentEnquiries,
  onClearHistory,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Customer Order Profile and Recent WhatsApp Enquiries"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241C19]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#FFF8EC] border border-[#641E24]/25 rounded-2xl overflow-hidden shadow-2xl p-6 space-y-5 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#641E24]/15 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#641E24] text-[#D99B36] flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif-display text-2xl font-bold text-[#241C19]">
                Customer Profile (Demo Session)
              </h2>
              <p className="text-xs text-[#241C19]/65">
                Saved delivery preferences & recent WhatsApp order summaries
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close customer profile"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#241C19] hover:bg-[#F2E7D5]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Saved Delivery Address Snapshot */}
        <div className="p-4 rounded-xl bg-[#F2E7D5]/60 border border-[#641E24]/15 space-y-1.5 text-xs">
          <span className="font-semibold text-[#641E24] uppercase tracking-wider">
            Saved Checkout Profile (Browser LocalStorage)
          </span>
          {savedCustomerInfo.fullName ? (
            <div className="text-[#241C19] space-y-0.5 pt-1">
              <p className="font-bold text-sm">{savedCustomerInfo.fullName}</p>
              <p>
                {savedCustomerInfo.mobileNumber} · {savedCustomerInfo.email}
              </p>
              <p className="text-[#241C19]/75">
                {savedCustomerInfo.deliveryAddress}, {savedCustomerInfo.city},{' '}
                {savedCustomerInfo.state} - {savedCustomerInfo.pinCode}
              </p>
            </div>
          ) : (
            <p className="text-[#241C19]/70 pt-1">
              No saved delivery address yet. Your details will be saved
              automatically when you prepare an order at Checkout.
            </p>
          )}
        </div>

        {/* Recent WhatsApp Order Enquiries */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-display text-xl font-bold text-[#241C19] inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#641E24]" />
              <span>Recent WhatsApp Order Enquiries</span>
            </h3>
            {recentEnquiries.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="text-xs text-[#641E24] hover:underline font-medium"
              >
                Clear History
              </button>
            )}
          </div>

          {recentEnquiries.length === 0 ? (
            <p className="text-xs text-[#241C19]/70 py-4 text-center bg-[#F2E7D5]/30 rounded-xl">
              You have not generated any WhatsApp order enquiries in this browser
              session yet.
            </p>
          ) : (
            <div className="space-y-2.5">
              {recentEnquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="p-3.5 rounded-xl bg-[#FFF8EC] border border-[#641E24]/20 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs font-bold text-[#241C19]">
                      Enquiry #{enq.id.slice(-5)} ·{' '}
                      <span className="text-[#641E24] tabular-nums">
                        {formatINR(enq.totalAmount)} (Demo)
                      </span>
                    </p>
                    <p className="text-[11px] text-[#241C19]/65">
                      Prepared on {enq.createdAt}
                    </p>
                  </div>
                  <a
                    href={createWhatsAppUrl(enq.summaryText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-[#641E24] text-[#FFF8EC] hover:bg-[#401419] text-xs font-semibold inline-flex items-center gap-1.5 shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#D99B36]" />
                    <span>Resend on WhatsApp</span>
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

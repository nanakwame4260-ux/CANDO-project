import React from 'react';
import {
  MessageCircle,
  Copy,
  AlertCircle,
  ChevronRight,
  ArrowLeft,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl, formatGHC, getProductById, SHORT_PHONE } from '../data/catalog';

export const OrderHandoffPage: React.FC = () => {
  const { pendingOrder, navigate, pushToast } = useStore();

  if (!pendingOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="font-display text-2xl font-extrabold text-on-surface">
          No Pending Order Enquiry Found
        </h1>
        <p className="text-sm text-on-surface-variant mt-2">
          Complete your details at Checkout to generate your CANDO order reference and WhatsApp handoff.
        </p>
        <button
          type="button"
          onClick={() => navigate('/cart')}
          className="mt-5 px-6 py-3 rounded-lg bg-primary text-pure-white font-bold text-sm cursor-pointer"
        >
          Go to Shopping Bag
        </button>
      </div>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pendingOrder.whatsappMessage);
      pushToast('Copied to Clipboard', `Order summary ${pendingOrder.orderRef} ready to paste`, 'success');
    } catch {
      pushToast('Ready to Send', 'Use the green WhatsApp button below to launch directly.', 'info');
    }
  };

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-pure-white border-b border-border-grey/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="text-success-green">1. Shopping Bag</span>
            <ChevronRight className="w-3.5 h-3.5 text-outline" />
            <span className="text-success-green">2. Checkout Details</span>
            <ChevronRight className="w-3.5 h-3.5 text-outline" />
            <span className="text-primary">3. WhatsApp Handoff</span>
          </div>
          <span className="font-mono text-xs font-bold text-primary">
            Ref: {pendingOrder.orderRef}
          </span>
        </div>
      </section>

      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Handoff Controls */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-pure-white rounded-2xl border border-border-grey/80 p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  Order Reference {pendingOrder.orderRef} · Created {pendingOrder.createdAt}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface mt-1">
                  Send Your Order Enquiry to CANDO on WhatsApp
                </h1>
              </div>

              {/* Status Notice */}
              <div className="rounded-xl bg-tertiary-fixed/50 border border-warning-amber/30 p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-warning-amber shrink-0 mt-0.5" />
                <div>
                  <p className="font-display font-bold text-sm text-on-surface">
                    Your Order Has Not Been Confirmed Yet
                  </p>
                  <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                    Tap the green button below to open WhatsApp with your pre-formatted order details, then hit Send so our Accra, Kumasi, Akwatia, or Asanko specialist can verify serial stock and arrange payment.
                  </p>
                </div>
              </div>

              {/* Primary WhatsApp Launch CTA */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(pendingOrder.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-13 px-6 rounded-xl bg-whatsapp-green hover:bg-success-green text-pure-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Continue to WhatsApp ({SHORT_PHONE})</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="h-13 px-5 rounded-xl bg-surface-container-low hover:bg-surface-container-high text-on-surface font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Copy className="w-4 h-4 text-primary" />
                  <span>Copy Summary</span>
                </button>
              </div>

              {/* Live Payload Preview */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-text mb-2">
                  Pre-Formatted Message Payload
                </p>
                <pre className="p-4 rounded-xl bg-surface-container-high text-on-surface font-mono text-xs leading-relaxed whitespace-pre-wrap select-all overflow-x-auto">
                  {pendingOrder.whatsappMessage}
                </pre>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-border-grey/70">
                <button
                  type="button"
                  onClick={() => navigate('/checkout')}
                  className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Edit Checkout Details</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/shop')}
                  className="text-xs font-semibold text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  Continue Browsing Catalog
                </button>
              </div>
            </div>

            {/* What Happens Next */}
            <div className="bg-pure-white rounded-2xl border border-border-grey/80 p-6 space-y-4">
              <h2 className="font-display font-bold text-base text-on-surface">What Happens Next?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-surface-container-low space-y-1">
                  <CheckCircle2 className="w-4 h-4 text-whatsapp-green" />
                  <p className="font-bold text-on-surface">1. Stock &amp; Battery Photo</p>
                  <p className="text-on-surface-variant">We send live photos &amp; battery % on WhatsApp.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-surface-container-low space-y-1">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <p className="font-bold text-on-surface">2. Payment Confirmation</p>
                  <p className="text-on-surface-variant">Complete via MoMo, Bank, or Hub Cash/POS.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-surface-container-low space-y-1">
                  <MapPin className="w-4 h-4 text-primary" />
                  <p className="font-bold text-on-surface">3. Dispatch or Collection</p>
                  <p className="text-on-surface-variant">Accra rider or Circle/East Legon/Kumasi/Akwatia/Asanko pickup.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sticky Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-pure-white rounded-2xl border border-border-grey/80 p-6 shadow-sm space-y-4">
            <h2 className="font-display font-bold text-lg text-on-surface">
              Summary for {pendingOrder.fullName}
            </h2>
            <div className="text-xs text-on-surface-variant space-y-1 bg-surface-container-low p-3.5 rounded-xl">
              <p>
                <strong className="text-on-surface">Phone:</strong> +233 {pendingOrder.phone}
              </p>
              <p>
                <strong className="text-on-surface">Fulfillment:</strong>{' '}
                {pendingOrder.fulfillmentMethod === 'delivery'
                  ? `${pendingOrder.region} (${pendingOrder.cityArea})`
                  : pendingOrder.pickupHub}
              </p>
              <p>
                <strong className="text-on-surface">Payment:</strong> {pendingOrder.paymentMethod}
              </p>
            </div>

            <div className="divide-y divide-border-grey/70">
              {pendingOrder.items.map((item) => {
                const prod = getProductById(item.productId);
                return (
                  <div key={item.key} className="py-2.5 flex justify-between gap-3 text-sm">
                    <div>
                      <p className="font-semibold text-on-surface">{prod.name}</p>
                      <p className="text-xs text-muted-text">
                        {item.storage} · {item.condition} · x{item.quantity}
                      </p>
                    </div>
                    <span className="font-bold tabular-nums shrink-0">
                      {formatGHC(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-border-grey flex justify-between items-baseline">
              <span className="font-display font-bold text-on-surface">Estimated Total</span>
              <span className="font-display text-2xl font-extrabold text-primary tabular-nums">
                {formatGHC(pendingOrder.estimatedTotal)}
              </span>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

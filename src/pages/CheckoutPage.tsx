import React, { useState } from 'react';
import {
  ChevronRight,
  Truck,
  Store,
  ShieldCheck,
  MessageCircle,
  Lock,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatGHC, getProductById } from '../data/catalog';
import { SafeImage } from '../components/SafeImage';

const GHANA_REGIONS = [
  'Greater Accra Region',
  'Ashanti Region (Kumasi)',
  'Eastern Region (Akwatia / Koforidua)',
  'Western / Ashanti Corridor (Asanko / Takoradi)',
  'Western Region (Takoradi)',
  'Central Region (Cape Coast)',
  'Northern Region (Tamale)',
  'Bono Region (Sunyani)',
  'Volta Region (Ho)',
];

const PICKUP_HUBS = [
  'Accra — Circle Mall Dispatch Hub',
  'Accra — East Legon Lounge & Pickup',
  'Kumasi — Adum Tech Commercial Center',
  'Akwatia — Town Center Pickup Hub',
  'Asanko — CANDO Pickup & Inspection Desk',
];

const PAYMENT_OPTIONS = [
  { id: 'MTN Mobile Money (MoMo)', desc: 'Pay after live stock & serial confirmation' },
  { id: 'Telecel Cash / AT Money', desc: 'Instant mobile wallet transfer on confirmation' },
  { id: 'Bank Instant Transfer', desc: 'Fidelity, Ecobank, GCB, Stanbic, or Absa' },
  { id: 'Pay on Hub Collection', desc: 'Inspect device in person, pay via MoMo/Cash/POS' },
  { id: 'Discuss Installments on WhatsApp', desc: 'Explore 2–6 month split options' },
];

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    promoCode,
    promoDiscount,
    setPendingOrder,
    navigate,
    pushToast,
  } = useStore();

  const [fullName, setFullName] = useState('Kwame Boateng');
  const [phone, setPhone] = useState('024 456 7890');
  const [email, setEmail] = useState('');
  const [fulfillmentMethod, setFulfillmentMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [region, setRegion] = useState('Greater Accra Region');
  const [cityArea, setCityArea] = useState('East Legon, Accra');
  const [streetAddress, setStreetAddress] = useState('Boundary Road, near A&C Mall');
  const [landmark, setLandmark] = useState('Opposite Shell Station');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [pickupHub, setPickupHub] = useState(PICKUP_HUBS[1]);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_OPTIONS[0].id);

  const estimatedTotal = Math.max(0, cartSubtotal - promoDiscount);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      pushToast('Shopping Bag Empty', 'Add at least one product before checkout.', 'warning');
      navigate('/shop');
      return;
    }

    const orderRef = `#CD-${Math.floor(1000 + Math.random() * 9000)}`;
    const lines = [
      `*CANDO GHANA — ORDER ENQUIRY (${orderRef})*`,
      '========================================',
      ...cart.map((item, idx) => {
        const prod = getProductById(item.productId);
        return `${idx + 1}. *${prod.name}* (${item.storage} · ${item.condition} · ${item.color}) x${
          item.quantity
        } = ${formatGHC(item.unitPrice * item.quantity)}`;
      }),
      '========================================',
      `Subtotal: ${formatGHC(cartSubtotal)}`,
      promoDiscount > 0 ? `Promo (${promoCode}): -${formatGHC(promoDiscount)}` : null,
      `*Estimated Total:* ${formatGHC(estimatedTotal)}`,
      '----------------------------------------',
      `👤 *Customer:* ${fullName}`,
      `📞 *Phone / WhatsApp:* +233 ${phone}`,
      email ? `✉️ *Email:* ${email}` : null,
      fulfillmentMethod === 'delivery'
        ? `🚚 *Delivery:* ${region} — ${cityArea}\n📍 *Address:* ${streetAddress} (Landmark: ${
            landmark || 'N/A'
          })`
        : `🏬 *Hub Self-Collection:* ${pickupHub}`,
      deliveryNotes ? `📝 *Notes:* ${deliveryNotes}` : null,
      `💳 *Preferred Payment:* ${paymentMethod}`,
      '----------------------------------------',
      '_Sent from cando.com.gh checkout — awaiting stock & serial check._',
    ]
      .filter(Boolean)
      .join('\n');

    setPendingOrder({
      orderRef,
      createdAt: new Date().toLocaleTimeString('en-GH', { hour: '2-digit', minute: '2-digit' }),
      fullName,
      phone,
      email,
      fulfillmentMethod,
      region,
      cityArea,
      streetAddress,
      landmark,
      deliveryNotes,
      pickupHub,
      paymentMethod,
      promoCode,
      promoDiscount,
      items: cart,
      subtotal: cartSubtotal,
      estimatedTotal,
      whatsappMessage: lines,
    });

    navigate('/order-handoff');
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="font-display text-2xl font-extrabold text-on-surface">
          Your Shopping Bag is Empty
        </h1>
        <p className="text-sm text-on-surface-variant mt-2">
          Add an iPhone, MacBook, or accessory first before proceeding to Checkout.
        </p>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="mt-5 px-6 py-3 rounded-lg bg-primary text-pure-white font-bold text-sm cursor-pointer"
        >
          Browse Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full">
      {/* Header Progress Tracker */}
      <section className="w-full bg-pure-white border-b border-border-grey/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <nav className="flex items-center gap-1.5 text-xs font-medium text-muted-text">
            <button type="button" onClick={() => navigate('/')} className="hover:text-primary cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <button type="button" onClick={() => navigate('/cart')} className="hover:text-primary cursor-pointer">
              Shopping Bag
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-on-surface font-semibold">Checkout</span>
          </nav>

          <div className="flex items-center gap-3 text-xs font-bold">
            <button type="button" onClick={() => navigate('/cart')} className="text-success-green cursor-pointer">
              1. Shopping Bag
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-outline" />
            <span className="text-primary">2. Checkout Details</span>
            <ChevronRight className="w-3.5 h-3.5 text-outline" />
            <span className="text-muted-text">3. WhatsApp Handoff</span>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 lg:py-12">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface mb-6">
          Checkout &amp; WhatsApp Order Enquiry
        </h1>

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Sections */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* 1. Contact Details */}
            <div className="bg-pure-white rounded-2xl border border-border-grey/80 p-5 sm:p-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-primary text-pure-white text-xs font-bold flex items-center justify-center">
                  1
                </span>
                <h2 className="font-display font-bold text-lg text-on-surface">Contact Details</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1.5">
                    Full Name <span className="text-error">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1.5">
                    Phone / WhatsApp (+233) <span className="text-error">*</span>
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="024 456 7890"
                    className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <p className="text-[11px] text-muted-text mt-1">MTN, Telecel &amp; AT accepted</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface mb-1.5">
                  Email Address <span className="text-muted-text font-normal">(Optional)</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="For digital invoice copy"
                  className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* 2. Delivery vs Hub Pickup */}
            <div className="bg-pure-white rounded-2xl border border-border-grey/80 p-5 sm:p-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-primary text-pure-white text-xs font-bold flex items-center justify-center">
                  2
                </span>
                <h2 className="font-display font-bold text-lg text-on-surface">
                  Delivery or Hub Collection
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFulfillmentMethod('delivery')}
                  className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                    fulfillmentMethod === 'delivery'
                      ? 'border-primary bg-primary-fixed/35 ring-1 ring-primary'
                      : 'border-border-grey bg-surface-container-low/60'
                  }`}
                >
                  <Truck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-bold text-sm text-on-surface">Direct Courier Delivery</p>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      Same-day Accra · Next-day nationwide
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFulfillmentMethod('pickup')}
                  className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                    fulfillmentMethod === 'pickup'
                      ? 'border-primary bg-primary-fixed/35 ring-1 ring-primary'
                      : 'border-border-grey bg-surface-container-low/60'
                  }`}
                >
                  <Store className="w-5 h-5 text-success-green shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-bold text-sm text-on-surface">Hub Self-Collection</p>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      Inspect &amp; pay at Accra, Kumasi, Akwatia or Asanko
                    </p>
                  </div>
                </button>
              </div>

              {fulfillmentMethod === 'delivery' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-on-surface mb-1.5">Region</label>
                    <select
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      {GHANA_REGIONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface mb-1.5">City / Area</label>
                    <input
                      required
                      type="text"
                      value={cityArea}
                      onChange={(e) => setCityArea(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-on-surface mb-1.5">
                      Street / Digital Address (GhanaPost GPS)
                    </label>
                    <input
                      required
                      type="text"
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface mb-1.5">Nearest Landmark</label>
                    <input
                      type="text"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface mb-1.5">
                      Rider Notes (Optional)
                    </label>
                    <input
                      type="text"
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      placeholder="Preferred delivery time"
                      className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5 pt-1">
                  <label className="block text-xs font-bold text-on-surface">Select Pickup Hub</label>
                  {PICKUP_HUBS.map((h) => (
                    <label
                      key={h}
                      className="flex items-center gap-3 p-3.5 rounded-xl bg-surface-container-low text-sm font-semibold text-on-surface cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="pickupHub"
                        checked={pickupHub === h}
                        onChange={() => setPickupHub(h)}
                        className="accent-primary"
                      />
                      <span>{h}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Payment Preference */}
            <div className="bg-pure-white rounded-2xl border border-border-grey/80 p-5 sm:p-7 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-primary text-pure-white text-xs font-bold flex items-center justify-center">
                    3
                  </span>
                  <h2 className="font-display font-bold text-lg text-on-surface">
                    Payment Preference
                  </h2>
                </div>
                <span className="text-xs font-semibold text-success-green flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" />
                  <span>No Card or PIN Required</span>
                </span>
              </div>

              <div className="space-y-2.5">
                {PAYMENT_OPTIONS.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === opt.id
                        ? 'border-primary bg-primary-fixed/30'
                        : 'border-border-grey/60 bg-surface-container-low/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === opt.id}
                      onChange={() => setPaymentMethod(opt.id)}
                      className="accent-primary mt-0.5"
                    />
                    <div>
                      <p className="text-sm font-bold text-on-surface">{opt.id}</p>
                      <p className="text-xs text-on-surface-variant">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sticky Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-5">
            <div className="bg-pure-white rounded-2xl border border-border-grey/80 p-6 shadow-sm space-y-5">
              <h2 className="font-display font-bold text-lg text-on-surface">Order Summary</h2>

              <div className="divide-y divide-border-grey/70 max-h-64 overflow-y-auto pr-1">
                {cart.map((item) => {
                  const prod = getProductById(item.productId);
                  return (
                    <div key={item.key} className="py-3 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-surface-container-low overflow-hidden shrink-0">
                        <SafeImage src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-display font-bold text-sm text-on-surface truncate">
                          {prod.name}
                        </p>
                        <p className="text-xs text-muted-text truncate">
                          {item.storage} · {item.condition} · Qty {item.quantity}
                        </p>
                      </div>
                      <p className="font-bold text-sm text-on-surface tabular-nums shrink-0">
                        {formatGHC(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2 text-sm pt-2 border-t border-border-grey/70">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Subtotal</span>
                  <span className="font-bold tabular-nums">{formatGHC(cartSubtotal)}</span>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-success-green">
                    <span>Promo ({promoCode})</span>
                    <span className="font-bold tabular-nums">-{formatGHC(promoDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between items-baseline pt-2 border-t border-border-grey">
                  <span className="font-display font-bold text-base text-on-surface">
                    Estimated Total
                  </span>
                  <span className="font-display text-2xl font-extrabold text-primary tabular-nums">
                    {formatGHC(estimatedTotal)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-13 rounded-xl bg-whatsapp-green hover:bg-success-green text-pure-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Generate WhatsApp Order Handoff</span>
              </button>

              <div className="flex items-start gap-2 text-xs text-on-surface-variant">
                <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>
                  Clicking prepares your #CD order reference and opens our secure WhatsApp confirmation screen.
                </span>
              </div>
            </div>
          </aside>
        </form>
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import {
  ShoppingBag,
  Trash2,
  Heart,
  Minus,
  Plus,
  ArrowRight,
  MessageCircle,
  Tag,
  ChevronRight,
  Repeat,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  PRODUCTS,
  buildWhatsAppUrl,
  formatGHC,
  getProductById,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    promoCode,
    promoDiscount,
    applyPromoCode,
    clearPromoCode,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    navigate,
    pushToast,
  } = useStore();

  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(null);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const estimatedTotal = Math.max(0, cartSubtotal - promoDiscount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const result = applyPromoCode(promoInput);
    setPromoFeedback(result);
  };

  const quickWhatsAppCartUrl = buildWhatsAppUrl(
    [
      '*CANDO GHANA — SHOPPING BAG ENQUIRY*',
      '----------------------------------------',
      ...cart.map((item, i) => {
        const prod = getProductById(item.productId);
        return `${i + 1}. ${prod.name} (${item.storage}, ${item.condition}, ${item.color}) x${item.quantity} — ${formatGHC(
          item.unitPrice * item.quantity
        )}`;
      }),
      '----------------------------------------',
      promoDiscount > 0 ? `Promo (${promoCode}): -${formatGHC(promoDiscount)}` : null,
      `*Estimated Total:* ${formatGHC(estimatedTotal)}`,
      'Please confirm stock and delivery options.',
    ]
      .filter(Boolean)
      .join('\n')
  );

  const recommended = PRODUCTS.filter((p) => !cart.some((c) => c.productId === p.id)).slice(0, 4);

  return (
    <div className="flex flex-col w-full">
      {/* Breadcrumb & 3-Step Tracker */}
      <section className="w-full bg-pure-white border-b border-border-grey/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <nav className="flex items-center gap-1.5 text-xs font-medium text-muted-text">
            <button type="button" onClick={() => navigate('/')} className="hover:text-primary cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-on-surface font-semibold">Shopping Bag</span>
          </nav>

          {/* 3-Step Order Progress */}
          <div className="flex items-center gap-3 text-xs font-bold">
            <span className="text-primary">1. Shopping Bag</span>
            <ChevronRight className="w-3.5 h-3.5 text-outline" />
            <span className="text-muted-text">2. Checkout Details</span>
            <ChevronRight className="w-3.5 h-3.5 text-outline" />
            <span className="text-muted-text">3. WhatsApp Handoff</span>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 lg:py-12">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface">
              Your Shopping Bag ({cartCount})
            </h1>
            <p className="text-sm text-on-surface-variant mt-0.5">
              Review your items before proceeding to Checkout or sending directly to WhatsApp.
            </p>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={() => setConfirmClearOpen(true)}
              className="text-xs font-bold text-error hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Bag</span>
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="bg-pure-white rounded-2xl border border-border-grey/80 p-10 sm:p-14 text-center max-w-2xl mx-auto my-4">
            <div className="w-16 h-16 rounded-2xl bg-primary-fixed/60 text-primary mx-auto flex items-center justify-center mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-on-surface">
              Your Shopping Bag is Empty
            </h2>
            <p className="text-sm text-on-surface-variant mt-2 max-w-md mx-auto">
              Browse verified Brand New &amp; UK Used iPhones, MacBooks, and AirPods or check your saved Wishlist.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="px-6 py-3 rounded-lg bg-primary-container hover:bg-blue-hover text-pure-white font-bold text-sm cursor-pointer transition-colors"
              >
                Explore Products
              </button>
              <button
                type="button"
                onClick={() => navigate('/wishlist')}
                className="px-6 py-3 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface font-bold text-sm cursor-pointer transition-colors"
              >
                View Saved Wishlist
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                return (
                  <div
                    key={item.key}
                    className="bg-pure-white rounded-xl border border-border-grey/80 p-4 sm:p-5 flex flex-col sm:flex-row gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => navigate('/product', { productId: product.id })}
                      className="w-full sm:w-32 aspect-[4/3] sm:aspect-square rounded-lg bg-surface-container-low overflow-hidden shrink-0 cursor-pointer"
                    >
                      <SafeImage src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </button>

                    <div className="flex-1 flex flex-col justify-between gap-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-medium text-muted-text">
                            {item.condition} · {item.storage} · {item.color}
                          </p>
                          <button
                            type="button"
                            onClick={() => navigate('/product', { productId: product.id })}
                            className="font-display text-lg font-bold text-on-surface hover:text-primary text-left cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </div>
                        <p className="font-display text-lg font-extrabold text-primary tabular-nums whitespace-nowrap">
                          {formatGHC(item.unitPrice * item.quantity)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border-grey/60">
                        <div className="flex items-center border border-border-grey rounded-lg bg-surface-container-low h-9">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                            className="w-9 h-full flex items-center justify-center hover:text-primary cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold tabular-nums">{item.quantity}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                            className="w-9 h-full flex items-center justify-center hover:text-primary cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-4 text-xs font-semibold">
                          <button
                            type="button"
                            onClick={() => {
                              toggleWishlist(product.id);
                              removeFromCart(item.key);
                              pushToast('Moved to Wishlist', product.shortName, 'info');
                            }}
                            className="text-on-surface-variant hover:text-primary inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Heart className="w-3.5 h-3.5" />
                            <span>Save for Later</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            className="text-on-surface-variant hover:text-error inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Cross-Sell Swap Strip */}
              <div className="bg-surface-container-low rounded-xl border border-border-grey/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Repeat className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-bold text-sm text-on-surface">
                      Want to lower your total by trading in your current phone?
                    </p>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      Submit a quick swap assessment for Accra, Kumasi, Akwatia, or Asanko pickup &amp; apply your phone&apos;s value toward this order.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/swap-your-phone')}
                  className="px-4 py-2 rounded-lg bg-pure-white border border-border-grey text-xs font-bold text-on-surface hover:border-primary hover:text-primary whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Check Swap Value
                </button>
              </div>
            </div>

            {/* Right Sticky Order Summary */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-pure-white rounded-2xl border border-border-grey/80 p-5 sm:p-6 shadow-sm flex flex-col gap-5">
              <h2 className="font-display text-lg font-extrabold text-on-surface">Order Summary</h2>

              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="space-y-2">
                <label className="block text-xs font-bold text-on-surface-variant">
                  Promo Code (Try <span className="font-mono text-primary">CANDOACCRA</span>)
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 text-outline absolute left-3 top-3" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Enter code"
                      className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-container-low text-sm text-on-surface uppercase focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-10 px-4 rounded-lg bg-on-surface hover:bg-inverse-surface text-pure-white text-xs font-bold cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p className={`text-xs font-medium ${promoFeedback.ok ? 'text-success-green' : 'text-error'}`}>
                    {promoFeedback.message}
                  </p>
                )}
                {promoDiscount > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      clearPromoCode();
                      setPromoInput('');
                      setPromoFeedback(null);
                    }}
                    className="text-xs text-muted-text underline cursor-pointer"
                  >
                    Remove active promo ({promoCode})
                  </button>
                )}
              </form>

              <div className="space-y-2.5 text-sm pt-2 border-t border-border-grey/70">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Items Subtotal ({cartCount})</span>
                  <span className="font-bold text-on-surface tabular-nums">{formatGHC(cartSubtotal)}</span>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-success-green">
                    <span>Promo Discount ({promoCode})</span>
                    <span className="font-bold tabular-nums">-{formatGHC(promoDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Delivery / Hub Collection</span>
                  <span className="text-xs font-semibold text-primary">Calculated at Checkout</span>
                </div>
                <div className="pt-3 border-t border-border-grey flex justify-between items-baseline">
                  <span className="font-display font-bold text-base text-on-surface">Estimated Total</span>
                  <span className="font-display text-2xl font-extrabold text-primary tabular-nums">
                    {formatGHC(estimatedTotal)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => navigate('/checkout')}
                  className="w-full h-12 rounded-xl bg-primary-container hover:bg-blue-hover text-pure-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={quickWhatsAppCartUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 rounded-xl bg-whatsapp-green/15 hover:bg-whatsapp-green text-success-green hover:text-pure-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Quick Checkout on WhatsApp</span>
                </a>
              </div>
            </aside>
          </div>
        )}

        {/* Recommended Products */}
        <div className="mt-14">
          <h2 className="font-display text-2xl font-extrabold text-on-surface mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recommended.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Custom Clear Confirmation Modal */}
      {confirmClearOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-on-surface/50" onClick={() => setConfirmClearOpen(false)} />
          <div className="relative z-10 max-w-sm w-full bg-pure-white rounded-2xl p-6 shadow-2xl">
            <h3 className="font-display text-lg font-bold text-on-surface">Clear Shopping Bag?</h3>
            <p className="text-sm text-on-surface-variant mt-1.5">
              This removes all {cartCount} items currently in your CANDO shopping bag.
            </p>
            <div className="flex items-center justify-end gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => setConfirmClearOpen(false)}
                className="px-4 py-2 rounded-lg bg-surface-container-low text-sm font-semibold text-on-surface cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  setConfirmClearOpen(false);
                }}
                className="px-4 py-2 rounded-lg bg-error text-pure-white text-sm font-bold cursor-pointer"
              >
                Yes, Clear Bag
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import {
  Heart,
  ShoppingBag,
  Trash2,
  MessageCircle,
  ChevronRight,
  ShieldCheck,
  BatteryCharging,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, buildWhatsAppUrl, formatGHC } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

export const WishlistPage: React.FC = () => {
  const {
    wishlistProducts,
    toggleWishlist,
    clearWishlist,
    moveAllWishlistToCart,
    addToCart,
    navigate,
  } = useStore();
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const suggestedProducts = PRODUCTS.filter(
    (p) => !wishlistProducts.some((w) => w.id === p.id)
  ).slice(0, 4);

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-pure-white border-b border-border-grey/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-1.5 text-xs font-medium text-muted-text">
          <button type="button" onClick={() => navigate('/')} className="hover:text-primary cursor-pointer">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-on-surface font-semibold">Your Wishlist</span>
        </div>
      </section>

      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 lg:py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface">
              Your Saved Devices ({wishlistProducts.length})
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Compare your favorite iPhones and Apple hardware or move them to your Shopping Bag.
            </p>
          </div>

          {wishlistProducts.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={moveAllWishlistToCart}
                className="px-4 py-2.5 rounded-lg bg-primary-container hover:bg-blue-hover text-pure-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Move All to Bag</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmClearOpen(true)}
                className="px-4 py-2.5 rounded-lg bg-surface-container-low hover:bg-error-container text-on-surface hover:text-error text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear All</span>
              </button>
            </div>
          )}
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="bg-pure-white rounded-2xl border border-border-grey/80 p-10 sm:p-14 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-error-container/50 text-error mx-auto flex items-center justify-center mb-4">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-on-surface">
              Your Wishlist is Empty
            </h2>
            <p className="text-sm text-on-surface-variant mt-2">
              Tap the heart icon on any iPhone, MacBook, or Apple Watch to save it here for side-by-side comparison.
            </p>
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="mt-6 px-6 py-3 rounded-lg bg-primary text-pure-white font-bold text-sm cursor-pointer"
            >
              Explore Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistProducts.map((product) => (
              <article
                key={product.id}
                className="bg-pure-white rounded-xl border border-border-grey/80 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-surface-container-low overflow-hidden">
                    <button
                      type="button"
                      onClick={() => navigate('/product', { productId: product.id })}
                      className="w-full h-full block cursor-pointer"
                    >
                      <SafeImage src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </button>
                    <button
                      type="button"
                      aria-label="Remove from wishlist"
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-pure-white shadow-sm text-error flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-4">
                    <p className="text-xs text-muted-text">
                      {product.defaultCondition} · {product.defaultStorage}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('/product', { productId: product.id })}
                      className="font-display text-lg font-bold text-on-surface hover:text-primary text-left mt-0.5 cursor-pointer"
                    >
                      {product.name}
                    </button>
                    <p className="text-xs font-semibold text-success-green mt-1 flex items-center gap-1">
                      <BatteryCharging className="w-3.5 h-3.5" />
                      <span>{product.batteryHealth}</span>
                    </p>
                    <p className="font-display text-xl font-extrabold text-primary tabular-nums mt-2">
                      {formatGHC(product.price)}
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-0 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="w-full py-2.5 rounded-lg bg-primary-container hover:bg-blue-hover text-pure-white text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello CANDO, I saved ${product.name} (${product.defaultStorage}, ${product.defaultCondition}) on my wishlist. Is it ready for pickup/delivery?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-lg bg-whatsapp-green/12 hover:bg-whatsapp-green text-success-green hover:text-pure-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Recommended Section */}
        <div className="mt-14">
          <h2 className="font-display text-2xl font-extrabold text-on-surface mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {suggestedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        {/* Support Banner */}
        <div className="mt-12 bg-on-surface text-pure-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-3.5">
            <ShieldCheck className="w-6 h-6 text-whatsapp-green shrink-0 mt-1" />
            <div>
              <h3 className="font-display font-bold text-lg">Need Advice Choosing Between Two Saved Devices?</h3>
              <p className="text-sm text-surface-dim mt-1">
                Send your shortlist to our Accra, Kumasi, Akwatia, or Asanko specialists for live battery health screenshots and swap quotes.
              </p>
            </div>
          </div>
          <a
            href={buildWhatsAppUrl(
              `Hello CANDO, I am comparing ${wishlistProducts.map((w) => w.shortName).join(', ') || 'devices'} on my wishlist.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-lg bg-whatsapp-green hover:bg-success-green text-pure-white font-bold text-sm inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Compare on WhatsApp</span>
          </a>
        </div>
      </section>

      {confirmClearOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-on-surface/50" onClick={() => setConfirmClearOpen(false)} />
          <div className="relative z-10 max-w-sm w-full bg-pure-white rounded-2xl p-6 shadow-2xl">
            <h3 className="font-display text-lg font-bold text-on-surface">Clear Saved Wishlist?</h3>
            <p className="text-sm text-on-surface-variant mt-1.5">
              This removes all {wishlistProducts.length} saved devices from your wishlist.
            </p>
            <div className="flex items-center justify-end gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => setConfirmClearOpen(false)}
                className="px-4 py-2 rounded-lg bg-surface-container-low text-sm font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  clearWishlist();
                  setConfirmClearOpen(false);
                }}
                className="px-4 py-2 rounded-lg bg-error text-pure-white text-sm font-bold cursor-pointer"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

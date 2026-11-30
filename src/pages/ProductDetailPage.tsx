import React, { useEffect, useState } from 'react';
import {
  ChevronRight,
  Heart,
  ShoppingBag,
  MessageCircle,
  ShieldCheck,
  BatteryCharging,
  CheckCircle2,
  Repeat,
  Calculator,
  Truck,
  Star,
  ZoomIn,
  X,
  Minus,
  Plus,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  PRODUCTS,
  PRODUCT_REVIEWS,
  buildWhatsAppUrl,
  formatGHC,
  getProductById,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

export const ProductDetailPage: React.FC = () => {
  const {
    selectedProductId,
    navigate,
    addToCart,
    isWishlisted,
    toggleWishlist,
  } = useStore();

  const product = getProductById(selectedProductId);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedCondition, setSelectedCondition] = useState(product.defaultCondition);
  const [selectedStorage, setSelectedStorage] = useState(product.defaultStorage);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'highlights' | 'specs' | 'inspection' | 'delivery'>('highlights');
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedCondition(product.defaultCondition);
    setSelectedStorage(product.defaultStorage);
    setSelectedColor(product.colors[0]?.name || 'Standard');
    setQuantity(1);
  }, [product.id]);

  const condObj =
    product.conditionOptions.find((c) => c.tier === selectedCondition) || product.conditionOptions[0];
  const storageObj =
    product.storageOptions.find((s) => s.size === selectedStorage) || product.storageOptions[0];
  const finalUnitPrice = condObj.price + (storageObj?.delta || 0);
  const wishlisted = isWishlisted(product.id);

  const whatsappDirectUrl = buildWhatsAppUrl(
    `Hello CANDO, I want to enquire about buying:\n` +
      `• Device: ${product.name} (${product.sku})\n` +
      `• Condition: ${condObj.label}\n` +
      `• Storage/Option: ${selectedStorage}\n` +
      `• Color: ${selectedColor}\n` +
      `• Quantity: ${quantity}\n` +
      `• Listed Total: ${formatGHC(finalUnitPrice * quantity)}\n` +
      `Please confirm availability and live photos.`
  );

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
  const galleryItems = product.gallery.length > 0 ? product.gallery : [{ label: 'Main View', url: product.image }];
  const currentImg = galleryItems[activeImageIdx]?.url || product.image;

  return (
    <div className="flex flex-col w-full">
      {/* Breadcrumb Bar */}
      <section className="w-full bg-pure-white border-b border-border-grey/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <nav className="flex items-center gap-1.5 text-xs font-medium text-muted-text overflow-x-auto no-scrollbar">
            <button type="button" onClick={() => navigate('/')} className="hover:text-primary cursor-pointer whitespace-nowrap">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <button
              type="button"
              onClick={() => navigate('/shop', { category: product.category })}
              className="hover:text-primary cursor-pointer whitespace-nowrap"
            >
              {product.category}
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span className="text-on-surface font-semibold truncate">{product.name}</span>
          </nav>
          <span className="hidden sm:inline font-mono text-xs text-muted-text shrink-0">{product.sku}</span>
        </div>
      </section>

      {/* Main Split Purchase Module */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 flex flex-col gap-4">
            <div className="relative aspect-[4/3] w-full rounded-2xl bg-pure-white border border-border-grey/80 overflow-hidden group">
              <SafeImage src={currentImg} alt={product.name} className="w-full h-full object-cover" />
              <button
                type="button"
                aria-label="Zoom image"
                onClick={() => setZoomOpen(true)}
                className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-pure-white/95 shadow-sm text-xs font-semibold text-on-surface flex items-center gap-1.5 hover:bg-primary hover:text-pure-white transition-colors cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Zoom</span>
              </button>
            </div>

            {galleryItems.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
                {galleryItems.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                      activeImageIdx === idx
                        ? 'border-primary ring-2 ring-primary/20'
                        : 'border-border-grey opacity-75 hover:opacity-100'
                    }`}
                  >
                    <SafeImage src={item.url} alt={item.label} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Purchase Controls */}
          <div className="lg:col-span-6 bg-pure-white rounded-2xl border border-border-grey/80 p-5 sm:p-7 flex flex-col gap-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  {product.brand} · {product.category}
                </p>
                <div className="flex items-center gap-1 text-xs font-semibold text-on-surface">
                  <Star className="w-4 h-4 text-warning-amber fill-warning-amber" />
                  <span className="tabular-nums">{product.rating.toFixed(1)}</span>
                  <span className="text-muted-text">({product.reviewCount} verified)</span>
                </div>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface mt-1">
                {product.name}
              </h1>
              <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">{product.shortDescription}</p>
            </div>

            {/* Price & Battery Health */}
            <div className="bg-surface-container-low rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-muted-text">Selected Configuration Price</p>
                <p className="font-display text-3xl font-extrabold text-primary tabular-nums">
                  {formatGHC(finalUnitPrice)}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs font-bold text-success-green flex items-center sm:justify-end gap-1">
                  <BatteryCharging className="w-4 h-4" />
                  <span>{condObj.batteryHealth}</span>
                </p>
                <p className="text-xs text-on-surface-variant mt-0.5">{condObj.warranty}</p>
              </div>
            </div>

            {/* Condition Tier Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                Select Condition Tier
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {product.conditionOptions.map((opt) => {
                  const active = opt.tier === selectedCondition;
                  return (
                    <button
                      key={opt.tier}
                      type="button"
                      onClick={() => setSelectedCondition(opt.tier)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-primary bg-primary-fixed/40 ring-1 ring-primary'
                          : 'border-border-grey bg-surface-container-low/60 hover:bg-surface-container-low'
                      }`}
                    >
                      <p className="text-xs font-bold text-on-surface">{opt.tier}</p>
                      <p className="text-sm font-extrabold text-primary tabular-nums mt-0.5">
                        {formatGHC(opt.price + (storageObj?.delta || 0))}
                      </p>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-on-surface-variant mt-2">{condObj.summary}</p>
            </div>

            {/* Storage Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                Storage / Edition
              </label>
              <div className="flex flex-wrap gap-2">
                {product.storageOptions.map((opt) => {
                  const active = opt.size === selectedStorage;
                  return (
                    <button
                      key={opt.size}
                      type="button"
                      onClick={() => setSelectedStorage(opt.size)}
                      className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-on-surface text-pure-white'
                          : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
                      }`}
                    >
                      {opt.size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Finish Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                Finish: <span className="text-on-surface">{selectedColor}</span>
              </label>
              <div className="flex flex-wrap items-center gap-3">
                {product.colors.map((c) => {
                  const active = c.name === selectedColor;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      aria-label={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                        active ? 'border-primary scale-110 ring-2 ring-primary/25' : 'border-border-grey'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Quantity & Primary Actions */}
            <div className="flex flex-col gap-3 pt-1">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-border-grey rounded-lg bg-surface-container-low h-12">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-full flex items-center justify-center text-on-surface hover:text-primary cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-bold text-sm tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-full flex items-center justify-center text-on-surface hover:text-primary cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addToCart(product, {
                      condition: selectedCondition,
                      storage: selectedStorage,
                      color: selectedColor,
                      unitPrice: finalUnitPrice,
                      quantity,
                    })
                  }
                  className="flex-1 h-12 rounded-xl bg-primary-container hover:bg-blue-hover text-pure-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag · {formatGHC(finalUnitPrice * quantity)}</span>
                </button>

                <button
                  type="button"
                  aria-label="Toggle wishlist"
                  onClick={() => toggleWishlist(product.id)}
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                    wishlisted
                      ? 'bg-error-container/50 border-error/40 text-error'
                      : 'border-border-grey text-on-surface-variant hover:text-error'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 rounded-xl bg-whatsapp-green hover:bg-success-green text-pure-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Buy Directly via WhatsApp (0257174242)</span>
              </a>
            </div>

            {/* Installment & Swap Shortcut Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-border-grey/70">
              <button
                type="button"
                onClick={() =>
                  navigate('/installment-plans', {
                    installmentTarget: `${product.name} (${selectedCondition}) — ${formatGHC(finalUnitPrice)}`,
                  })
                }
                className="p-3.5 rounded-xl bg-surface-container-low hover:bg-primary-fixed/40 text-left transition-colors flex items-start gap-2.5 cursor-pointer"
              >
                <Calculator className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-on-surface">Pay in 2–6 Installments</p>
                  <p className="text-[11px] text-on-surface-variant mt-0.5 tabular-nums">
                    From {formatGHC(Math.round((finalUnitPrice * 0.6) / 6))}/mo after 40% deposit
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => navigate('/swap-your-phone', { swapTarget: product.name })}
                className="p-3.5 rounded-xl bg-surface-container-low hover:bg-whatsapp-green/10 text-left transition-colors flex items-start gap-2.5 cursor-pointer"
              >
                <Repeat className="w-5 h-5 text-success-green shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-on-surface">Swap Your Old Phone</p>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">
                    Trade in &amp; pay only the top-up
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Tabs Section */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 pb-12">
        <div className="bg-pure-white rounded-2xl border border-border-grey/80 overflow-hidden">
          <div className="flex items-center gap-1 p-2 bg-surface-container-low overflow-x-auto no-scrollbar border-b border-border-grey">
            {[
              { id: 'highlights', label: 'Highlights' },
              { id: 'specs', label: 'Full Specifications' },
              { id: 'inspection', label: '30-Point Inspection' },
              { id: 'delivery', label: 'Delivery Across Ghana' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-pure-white text-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'highlights' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-success-green shrink-0 mt-0.5" />
                    <p className="text-sm text-on-surface leading-relaxed">{h}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="py-2.5 border-b border-border-grey/60 flex justify-between gap-4">
                    <span className="text-xs font-bold uppercase text-muted-text">{spec.label}</span>
                    <span className="text-sm font-semibold text-on-surface text-right">{spec.value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'inspection' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { title: 'OEM Parts & Battery', desc: 'True Tone, genuine display serial, and unboosted battery cycle verification.' },
                  { title: 'Cameras & Biometrics', desc: 'Face ID / Touch ID calibration, ultra-wide & telephoto sensors, microphones.' },
                  { title: 'Carrier & iCloud Lock Check', desc: 'Confirmed clean IMEI, zero MDM enrollment, and unlocked Ghana SIM/eSIM bands.' },
                ].map((c) => (
                  <div key={c.title} className="p-4 rounded-xl bg-surface-container-low">
                    <ShieldCheck className="w-5 h-5 text-primary mb-2" />
                    <p className="font-display font-bold text-sm text-on-surface">{c.title}</p>
                    <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">{c.desc}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'delivery' && (
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <Truck className="w-8 h-8 text-primary shrink-0" />
                <div className="space-y-2 text-sm text-on-surface-variant">
                  <p className="font-display font-bold text-on-surface text-base">
                    Free Hub Pickup or Express Nationwide Courier
                  </p>
                  <p>
                    Collect directly in person at our Accra Hubs (Circle Mall / East Legon), Kumasi Adum Tech Center, Akwatia Hub, or Asanko Hub, or request same-day Accra rider dispatch (GH₵ 40–80) and insured next-day VIP/parcel delivery to Takoradi, Tamale, Sunyani, and Cape Coast.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Verified Customer Reviews */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 pb-12">
        <h2 className="font-display text-2xl font-extrabold text-on-surface mb-6">
          Verified Buyer Feedback in Ghana
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PRODUCT_REVIEWS.map((rev) => (
            <div key={rev.id} className="bg-pure-white rounded-xl border border-border-grey/80 p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between text-xs text-muted-text mb-2">
                  <span className="font-semibold text-success-green">Verified Purchase</span>
                  <span>{rev.date}</span>
                </div>
                <p className="text-sm text-on-surface leading-relaxed">&ldquo;{rev.quote}&rdquo;</p>
              </div>
              <div className="pt-3 border-t border-border-grey/60">
                <p className="font-display font-bold text-sm text-on-surface">{rev.author}</p>
                <p className="text-xs text-muted-text">
                  {rev.city} · {rev.product}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* You May Also Like */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 pb-14">
        <h2 className="font-display text-2xl font-extrabold text-on-surface mb-6">You May Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Lightbox Zoom Modal */}
      {zoomOpen && (
        <div className="fixed inset-0 z-50 bg-on-surface/85 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close zoom"
            onClick={() => setZoomOpen(false)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-pure-white text-on-surface flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-3xl w-full aspect-[4/3] rounded-2xl overflow-hidden bg-pure-white">
            <SafeImage src={currentImg} alt={product.name} className="w-full h-full object-contain" />
          </div>
        </div>
      )}
    </div>
  );
};

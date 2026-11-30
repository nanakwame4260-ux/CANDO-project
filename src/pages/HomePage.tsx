import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Repeat,
  BatteryCharging,
  Truck,
  Calculator,
  CheckCircle2,
  Mail,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  CANDO_IMAGES,
  PRODUCTS,
  buildWhatsAppUrl,
  formatGHC,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

const COLLECTIONS = [
  {
    title: 'iPhones',
    subtitle: 'iPhone 11 through 16 Pro Max · Brand New & UK Used',
    image: CANDO_IMAGES.catIPhones,
    route: '/iphones',
    category: 'iPhones',
  },
  {
    title: 'MacBooks',
    subtitle: 'M2 & M3 Air and Pro laptops for studio & dev work',
    image: CANDO_IMAGES.catMacBooks,
    route: '/shop',
    category: 'MacBooks',
  },
  {
    title: 'iPads',
    subtitle: 'iPad Air & Pro liquid retina slates for creators & students',
    image: CANDO_IMAGES.catIPads,
    route: '/shop',
    category: 'iPads',
  },
  {
    title: 'Apple Watches',
    subtitle: 'Ultra 2 & Series 9 Titanium & Aluminum wearables',
    image: CANDO_IMAGES.catWatches,
    route: '/shop',
    category: 'Apple Watches',
  },
  {
    title: 'AirPods & Audio',
    subtitle: 'Serial-verified AirPods Pro 2 USB-C & AirPods 4',
    image: CANDO_IMAGES.catAirPods,
    route: '/shop',
    category: 'AirPods',
  },
  {
    title: 'Accessories & MiFi',
    subtitle: 'Genuine 20W UK 3-pin fast chargers & 4G LTE MiFi',
    image: CANDO_IMAGES.catAccessories,
    route: '/shop',
    category: 'Accessories',
  },
];

export const HomePage: React.FC = () => {
  const { navigate, pushToast } = useStore();
  const [simPrice, setSimPrice] = useState<number>(8500);
  const [simMonths, setSimMonths] = useState<number>(4);
  const [simDepositPct, setSimDepositPct] = useState<number>(40);
  const [newsletterContact, setNewsletterContact] = useState('');

  const popularProducts = useMemo(
    () => PRODUCTS.filter((p) => p.isPopular).slice(0, 4),
    []
  );

  const depositAmount = Math.round((simPrice * simDepositPct) / 100);
  const remainingBalance = simPrice - depositAmount;
  const monthlyEstimate = Math.round(remainingBalance / simMonths);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterContact.trim()) return;
    pushToast(
      'Restock Alerts Activated',
      `We will notify ${newsletterContact.trim()} on new UK Used drops.`,
      'success'
    );
    setNewsletterContact('');
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="w-full bg-pure-white border-b border-border-grey/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-7 flex flex-col justify-center gap-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Accra, Kumasi, Akwatia &amp; Asanko Hubs · Brand New, UK Used &amp; Ghana Used
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight leading-[1.12] max-w-2xl">
                Buy, Swap &amp; Upgrade Authentic Apple Tech in Ghana.
              </h1>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-xl">
                From factory-sealed iPhone 16 Pro Max units to 90%+ battery Grade A UK Used flagships and MacBooks—verified in person and dispatched nationwide via WhatsApp.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/shop')}
                  className="px-6 py-3.5 rounded-lg bg-primary-container hover:bg-blue-hover text-pure-white font-semibold text-sm sm:text-base inline-flex items-center gap-2 transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <span>Shop All Products</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/swap-your-phone')}
                  className="px-6 py-3.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface font-semibold text-sm sm:text-base inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Repeat className="w-4 h-4 text-primary" />
                  <span>Swap Your Phone</span>
                </button>
              </div>
            </div>

            {/* Hero Showcase Image */}
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden bg-surface-container-low border border-border-grey/60">
                <SafeImage
                  src={CANDO_IMAGES.homeHero}
                  alt="Apple iPhone 15 Pro Max and MacBook flagship showcase at CANDO Ghana"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-on-surface/90 via-on-surface/45 to-transparent p-5 text-pure-white flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-inverse-primary">
                      90%+ Battery Guaranteed · 30-Point Check
                    </p>
                    <p className="font-display text-lg font-bold mt-0.5 tabular-nums">
                      iPhones From GH₵ 2,450
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/product', { productId: 'iphone-15-pro-max' })}
                    className="px-3.5 py-2 rounded-lg bg-pure-white text-on-surface text-xs font-bold hover:bg-primary-fixed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Flagship
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Trust Strip Below Split */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-8 border-t border-border-grey/70">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-display font-bold text-sm text-on-surface">Zero Clones Guarantee</p>
                <p className="text-xs text-on-surface-variant mt-0.5">Apple serial &amp; IMEI checked</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BatteryCharging className="w-5 h-5 text-success-green shrink-0 mt-0.5" />
              <div>
                <p className="font-display font-bold text-sm text-on-surface">Verified Battery Health</p>
                <p className="text-xs text-on-surface-variant mt-0.5">85%–100% genuine OEM cells</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-display font-bold text-sm text-on-surface">Same-Day &amp; Hub Pickup</p>
                <p className="text-xs text-on-surface-variant mt-0.5">Accra, Kumasi, Akwatia &amp; Asanko</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MessageCircle className="w-5 h-5 text-whatsapp-green shrink-0 mt-0.5" />
              <div>
                <p className="font-display font-bold text-sm text-on-surface">Human WhatsApp Support</p>
                <p className="text-xs text-on-surface-variant mt-0.5">Live unit photos before you pay</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Our Collection */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-12 lg:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Curated Hardware</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface mt-1">
              Explore Our Collection
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="text-sm font-semibold text-primary hover:text-blue-hover inline-flex items-center gap-1 cursor-pointer self-start sm:self-auto"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {COLLECTIONS.map((col) => (
            <button
              key={col.title}
              type="button"
              onClick={() => navigate(col.route, { category: col.category })}
              className="group bg-pure-white rounded-xl border border-border-grey/80 overflow-hidden text-left hover:shadow-md transition-all cursor-pointer flex flex-col"
            >
              <div className="aspect-[16/10] w-full bg-surface-container-low overflow-hidden">
                <SafeImage
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display font-bold text-base text-on-surface group-hover:text-primary transition-colors">
                    {col.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant mt-0.5 line-clamp-1">{col.subtitle}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-primary shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Popular Picks */}
      <section className="w-full bg-pure-white border-y border-border-grey/70 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">In Stock Today</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface mt-1">
                Popular Picks Across Ghana
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/iphones')}
              className="text-sm font-semibold text-primary hover:text-blue-hover inline-flex items-center gap-1 cursor-pointer self-start sm:self-auto"
            >
              <span>View All iPhones</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Three Condition Tiers */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-12 lg:py-16">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">Transparent Grading</p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface mt-1">
            Find the Right Condition Tier for You
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant mt-2">
            Every CANDO device clearly states its origin, battery percentage, and hardware warranty before you place an order.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-pure-white rounded-xl border border-border-grey/80 p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Tier 01 · Factory Sealed</p>
              <h3 className="font-display text-xl font-bold text-on-surface mt-1">Brand New</h3>
              <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
                Untouched Apple retail box with intact pull-tabs, 0 battery cycles, and 1-year international Apple warranty.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-on-surface">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>100% Battery Health (0 Cycles)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>Factory Unlocked Worldwide</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="mt-6 w-full py-2.5 rounded-lg bg-surface-container-low hover:bg-primary-fixed text-on-surface hover:text-primary font-semibold text-sm transition-colors cursor-pointer"
            >
              Browse Brand New
            </button>
          </div>

          <div className="bg-pure-white rounded-xl border border-primary/40 p-6 flex flex-col justify-between shadow-sm">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-success-green">
                Tier 02 · Most Popular
              </p>
              <h3 className="font-display text-xl font-bold text-on-surface mt-1">UK Used (Grade A)</h3>
              <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
                Clean UK Home Used Apple devices passing our 30-point diagnostic inspection with zero unauthorized part swaps.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-on-surface">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success-green shrink-0" />
                  <span>85%–97% Original OEM Battery</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success-green shrink-0" />
                  <span>6-Month CANDO Hardware Warranty</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => navigate('/iphones')}
              className="mt-6 w-full py-2.5 rounded-lg bg-primary-container hover:bg-blue-hover text-pure-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Browse UK Used Stock
            </button>
          </div>

          <div className="bg-pure-white rounded-xl border border-border-grey/80 p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-warning-amber">
                Tier 03 · Best Budget
              </p>
              <h3 className="font-display text-xl font-bold text-on-surface mt-1">Ghana Used (Verified)</h3>
              <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
                Carefully vetted locally traded units—iCloud unlocked, True Tone tested, and priced cleanly for maximum savings.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-on-surface">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-warning-amber shrink-0" />
                  <span>Full Hardware Bench Verification</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-warning-amber shrink-0" />
                  <span>3-Month CANDO Hardware Warranty</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="mt-6 w-full py-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface font-semibold text-sm transition-colors cursor-pointer"
            >
              Explore Value Picks
            </button>
          </div>
        </div>
      </section>

      {/* Swap & Installment Split Section */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Dark Swap Banner */}
          <div className="lg:col-span-6 bg-on-surface text-pure-white rounded-2xl overflow-hidden flex flex-col justify-between">
            <div className="p-6 sm:p-8 flex flex-col gap-4">
              <p className="text-xs font-bold uppercase tracking-wider text-inverse-primary">
                CANDO Trade-In Desk
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                Trade In Your Current Phone for an Instant Upgrade.
              </h2>
              <p className="text-sm sm:text-base text-surface-dim leading-relaxed">
                Bring your clean iPhone or flagship Android to Circle Mall, East Legon, Adum Kumasi, Akwatia, or Asanko—and pay only the transparent valuation difference.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/swap-your-phone')}
                  className="px-5 py-3 rounded-lg bg-whatsapp-green hover:bg-success-green text-pure-white font-bold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Repeat className="w-4 h-4" />
                  <span>Estimate My Swap Value</span>
                </button>
              </div>
            </div>
            <div className="h-52 w-full bg-inverse-surface overflow-hidden">
              <SafeImage
                src={CANDO_IMAGES.swapPromo}
                alt="Phone swap and upgrade valuation at CANDO Ghana"
                className="w-full h-full object-cover opacity-90"
              />
            </div>
          </div>

          {/* Interactive Installment Simulator */}
          <div className="lg:col-span-6 bg-pure-white rounded-2xl border border-border-grey/80 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    Installment Planner
                  </p>
                  <h2 className="font-display text-2xl font-extrabold text-on-surface mt-1">
                    Preview Flexible Monthly Payments
                  </h2>
                </div>
                <Calculator className="w-6 h-6 text-primary shrink-0" />
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-on-surface-variant">Sample Device Price</span>
                    <span className="text-on-surface font-bold tabular-nums">{formatGHC(simPrice)}</span>
                  </div>
                  <input
                    type="range"
                    min={2500}
                    max={18000}
                    step={500}
                    value={simPrice}
                    onChange={(e) => setSimPrice(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-on-surface-variant">Initial Deposit ({simDepositPct}%)</span>
                    <span className="text-primary font-bold tabular-nums">{formatGHC(depositAmount)}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[30, 40, 50].map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => setSimDepositPct(pct)}
                        className={`py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                          simDepositPct === pct
                            ? 'bg-primary text-pure-white'
                            : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                        }`}
                      >
                        {pct}% Down
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-on-surface-variant mb-2">
                    Repayment Duration
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {[2, 3, 4, 6].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setSimMonths(m)}
                        className={`py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                          simMonths === m
                            ? 'bg-on-surface text-pure-white'
                            : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                        }`}
                      >
                        {m} Months
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-muted-text">Estimated Monthly Split</p>
                <p className="font-display text-2xl font-extrabold text-primary tabular-nums">
                  {formatGHC(monthlyEstimate)}
                  <span className="text-sm font-medium text-on-surface-variant"> / mo × {simMonths}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/installment-plans')}
                className="px-4 py-2.5 rounded-lg bg-primary-container hover:bg-blue-hover text-pure-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Open Full Calculator</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Restock & Deal Alerts Banner */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 pb-14">
        <div className="bg-primary text-pure-white rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Get UK Used Restock &amp; Price Drop Alerts
            </h2>
            <p className="text-sm sm:text-base text-primary-fixed mt-1.5">
              Drop your email or WhatsApp number to hear first when fresh Grade A shipments arrive across Accra, Kumasi, Akwatia, and Asanko.
            </p>
          </div>
          <form
            onSubmit={handleNewsletterSubmit}
            className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto lg:min-w-[380px]"
          >
            <div className="relative flex-1">
              <Mail className="w-4 h-4 text-outline absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={newsletterContact}
                onChange={(e) => setNewsletterContact(e.target.value)}
                placeholder="Email or WhatsApp number"
                className="w-full h-11 pl-10 pr-4 rounded-lg bg-pure-white text-on-surface text-sm focus:outline-none"
                required
              />
            </div>
            <button
              type="submit"
              className="h-11 px-5 rounded-lg bg-on-surface hover:bg-inverse-surface text-pure-white text-sm font-bold whitespace-nowrap cursor-pointer transition-colors"
            >
              Notify Me
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

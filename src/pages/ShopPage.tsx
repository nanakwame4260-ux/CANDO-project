import React, { useEffect, useMemo, useState } from 'react';
import {
  SlidersHorizontal,
  LayoutGrid,
  List,
  RotateCcw,
  ChevronRight,
  MessageCircle,
  Repeat,
  Calculator,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  AvailabilityHub,
  CANDO_IMAGES,
  ConditionTier,
  PRODUCTS,
  ProductCategory,
  buildWhatsAppUrl,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

const CATEGORY_TABS = [
  'All Products',
  'iPhones',
  'Apple Ecosystem',
  'MacBooks',
  'iPads',
  'Apple Watches',
  'AirPods',
  'Accessories',
  'Other IT Brands',
];

const CONDITION_OPTIONS: ConditionTier[] = ['Brand New', 'UK Used', 'Ghana Used'];
const STORAGE_OPTIONS = ['64GB', '128GB', '256GB', '512GB', '1TB'];
const HUB_OPTIONS: AvailabilityHub[] = [
  'Accra Hub',
  'Kumasi Hub',
  'Akwatia Hub',
  'Asanko Hub',
  'Nationwide Courier',
];

export const ShopPage: React.FC = () => {
  const { shopCategoryPreset, navigate } = useStore();
  const [activeCategory, setActiveCategory] = useState<string>(shopCategoryPreset || 'All Products');
  const [selectedConditions, setSelectedConditions] = useState<ConditionTier[]>([]);
  const [selectedStorages, setSelectedStorages] = useState<string[]>([]);
  const [selectedHubs, setSelectedHubs] = useState<AvailabilityHub[]>([]);
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'rating'>('popular');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (shopCategoryPreset) {
      setActiveCategory(shopCategoryPreset);
    }
  }, [shopCategoryPreset]);

  const toggleCondition = (cond: ConditionTier) => {
    setSelectedConditions((prev) =>
      prev.includes(cond) ? prev.filter((c) => c !== cond) : [...prev, cond]
    );
  };

  const toggleStorage = (storage: string) => {
    setSelectedStorages((prev) =>
      prev.includes(storage) ? prev.filter((s) => s !== storage) : [...prev, storage]
    );
  };

  const toggleHub = (hub: AvailabilityHub) => {
    setSelectedHubs((prev) =>
      prev.includes(hub) ? prev.filter((h) => h !== hub) : [...prev, hub]
    );
  };

  const resetFilters = () => {
    setActiveCategory('All Products');
    setSelectedConditions([]);
    setSelectedStorages([]);
    setSelectedHubs([]);
    setMinPrice('');
    setMaxPrice('');
    setSortBy('popular');
  };

  const filteredProducts = useMemo(() => {
    const min = minPrice ? Number(minPrice) : 0;
    const max = maxPrice ? Number(maxPrice) : Infinity;

    const list = PRODUCTS.filter((p) => {
      if (activeCategory === 'Apple Ecosystem') {
        const appleCats: ProductCategory[] = ['iPhones', 'iPads', 'MacBooks', 'Apple Watches', 'AirPods'];
        if (!appleCats.includes(p.category)) return false;
      } else if (activeCategory !== 'All Products' && p.category !== activeCategory) {
        return false;
      }

      if (selectedConditions.length > 0) {
        const matchesAnyCondition = p.conditionOptions.some((c) => selectedConditions.includes(c.tier));
        if (!matchesAnyCondition) return false;
      }

      if (selectedStorages.length > 0) {
        const matchesStorage = p.storageOptions.some((opt) =>
          selectedStorages.some((s) => opt.size.includes(s))
        );
        if (!matchesStorage) return false;
      }

      if (selectedHubs.length > 0) {
        if (!selectedHubs.some((h) => p.hubs.includes(h))) return false;
      }

      if (p.price < min || p.price > max) return false;

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
    });
  }, [activeCategory, selectedConditions, selectedStorages, selectedHubs, minPrice, maxPrice, sortBy]);

  const FilterPanel = (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-base font-bold text-on-surface flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-primary" />
          <span>Filter Inventory</span>
        </h2>
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Condition Filter */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2.5">
          Device Condition
        </p>
        <div className="space-y-2">
          {CONDITION_OPTIONS.map((cond) => (
            <label key={cond} className="flex items-center gap-2.5 text-sm text-on-surface cursor-pointer">
              <input
                type="checkbox"
                checked={selectedConditions.includes(cond)}
                onChange={() => toggleCondition(cond)}
                className="w-4 h-4 rounded accent-primary"
              />
              <span>{cond}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2.5">
          Price Range (GH₵)
        </p>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min GH₵"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full h-10 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary tabular-nums"
          />
          <input
            type="number"
            placeholder="Max GH₵"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full h-10 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary tabular-nums"
          />
        </div>
      </div>

      {/* Storage Capacity */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2.5">
          Storage Capacity
        </p>
        <div className="flex flex-wrap gap-2">
          {STORAGE_OPTIONS.map((s) => {
            const active = selectedStorages.includes(s);
            return (
              <button
                key={s}
                type="button"
                onClick={() => toggleStorage(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-primary text-pure-white'
                    : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability Hubs */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2.5">
          Pickup &amp; Delivery Hub
        </p>
        <div className="space-y-2">
          {HUB_OPTIONS.map((hub) => (
            <label key={hub} className="flex items-center gap-2.5 text-sm text-on-surface cursor-pointer">
              <input
                type="checkbox"
                checked={selectedHubs.includes(hub)}
                onChange={() => toggleHub(hub)}
                className="w-4 h-4 rounded accent-primary"
              />
              <span>{hub}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Help Box */}
      <div className="bg-surface-container-low rounded-xl p-4 flex flex-col gap-2.5">
        <p className="font-display font-bold text-sm text-on-surface">Looking for a specific spec?</p>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          Message our Accra, Kumasi, Akwatia, or Asanko desk on WhatsApp for incoming shipments or exact color requests.
        </p>
        <a
          href={buildWhatsAppUrl('Hello CANDO, I am looking for a specific Apple model/storage in stock.')}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 py-2.5 px-3 rounded-lg bg-whatsapp-green hover:bg-success-green text-pure-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Ask Stock on WhatsApp</span>
        </a>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col w-full">
      {/* Breadcrumb & Shop Hero */}
      <section className="w-full bg-pure-white border-b border-border-grey/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <nav className="flex items-center gap-1.5 text-xs font-medium text-muted-text mb-4">
            <button type="button" onClick={() => navigate('/')} className="hover:text-primary cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-on-surface font-semibold">
              {activeCategory === 'All Products' ? 'Shop Catalog' : activeCategory}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-on-surface tracking-tight">
                {activeCategory === 'iPhones'
                  ? 'Verified iPhones in Ghana'
                  : activeCategory === 'Apple Ecosystem'
                  ? 'Apple Ecosystem & Pro Hardware'
                  : 'Explore CANDO Products'}
              </h1>
              <p className="text-sm sm:text-base text-on-surface-variant mt-2 max-w-2xl">
                Every unit is tested across 30+ hardware checkpoints and factory unlocked for MTN, Telecel, and AT. Pay in full, trade in your phone, or spread payments on WhatsApp.
              </p>
            </div>
            <div className="lg:col-span-4 hidden lg:block h-28 rounded-xl overflow-hidden bg-surface-container-low border border-border-grey/60">
              <SafeImage
                src={CANDO_IMAGES.shopHero}
                alt="CANDO Apple & Electronics Catalog"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Horizontal Category Tabs */}
          <div className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCategory(tab)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-primary text-pure-white shadow-xs'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Catalog Split */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Left Filters */}
          <aside className="hidden lg:block lg:col-span-3 bg-pure-white rounded-xl border border-border-grey/80 p-5 sticky top-28">
            {FilterPanel}
          </aside>

          {/* Right Product Area */}
          <div className="lg:col-span-9 flex flex-col gap-5">
            {/* Controls Bar */}
            <div className="bg-pure-white rounded-xl border border-border-grey/80 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden px-3 py-2 rounded-lg bg-surface-container-low text-on-surface text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
                  <span>Filters</span>
                </button>
                <p className="text-sm text-on-surface-variant tabular-nums">
                  Showing <strong className="text-on-surface">{filteredProducts.length}</strong> devices
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  aria-label="Sort products"
                  className="h-9 px-3 rounded-lg bg-surface-container-low text-xs sm:text-sm font-semibold text-on-surface focus:outline-none cursor-pointer"
                >
                  <option value="popular">Sort: Popular Picks</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>

                <div className="hidden sm:flex items-center bg-surface-container-low p-1 rounded-lg">
                  <button
                    type="button"
                    aria-label="Grid layout"
                    onClick={() => setLayout('grid')}
                    className={`p-1.5 rounded-md cursor-pointer ${
                      layout === 'grid' ? 'bg-pure-white text-primary shadow-xs' : 'text-muted-text'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="List layout"
                    onClick={() => setLayout('list')}
                    className={`p-1.5 rounded-md cursor-pointer ${
                      layout === 'list' ? 'bg-pure-white text-primary shadow-xs' : 'text-muted-text'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Product Results */}
            {filteredProducts.length === 0 ? (
              <div className="bg-pure-white rounded-xl border border-border-grey/80 p-10 text-center">
                <p className="font-display text-lg font-bold text-on-surface">
                  No devices matched your active filters
                </p>
                <p className="text-sm text-on-surface-variant mt-1">
                  Try widening your GH₵ price range or resetting condition/storage selections.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 px-5 py-2.5 rounded-lg bg-primary text-pure-white text-sm font-semibold cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : layout === 'list' ? (
              <div className="flex flex-col gap-4">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} layout="list" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} layout="grid" />
                ))}
              </div>
            )}

            {/* Bottom Swap & Installment Action Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="bg-on-surface text-pure-white rounded-xl p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-display font-bold text-base">Trade In Your Old Phone</p>
                  <p className="text-xs text-surface-dim mt-0.5">Get an instant swap valuation on WhatsApp</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/swap-your-phone')}
                  className="px-3.5 py-2 rounded-lg bg-whatsapp-green text-pure-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Repeat className="w-3.5 h-3.5" />
                  <span>Swap Now</span>
                </button>
              </div>

              <div className="bg-pure-white border border-border-grey rounded-xl p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-display font-bold text-base text-on-surface">Pay in Installments</p>
                  <p className="text-xs text-on-surface-variant mt-0.5">Split over 2, 3, 4, or 6 monthly payments</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/installment-plans')}
                  className="px-3.5 py-2 rounded-lg bg-primary-fixed text-primary hover:bg-primary hover:text-pure-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Calculate</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filters Slide-over */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-on-surface/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-[310px] max-w-[85vw] bg-pure-white h-full p-5 overflow-y-auto shadow-2xl">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-9 h-9 rounded-lg bg-surface-container-low flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
    </div>
  );
};

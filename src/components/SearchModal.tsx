import React, { useMemo, useState } from 'react';
import { Search, X, ArrowRight, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, formatGHC } from '../data/catalog';
import { SafeImage } from './SafeImage';

const QUICK_TERMS = ['iPhone 15 Pro Max', 'iPhone 13', 'MacBook Air M2', 'AirPods Pro', 'iPad Air', 'Watch Ultra'];

export const SearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen, navigate, addToCart } = useStore();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.defaultCondition.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }, [query]);

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div
        className="fixed inset-0 bg-on-surface/55 backdrop-blur-xs"
        onClick={() => setSearchOpen(false)}
      />
      <div className="relative z-10 w-full max-w-2xl bg-pure-white rounded-2xl shadow-2xl overflow-hidden border border-border-grey">
        <div className="flex items-center gap-3 px-4 sm:px-5 h-14 border-b border-border-grey">
          <Search className="w-5 h-5 text-primary shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search iPhones, MacBooks, iPads, Watches, AirPods..."
            className="flex-1 bg-transparent text-sm sm:text-base text-on-surface placeholder:text-outline focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-semibold text-muted-text hover:text-on-surface px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            aria-label="Close Search"
            onClick={() => setSearchOpen(false)}
            className="w-9 h-9 rounded-lg hover:bg-surface-container-low flex items-center justify-center text-on-surface-variant"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick suggestions */}
        <div className="px-4 sm:px-5 py-3 bg-surface-container-low/70 border-b border-border-grey flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-xs font-semibold text-muted-text whitespace-nowrap shrink-0">Popular:</span>
          {QUICK_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="px-2.5 py-1 rounded-md bg-pure-white border border-border-grey text-xs font-medium text-on-surface hover:border-primary hover:text-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto divide-y divide-border-grey/70">
          {results.length === 0 ? (
            <div className="py-12 px-6 text-center">
              <p className="font-display font-bold text-on-surface">No devices matched &ldquo;{query}&rdquo;</p>
              <p className="text-sm text-muted-text mt-1">
                Try searching &ldquo;iPhone 15&rdquo;, &ldquo;MacBook&rdquo;, or browse all products.
              </p>
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-pure-white text-sm font-semibold"
              >
                <span>Open Full Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            results.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-3.5 px-4 sm:px-5 py-3 hover:bg-surface-container-low/60 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => navigate('/product', { productId: product.id })}
                  className="flex items-center gap-3.5 flex-1 min-w-0 text-left cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-lg bg-surface-container-low overflow-hidden shrink-0">
                    <SafeImage src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-muted-text">
                      {product.category} · {product.defaultCondition}
                    </p>
                    <p className="font-display font-bold text-sm text-on-surface truncate">{product.name}</p>
                    <p className="text-xs text-on-surface-variant truncate">
                      {product.defaultStorage} · {product.batteryHealth}
                    </p>
                  </div>
                </button>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-display font-bold text-sm text-primary tabular-nums whitespace-nowrap">
                    {formatGHC(product.price)}
                  </span>
                  <button
                    type="button"
                    aria-label={`Add ${product.shortName} to bag`}
                    onClick={() => addToCart(product)}
                    className="w-9 h-9 rounded-lg bg-primary-fixed text-primary hover:bg-primary hover:text-pure-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

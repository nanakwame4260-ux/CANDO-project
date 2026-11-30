import React, { useMemo, useState } from 'react';
import {
  Search,
  ChevronDown,
  ChevronRight,
  MessageCircle,
  ArrowRight,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ALL_FAQS, FAQ_CATEGORIES, FaqCategory } from '../data/faqs';
import { buildWhatsAppUrl } from '../data/catalog';

const POPULAR_SEARCHES = ['Battery health', 'UK Used', 'Akwatia', 'Asanko', 'Accra delivery', 'MoMo', 'Swap', 'Warranty'];

export const FaqsPage: React.FC = () => {
  const { navigate } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('all');
  const [openIds, setOpenIds] = useState<string[]>(['p1', 'c1']);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: ALL_FAQS.length };
    FAQ_CATEGORIES.forEach((cat) => {
      if (cat.id !== 'all') {
        counts[cat.id] = ALL_FAQS.filter((f) => f.category === cat.id).length;
      }
    });
    return counts;
  }, []);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_FAQS.filter((faq) => {
      if (activeCategory !== 'all' && faq.category !== activeCategory) return false;
      if (!q) return true;
      return (
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q) ||
        faq.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, activeCategory]);

  const toggleFaq = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-pure-white border-b border-border-grey/80 py-8 lg:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <nav className="flex items-center justify-center gap-1.5 text-xs font-medium text-muted-text mb-4">
            <button type="button" onClick={() => navigate('/')} className="hover:text-primary cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-on-surface font-semibold">FAQs &amp; Help Center</span>
          </nav>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-on-surface-variant mt-2.5 max-w-2xl mx-auto">
            Clear answers about our Brand New &amp; UK Used grading, 30-point inspections, Ghana delivery, phone swaps, and installment enquiries.
          </p>

          {/* Search Input */}
          <div className="max-w-xl mx-auto mt-6 relative">
            <Search className="w-5 h-5 text-outline absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. battery, MoMo, Akwatia, Asanko, Kumasi, warranty)..."
              className="w-full h-12 pl-12 pr-10 rounded-xl bg-surface-container-low border border-border-grey/80 text-sm text-on-surface focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 w-6 h-6 rounded-full hover:bg-surface-container flex items-center justify-center text-muted-text cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Popular Search Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <span className="text-xs text-muted-text font-medium">Popular:</span>
            {POPULAR_SEARCHES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setSearchQuery(term)}
                className="px-2.5 py-1 rounded-md bg-surface-container-low hover:bg-primary-fixed hover:text-primary text-xs font-semibold text-on-surface transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 lg:py-12">
        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-6">
          {FAQ_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  active
                    ? 'bg-primary text-pure-white'
                    : 'bg-pure-white border border-border-grey/80 text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {cat.label} ({categoryCounts[cat.id] || 0})
              </button>
            );
          })}
        </div>

        {/* Accordion List */}
        {filteredFaqs.length === 0 ? (
          <div className="bg-pure-white rounded-2xl border border-border-grey/80 p-10 text-center">
            <h2 className="font-display text-lg font-bold text-on-surface">
              No questions matched &ldquo;{searchQuery}&rdquo;
            </h2>
            <p className="text-sm text-on-surface-variant mt-1">
              Clear your search filter or ask our Accra, Kumasi, Akwatia, or Asanko support desk directly on WhatsApp.
            </p>
            <div className="flex justify-center gap-3 mt-5">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="px-4 py-2 rounded-lg bg-surface-container-low text-sm font-bold cursor-pointer"
              >
                Show All {ALL_FAQS.length} FAQs
              </button>
              <a
                href={buildWhatsAppUrl(`Hello CANDO, I have a question about: ${searchQuery}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-whatsapp-green text-pure-white text-sm font-bold"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFaqs.map((faq) => {
              const isOpen = Boolean(searchQuery.trim()) || openIds.includes(faq.id);
              return (
                <div key={faq.id} className="bg-pure-white rounded-xl border border-border-grey/80 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-primary mb-0.5">
                        {faq.categoryLabel}
                      </span>
                      <span className="font-display font-bold text-sm sm:text-base text-on-surface">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-muted-text shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-primary' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-on-surface-variant leading-relaxed border-t border-border-grey/40 pt-3">
                      <p>{faq.answer}</p>
                      {faq.actionRoute && faq.actionLabel && (
                        <button
                          type="button"
                          onClick={() => navigate(faq.actionRoute!)}
                          className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline cursor-pointer"
                        >
                          <span>{faq.actionLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Still Need Help Banner */}
        <div className="mt-12 bg-on-surface text-pure-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-xl font-extrabold">Still Need Assistance?</h2>
            <p className="text-sm text-surface-dim mt-1">
              Our Accra, Kumasi, Akwatia &amp; Asanko team responds directly on WhatsApp Monday–Saturday, 8:30 AM – 7:00 PM.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl('Hello CANDO, I checked the FAQs and would like direct assistance.')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-lg bg-whatsapp-green hover:bg-success-green text-pure-white font-bold text-sm inline-flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => navigate('/contact-us')}
              className="px-5 py-3 rounded-lg bg-pure-white text-on-surface font-bold text-sm cursor-pointer"
            >
              Contact Form
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

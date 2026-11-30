import React, { useState } from 'react';
import {
  Search,
  Heart,
  ShoppingBag,
  MessageCircle,
  Menu,
  X,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { useStore, RoutePath } from '../context/StoreContext';
import { CANDO_IMAGES, SHORT_PHONE, buildWhatsAppUrl } from '../data/catalog';

const NAV_ITEMS: { label: string; route: RoutePath }[] = [
  { label: 'Home', route: '/' },
  { label: 'Shop', route: '/shop' },
  { label: 'iPhones', route: '/iphones' },
  { label: 'Apple Products', route: '/apple-products' },
  { label: 'Swap Phone', route: '/swap-your-phone' },
  { label: 'Installments', route: '/installment-plans' },
  { label: 'About', route: '/about-us' },
  { label: 'Contact', route: '/contact-us' },
];

export const Navbar: React.FC = () => {
  const {
    route,
    navigate,
    cartCount,
    wishlist,
    setSearchOpen,
    mobileMenuOpen,
    setMobileMenuOpen,
  } = useStore();
  const [logoError, setLogoError] = useState(false);

  const isNavActive = (itemRoute: RoutePath) => {
    if (itemRoute === '/' && route === '/') return true;
    if (itemRoute === '/shop' && (route === '/shop' || route === '/product')) return true;
    return route === itemRoute;
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-40 shadow-[0_1px_8px_rgba(0,0,0,0.04)] bg-pure-white/95 backdrop-blur-xl">
        {/* Announcement Strip — hidden on compact mobile viewports to honor <=15% sticky budget */}
        <div className="hidden md:block bg-on-surface text-pure-white px-6">
          <div className="max-w-7xl mx-auto h-8 flex items-center justify-between text-xs font-medium">
            <div className="flex items-center gap-1.5 truncate">
              <ShieldCheck className="w-3.5 h-3.5 text-whatsapp-green shrink-0" />
              <span className="truncate">
                Welcome to CANDO — Ghana&apos;s Trusted Destination for Genuine Apple Devices &amp; Swaps.
              </span>
            </div>
            <a
              href={buildWhatsAppUrl('Hello CANDO, I would like assistance with a device enquiry.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-pure-white hover:text-whatsapp-green transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-whatsapp-green" />
              <span>Need Help? WhatsApp ({SHORT_PHONE})</span>
            </a>
          </div>
        </div>

        {/* Main Header Row */}
        <div className="border-b border-border-grey/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-4">
            {/* Brand Zone */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setMobileMenuOpen(true)}
                className="xl:hidden w-10 h-10 -ml-1 flex items-center justify-center rounded-lg hover:bg-surface-container-low text-on-surface transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer"
              >
                {!logoError ? (
                  <img
                    src={CANDO_IMAGES.logo}
                    alt="CANDO Ghana"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-7 sm:h-8 w-auto object-contain"
                  />
                ) : (
                  <svg className="w-7 h-7 text-primary shrink-0" viewBox="0 0 32 32" fill="none">
                    <rect width="32" height="32" rx="8" fill="#0051B6" />
                    <path
                      d="M9 17.5C9 12.8 12.6 9 17.2 9C20.2 9 22.8 10.6 24 13H20.1C19.3 12.1 18.3 11.7 17.2 11.7C14.3 11.7 12.1 14 12.1 17.5C12.1 21 14.3 23.3 17.2 23.3C18.4 23.3 19.5 22.8 20.3 21.8H24.2C22.9 24.3 20.3 26 17.2 26C12.6 26 9 22.2 9 17.5Z"
                      fill="#FFFFFF"
                    />
                  </svg>
                )}
                <div className="flex flex-col">
                  <span className="font-display text-lg font-extrabold text-on-surface tracking-tight leading-none">
                    CANDO
                  </span>
                  <span className="text-[10px] font-bold text-primary tracking-wider leading-none mt-1">
                    BUY. SWAP. UPGRADE.
                  </span>
                </div>
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="hidden xl:flex items-center gap-5">
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(item.route);
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => navigate(item.route)}
                    className={`text-sm font-semibold py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                      active
                        ? 'text-primary border-primary'
                        : 'text-on-surface-variant border-transparent hover:text-primary'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Action Zone */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <button
                type="button"
                aria-label="Search Products"
                onClick={() => setSearchOpen(true)}
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-low text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                type="button"
                aria-label="Your Wishlist"
                onClick={() => navigate('/wishlist')}
                className="relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-low text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                <Heart className={`w-5 h-5 ${route === '/wishlist' ? 'text-primary fill-primary/15' : ''}`} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-tertiary-container text-pure-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none tabular-nums">
                    {wishlist.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                aria-label="Shopping Bag"
                onClick={() => navigate('/cart')}
                className="relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-low text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                <ShoppingBag className={`w-5 h-5 ${route === '/cart' ? 'text-primary' : ''}`} />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-primary-container text-pure-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none tabular-nums">
                    {cartCount}
                  </span>
                )}
              </button>

              <a
                href={buildWhatsAppUrl('Hello CANDO, I would like to enquire about an Apple device.')}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 bg-whatsapp-green hover:bg-success-green text-pure-white px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div
            className="fixed inset-0 bg-on-surface/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="fixed top-0 left-0 bottom-0 w-[300px] max-w-[85vw] bg-pure-white shadow-2xl flex flex-col justify-between z-10 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between px-5 h-16 border-b border-border-grey">
                <div className="flex flex-col">
                  <span className="font-display text-lg font-extrabold text-on-surface leading-none">
                    CANDO GHANA
                  </span>
                  <span className="text-[10px] font-bold text-primary tracking-wider mt-1">
                    BUY. SWAP. UPGRADE.
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-low text-on-surface"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 flex flex-col gap-1">
                {[
                  ...NAV_ITEMS,
                  { label: 'FAQs & Help Center', route: '/faqs' as RoutePath },
                  { label: 'Your Wishlist', route: '/wishlist' as RoutePath },
                  { label: 'Shopping Bag', route: '/cart' as RoutePath },
                ].map((item) => {
                  const active = isNavActive(item.route);
                  return (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => navigate(item.route)}
                      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-sm font-semibold transition-colors ${
                        active
                          ? 'bg-primary-fixed/60 text-primary'
                          : 'text-on-surface hover:bg-surface-container-low'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-4 h-4 opacity-50" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4 border-t border-border-grey bg-surface-container-low flex flex-col gap-3">
              <div className="text-xs text-on-surface-variant">
                <p className="font-semibold text-on-surface">Accra, Kumasi, Akwatia &amp; Asanko Hubs</p>
                <p>Mon–Sat · 8:30 AM – 7:00 PM</p>
              </div>
              <a
                href={buildWhatsAppUrl('Hello CANDO, I need assistance from your mobile site.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-lg bg-whatsapp-green hover:bg-success-green text-pure-white text-sm font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp ({SHORT_PHONE})</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};

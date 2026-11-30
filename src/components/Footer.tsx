import React from 'react';
import { MessageCircle, MapPin, Phone, Clock, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DISPLAY_PHONE, SHORT_PHONE, buildWhatsAppUrl } from '../data/catalog';

export const Footer: React.FC = () => {
  const { navigate } = useStore();

  return (
    <footer className="bg-on-surface text-pure-white border-t border-inverse-surface mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Column 1: Brand & Contact */}
          <div className="flex flex-col gap-4">
            <div>
              <span className="font-display text-xl font-extrabold tracking-tight text-pure-white">
                CANDO
              </span>
              <p className="text-xs font-bold text-inverse-primary tracking-wider mt-0.5">
                BUY. SWAP. UPGRADE.
              </p>
            </div>
            <p className="text-sm text-surface-dim leading-relaxed">
              Ghana&apos;s independent retail destination for Brand New, UK Used, and Ghana Used Apple devices, instant phone trade-ins, and flexible installment support.
            </p>
            <div className="flex flex-col gap-2 text-sm text-surface-dim pt-1">
              <a
                href={`tel:+233257174242`}
                className="flex items-center gap-2 hover:text-pure-white transition-colors"
              >
                <Phone className="w-4 h-4 text-whatsapp-green shrink-0" />
                <span className="tabular-nums">{DISPLAY_PHONE}</span>
              </a>
              <a
                href={buildWhatsAppUrl('Hello CANDO, I have a general enquiry.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-whatsapp-green transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-whatsapp-green shrink-0" />
                <span>WhatsApp Desk ({SHORT_PHONE})</span>
              </a>
            </div>
          </div>

          {/* Column 2: Shop & Categories */}
          <div>
            <h3 className="font-display text-sm font-bold text-pure-white uppercase tracking-wider mb-4">
              Shop Catalog
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-surface-dim">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/shop')}
                  className="hover:text-pure-white transition-colors cursor-pointer"
                >
                  All Apple &amp; IT Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/iphones')}
                  className="hover:text-pure-white transition-colors cursor-pointer"
                >
                  iPhones (Brand New &amp; UK Used)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/apple-products')}
                  className="hover:text-pure-white transition-colors cursor-pointer"
                >
                  MacBooks, iPads &amp; Watches
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/shop', { category: 'AirPods' })}
                  className="hover:text-pure-white transition-colors cursor-pointer"
                >
                  AirPods &amp; Original Chargers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/wishlist')}
                  className="hover:text-pure-white transition-colors cursor-pointer"
                >
                  Saved Wishlist
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Services & Support */}
          <div>
            <h3 className="font-display text-sm font-bold text-pure-white uppercase tracking-wider mb-4">
              Services &amp; Info
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-surface-dim">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/swap-your-phone')}
                  className="hover:text-pure-white transition-colors cursor-pointer"
                >
                  Swap Your Phone (Trade-In)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/installment-plans')}
                  className="hover:text-pure-white transition-colors cursor-pointer"
                >
                  Installment Payment Plans
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/about-us')}
                  className="hover:text-pure-white transition-colors cursor-pointer"
                >
                  About CANDO Ghana
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/faqs')}
                  className="hover:text-pure-white transition-colors cursor-pointer"
                >
                  FAQs &amp; Inspection Standards
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/contact-us')}
                  className="hover:text-pure-white transition-colors cursor-pointer"
                >
                  Contact Support
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Ghana Hubs & Operating Hours */}
          <div className="flex flex-col gap-3">
            <h3 className="font-display text-sm font-bold text-pure-white uppercase tracking-wider mb-1">
              Ghana Hubs &amp; Hours
            </h3>
            <div className="flex items-start gap-2 text-sm text-surface-dim">
              <MapPin className="w-4 h-4 text-inverse-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-pure-white">Accra Hubs</p>
                <p>Circle Mall &amp; East Legon Dispatch</p>
              </div>
            </div>
            <div className="flex items-start gap-2 text-sm text-surface-dim">
              <MapPin className="w-4 h-4 text-inverse-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-pure-white">Kumasi Hub</p>
                <p>Adum Tech Commercial Center</p>
              </div>
            </div>
            <div className="flex items-start gap-2 text-sm text-surface-dim">
              <MapPin className="w-4 h-4 text-inverse-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-pure-white">Akwatia &amp; Asanko Hubs</p>
                <p>Akwatia Town Center &amp; Asanko Pickup Desk</p>
              </div>
            </div>
            <div className="flex items-start gap-2 text-sm text-surface-dim">
              <Clock className="w-4 h-4 text-whatsapp-green shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-pure-white">Mon – Sat: 8:30 AM – 7:00 PM</p>
                <p>Same-day Accra · Fast Akwatia, Asanko &amp; Kumasi dispatch</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-inverse-surface flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-surface-dim">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-whatsapp-green shrink-0" />
            <span>© {new Date().getFullYear()} CANDO Electronics Ghana. Prices listed in GH₵.</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 text-surface-dim">
            <span>MTN MoMo</span>
            <span aria-hidden="true">·</span>
            <span>Telecel Cash</span>
            <span aria-hidden="true">·</span>
            <span>Bank Transfer</span>
            <span aria-hidden="true">·</span>
            <span>Hub Pickup Cash</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

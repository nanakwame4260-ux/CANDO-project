import React from 'react';
import {
  ChevronRight,
  ArrowRight,
  Phone,
  ShieldCheck,
  Repeat,
  MessageCircle,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CANDO_IMAGES, DISPLAY_PHONE, buildWhatsAppUrl } from '../data/catalog';
import { SafeImage } from '../components/SafeImage';

export const AboutPage: React.FC = () => {
  const { navigate } = useStore();

  return (
    <div className="flex flex-col w-full">
      {/* Breadcrumb & Hero */}
      <section className="w-full bg-pure-white border-b border-border-grey/80 py-8 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-1.5 text-xs font-medium text-muted-text mb-6">
            <button type="button" onClick={() => navigate('/')} className="hover:text-primary cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-on-surface font-semibold">About Us</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Independent Ghana Electronics Retailer
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight leading-tight">
                Technology Made <span className="text-primary">More Accessible.</span>
              </h1>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-2xl">
                Welcome to CANDO—your destination for iPhones, Apple products, and IT accessories in Ghana. Discover devices matching your budget, explore transparent phone swaps, and connect directly with our specialists.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/shop')}
                  className="px-5 py-3 rounded-lg bg-primary-container hover:bg-blue-hover text-pure-white font-bold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={`tel:+233257174242`}
                  className="px-5 py-3 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface font-bold text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  <span>{DISPLAY_PHONE}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container-low border border-border-grey/80">
                <SafeImage
                  src={CANDO_IMAGES.aboutHero}
                  alt="CANDO Apple Flagship Lineup in Ghana"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Story Section */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden bg-pure-white border border-border-grey/80 shadow-sm">
              <SafeImage
                src={CANDO_IMAGES.aboutShowroom}
                alt="CANDO Showroom Testing Lounge in Accra"
                className="w-full h-[360px] object-cover"
              />
              <div className="p-4 bg-pure-white flex items-center justify-between gap-3 border-t border-border-grey/60">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-5 h-5 text-primary shrink-0" />
                  <div>
                    <p className="font-display font-bold text-sm text-on-surface">
                      Trusted Across Accra, Kumasi, Akwatia &amp; Asanko
                    </p>
                    <p className="text-xs text-muted-text">Circle Mall, East Legon, Adum, Akwatia &amp; Asanko Hubs</p>
                  </div>
                </div>
                <ShieldCheck className="w-5 h-5 text-whatsapp-green shrink-0" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">About CANDO</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface">
              More Than Just a Place to Buy Devices.
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              CANDO was built to bring clarity, transparency, and fair pricing to buying smartphones and laptops in Ghana. Whether you need a factory-sealed iPhone 16 Pro Max, a mint UK Used MacBook Air, or an affordable Ghana Used daily driver, we tell you the exact battery health and condition upfront.
            </p>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              Instead of guessing on anonymous listings, you inspect live unit photos via WhatsApp or walk straight into our Accra, Kumasi, Akwatia, or Asanko pickup desks to test every feature before completing payment.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="w-full bg-pure-white border-y border-border-grey/80 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface-container-low rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Our Mission</p>
              <h3 className="font-display text-xl font-extrabold text-on-surface mt-1">
                Quality Tech Within Reach
              </h3>
              <p className="text-sm text-on-surface-variant mt-2.5 leading-relaxed">
                Make authentic Apple and IT technology more accessible across Ghana through verified device grading, instant trade-ins, and straightforward WhatsApp support.
              </p>
            </div>
            <p className="text-xs font-semibold text-primary mt-5">
              Accessibility · Customer Choice · Verified Quality
            </p>
          </div>

          <div className="bg-surface-container-low rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Our Vision</p>
              <h3 className="font-display text-xl font-extrabold text-on-surface mt-1">
                Ghana&apos;s Most Trusted Tech Desk
              </h3>
              <p className="text-sm text-on-surface-variant mt-2.5 leading-relaxed">
                Become the benchmark electronics destination in West Africa recognized for honest battery disclosures, nationwide dispatch speed, and zero-clone integrity.
              </p>
            </div>
            <p className="text-xs font-semibold text-primary mt-5">
              Transparency · Trust · Modern Retail
            </p>
          </div>
        </div>
      </section>

      {/* 6 CANDO Advantages */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-12 lg:py-16">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface mb-8">
          Why Choose CANDO?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { num: '01.', title: 'Curated Apple & IT Inventory', body: 'iPhones, iPads, MacBooks, Watches, AirPods, chargers, and 4G LTE MiFis under one roof.' },
            { num: '02.', title: 'Explicit 3-Tier Grading', body: 'Clear distinction between Brand New (Sealed), UK Used (Grade A), and Ghana Used.' },
            { num: '03.', title: 'Transparent Phone Swaps', body: 'Trade in your current device with fair valuation and zero surprise deductions.' },
            { num: '04.', title: 'Installment Enquiries', body: 'Flexible 2, 3, 4, and 6-month structured arrangements tailored to your deposit.' },
            { num: '05.', title: 'Direct WhatsApp Verification', body: 'Receive live photos, 3uTools/Battery Health screenshots, and serial checks before payment.' },
            { num: '06.', title: 'Nationwide Ghana Delivery', body: 'Same-day courier across Accra and fast pickup or dispatch across Kumasi, Akwatia, Asanko, Takoradi & Tamale.' },
          ].map((adv) => (
            <div key={adv.num} className="bg-pure-white rounded-xl border border-border-grey/80 p-5 space-y-2">
              <p className="font-display font-bold text-base text-on-surface">
                <span className="text-primary mr-1.5">{adv.num}</span>
                {adv.title}
              </p>
              <p className="text-sm text-on-surface-variant leading-relaxed">{adv.body}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 bg-primary text-pure-white rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-extrabold">Ready to Upgrade With Peace of Mind?</h2>
            <p className="text-sm text-primary-fixed mt-1">
              Explore live inventory, start a swap appraisal, or speak with our Accra, Kumasi, Akwatia, or Asanko specialists now.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('/swap-your-phone')}
              className="px-5 py-3 rounded-lg bg-pure-white text-primary font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Repeat className="w-4 h-4" />
              <span>Swap Phone</span>
            </button>
            <a
              href={buildWhatsAppUrl('Hello CANDO, I visited your About Us page and have a question.')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-lg bg-whatsapp-green hover:bg-success-green text-pure-white font-bold text-sm inline-flex items-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import {
  ChevronRight,
  Calculator,
  MessageCircle,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, buildWhatsAppUrl, formatGHC } from '../data/catalog';
import { ALL_FAQS } from '../data/faqs';
import { SafeImage } from '../components/SafeImage';

export const InstallmentPlansPage: React.FC = () => {
  const { installmentTargetProduct, navigate } = useStore();

  const [selectedDeviceLabel, setSelectedDeviceLabel] = useState(
    installmentTargetProduct || 'iPhone 15 Pro Max (UK Used) — GH₵ 8,500'
  );
  const [devicePrice, setDevicePrice] = useState<number>(8500);
  const [depositPercent, setDepositPercent] = useState<number>(40);
  const [months, setMonths] = useState<number>(4);
  const [fullName, setFullName] = useState('Abena Osei');
  const [phone, setPhone] = useState('024 456 7890');
  const [employmentType, setEmploymentType] = useState('Salaried Employee');
  const [city, setCity] = useState('Accra');
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  useEffect(() => {
    if (installmentTargetProduct) {
      setSelectedDeviceLabel(installmentTargetProduct);
      const match = installmentTargetProduct.match(/GH₵\s*([\d,]+)/);
      if (match) {
        setDevicePrice(Number(match[1].replace(/,/g, '')));
      }
    }
  }, [installmentTargetProduct]);

  const depositGhc = Math.round((devicePrice * depositPercent) / 100);
  const balanceGhc = Math.max(0, devicePrice - depositGhc);
  const monthlyGhc = Math.round(balanceGhc / months);

  const installmentFaqs = ALL_FAQS.filter((f) => f.category === 'installment');
  const eligibleProducts = PRODUCTS.filter((p) => p.price >= 3500).slice(0, 4);

  const whatsappPayload = [
    '*CANDO GHANA — INSTALLMENT PLAN ENQUIRY*',
    '----------------------------------------',
    `📱 *Device:* ${selectedDeviceLabel}`,
    `💰 *Cash Price:* ${formatGHC(devicePrice)}`,
    `💵 *Proposed Deposit (${depositPercent}%):* ${formatGHC(depositGhc)}`,
    `📆 *Repayment Window:* ${months} Months (~${formatGHC(monthlyGhc)}/mo est.)`,
    '----------------------------------------',
    `👤 *Name:* ${fullName || 'Customer'}`,
    `📞 *WhatsApp:* +233 ${phone}`,
    `💼 *Occupation Profile:* ${employmentType}`,
    `📍 *City/Region:* ${city}`,
    '----------------------------------------',
    '_Please advise on verification & schedule confirmation._',
  ].join('\n');

  const handleChooseProduct = (name: string, price: number, cond: string) => {
    setSelectedDeviceLabel(`${name} (${cond}) — ${formatGHC(price)}`);
    setDevicePrice(price);
    document.getElementById('installment-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-pure-white border-b border-border-grey/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-1.5 text-xs font-medium text-muted-text">
          <button type="button" onClick={() => navigate('/')} className="hover:text-primary cursor-pointer">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-on-surface font-semibold">Installment Plans</span>
        </div>
      </section>

      {/* Hero with Live Breakdown */}
      <section className="w-full bg-pure-white border-b border-border-grey/80 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Flexible Purchase Enquiries · Ghana
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight leading-tight">
              Upgrade Today. <span className="text-primary">Spread Your Balance.</span>
            </h1>
            <p className="text-base text-on-surface-variant leading-relaxed max-w-2xl">
              Start with a manageable 30%–50% deposit (or trade in your current phone as down payment) and spread the remainder over 2, 3, 4, or 6 monthly payments.
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-on-surface">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-success-green" />
                Zero Prepayment Penalties
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-success-green" />
                Combine With Phone Swap
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-success-green" />
                MTN MoMo &amp; Bank Accepted
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-low rounded-2xl border border-border-grey/80 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
              Example Payment Split
            </p>
            <p className="font-display text-lg font-bold text-on-surface truncate">{selectedDeviceLabel}</p>

            {/* Segmented Bar */}
            <div className="h-3 w-full rounded-full bg-surface-container-high overflow-hidden flex my-4">
              <div
                className="bg-primary h-full transition-all"
                style={{ width: `${depositPercent}%` }}
              />
              <div
                className="bg-whatsapp-green h-full transition-all"
                style={{ width: `${100 - depositPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-pure-white rounded-xl p-3">
                <p className="text-[11px] text-muted-text">Initial Deposit</p>
                <p className="font-display font-extrabold text-sm text-primary tabular-nums mt-0.5">
                  {formatGHC(depositGhc)}
                </p>
              </div>
              <div className="bg-pure-white rounded-xl p-3">
                <p className="text-[11px] text-muted-text">Balance</p>
                <p className="font-display font-extrabold text-sm text-on-surface tabular-nums mt-0.5">
                  {formatGHC(balanceGhc)}
                </p>
              </div>
              <div className="bg-pure-white rounded-xl p-3">
                <p className="text-[11px] text-muted-text">Est. / Month</p>
                <p className="font-display font-extrabold text-sm text-success-green tabular-nums mt-0.5">
                  {formatGHC(monthlyGhc)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Eligible Devices */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
        <h2 className="font-display text-2xl font-extrabold text-on-surface mb-5">
          Popular Devices for Installments
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {eligibleProducts.map((p) => (
            <div
              key={p.id}
              className="bg-pure-white rounded-xl border border-border-grey/80 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] bg-surface-container-low overflow-hidden">
                  <SafeImage src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-xs text-muted-text">{p.defaultCondition} · {p.defaultStorage}</p>
                  <h3 className="font-display font-bold text-base text-on-surface mt-0.5">{p.name}</h3>
                  <p className="text-xs text-on-surface-variant mt-1 tabular-nums">
                    Full Price: <strong>{formatGHC(p.price)}</strong>
                  </p>
                  <p className="text-xs font-bold text-primary mt-0.5 tabular-nums">
                    ~{formatGHC(Math.round((p.price * 0.6) / 4))}/mo (40% down · 4 mo)
                  </p>
                </div>
              </div>
              <div className="p-4 pt-0">
                <button
                  type="button"
                  onClick={() => handleChooseProduct(p.name, p.price, p.defaultCondition)}
                  className="w-full py-2 rounded-lg bg-primary-fixed text-primary hover:bg-primary hover:text-pure-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Enquire for Installments
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Installment Calculator & Enquiry Form */}
      <section id="installment-form" className="max-w-7xl mx-auto w-full px-4 sm:px-6 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-pure-white rounded-2xl border border-border-grey/80 p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2.5">
              <Calculator className="w-5 h-5 text-primary" />
              <h2 className="font-display text-xl font-extrabold text-on-surface">
                Customize Your Installment Enquiry
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-on-surface mb-1.5">
                  Desired Device
                </label>
                <input
                  type="text"
                  value={selectedDeviceLabel}
                  onChange={(e) => setSelectedDeviceLabel(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface mb-1.5">
                  Estimated Device Price (GH₵)
                </label>
                <input
                  type="number"
                  min={1500}
                  step={100}
                  value={devicePrice}
                  onChange={(e) => setDevicePrice(Math.max(1000, Number(e.target.value) || 0))}
                  className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface mb-1.5">
                  Initial Deposit Percentage
                </label>
                <div className="grid grid-cols-3 gap-2 h-11">
                  {[30, 40, 50].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setDepositPercent(pct)}
                      className={`rounded-lg text-xs font-bold cursor-pointer ${
                        depositPercent === pct
                          ? 'bg-primary text-pure-white'
                          : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-on-surface mb-2">
                Preferred Repayment Window
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[2, 3, 4, 6].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonths(m)}
                    className={`py-2.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      months === m
                        ? 'bg-on-surface text-pure-white'
                        : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {m} Months
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border-grey/70">
              <div>
                <label className="block text-xs font-bold text-on-surface mb-1.5">Your Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface mb-1.5">
                  WhatsApp Number (+233)
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface mb-1.5">Occupation Type</label>
                <select
                  value={employmentType}
                  onChange={(e) => setEmploymentType(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="Salaried Employee">Salaried Employee</option>
                  <option value="Business Owner / Trader">Business Owner / Trader</option>
                  <option value="Freelancer / Creative">Freelancer / Creative</option>
                  <option value="Student (With Guarantor)">Student (With Guarantor)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface mb-1.5">City / Location</label>
                <input
                  type="text"
                  list="cando-cities"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <datalist id="cando-cities">
                  <option value="Accra" />
                  <option value="Kumasi" />
                  <option value="Akwatia" />
                  <option value="Asanko" />
                  <option value="Takoradi" />
                  <option value="Tamale" />
                </datalist>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {['Accra', 'Kumasi', 'Akwatia', 'Asanko'].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCity(c)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                        city === c
                          ? 'bg-primary text-pure-white'
                          : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Sticky WhatsApp Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 bg-pure-white rounded-2xl border border-border-grey/80 p-6 shadow-sm flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-on-surface">
              Installment Enquiry Summary
            </h3>

            <div className="bg-surface-container-low rounded-xl p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Device Price</span>
                <span className="font-bold text-on-surface tabular-nums">{formatGHC(devicePrice)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Initial Deposit ({depositPercent}%)</span>
                <span className="font-bold text-primary tabular-nums">{formatGHC(depositGhc)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Remaining Balance</span>
                <span className="font-bold text-on-surface tabular-nums">{formatGHC(balanceGhc)}</span>
              </div>
              <div className="pt-2 border-t border-border-grey flex justify-between items-baseline">
                <span className="font-semibold text-on-surface">Est. Monthly ({months}x)</span>
                <span className="font-display text-xl font-extrabold text-success-green tabular-nums">
                  {formatGHC(monthlyGhc)}
                </span>
              </div>
            </div>

            <pre className="p-3 rounded-lg bg-surface-container-high font-mono text-[11px] leading-relaxed whitespace-pre-wrap text-on-surface">
              {whatsappPayload}
            </pre>

            <a
              href={buildWhatsAppUrl(whatsappPayload)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 rounded-xl bg-whatsapp-green hover:bg-success-green text-pure-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Send Installment Enquiry</span>
            </a>

            <div className="flex items-start gap-2 text-xs text-muted-text">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>
                Final terms &amp; Ghana Card verification are confirmed privately on WhatsApp before any payment.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Installment FAQs */}
      <section className="max-w-4xl mx-auto w-full px-4 sm:px-6 pb-14">
        <h2 className="font-display text-2xl font-extrabold text-on-surface text-center mb-6">
          Installment Plan FAQs
        </h2>
        <div className="space-y-3">
          {installmentFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className="bg-pure-white rounded-xl border border-border-grey/80 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display font-bold text-sm sm:text-base text-on-surface">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted-text shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-on-surface-variant leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

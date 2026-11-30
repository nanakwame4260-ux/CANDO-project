import React, { useEffect, useState } from 'react';
import {
  ChevronRight,
  Repeat,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  BatteryCharging,
  ChevronDown,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CANDO_IMAGES, PRODUCTS, buildWhatsAppUrl, formatGHC } from '../data/catalog';
import { ALL_FAQS } from '../data/faqs';
import { SafeImage } from '../components/SafeImage';

const COSMETIC_OPTIONS = [
  { id: 'Excellent', desc: 'Flawless screen & housing, like new.' },
  { id: 'Very Good', desc: 'Minimal signs of use, 100% operational.' },
  { id: 'Good', desc: 'Moderate cosmetic wear, zero cracks.' },
  { id: 'Fair', desc: 'Visible wear or small casing scuffs.' },
  { id: 'Damaged / Faulty', desc: 'Cracked glass or hardware fault — still eligible!' },
];

export const SwapPhonePage: React.FC = () => {
  const { swapTargetModel, navigate } = useStore();

  const [currentBrand, setCurrentBrand] = useState('Apple');
  const [currentModel, setCurrentModel] = useState('iPhone 13 Pro Max');
  const [currentStorage, setCurrentStorage] = useState('128GB');
  const [batteryHealth, setBatteryHealth] = useState('88%');
  const [cosmeticCondition, setCosmeticCondition] = useState('Very Good');
  const [screenCondition, setScreenCondition] = useState('No scratches');
  const [housingCondition, setHousingCondition] = useState('Minor signs of use');
  const [functionality, setFunctionality] = useState('100% Functional');
  const [notes, setNotes] = useState('');

  const [targetCategory, setTargetCategory] = useState('iPhone');
  const [targetModel, setTargetModel] = useState(swapTargetModel || 'iPhone 15 Pro Max');
  const [targetStorage, setTargetStorage] = useState('256GB');
  const [targetCondition, setTargetCondition] = useState('UK Used Grade A');

  const [customerName, setCustomerName] = useState('Kofi Mensah');
  const [customerPhone, setCustomerPhone] = useState('024 456 7890');
  const [customerEmail, setCustomerEmail] = useState('');
  const [hub, setHub] = useState('Accra Hub (Circle / East Legon)');
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  useEffect(() => {
    if (swapTargetModel) setTargetModel(swapTargetModel);
  }, [swapTargetModel]);

  const swapFaqs = ALL_FAQS.filter((f) => f.category === 'swapping');
  const upgradeProducts = PRODUCTS.filter((p) =>
    ['iphone-15-pro-max', 'iphone-16-pro-max', 'iphone-15', 'macbook-air-m2'].includes(p.id)
  );

  const payload = [
    '*CANDO GHANA — PHONE SWAP ENQUIRY*',
    '----------------------------------------',
    `📱 *Trading In:* ${currentBrand} ${currentModel} (${currentStorage})`,
    `🔋 *Battery Health:* ${batteryHealth || 'N/A'}`,
    `✨ *Condition:* ${cosmeticCondition} | Screen: ${screenCondition} | Body: ${housingCondition}`,
    `⚙️ *Functionality:* ${functionality}`,
    notes ? `📝 *Notes:* ${notes}` : null,
    '----------------------------------------',
    `🎯 *Desired Upgrade:* ${targetModel} (${targetCategory})`,
    `💾 *Preferred Storage:* ${targetStorage}`,
    `🏷️ *Preferred Tier:* ${targetCondition}`,
    '----------------------------------------',
    `👤 *Customer:* ${customerName || 'Customer'}`,
    `📞 *WhatsApp:* +233 ${customerPhone}`,
    customerEmail ? `✉️ *Email:* ${customerEmail}` : null,
    `📍 *Inspection Hub:* ${hub}`,
    '----------------------------------------',
    '_Please share estimated trade-in range & top-up options._',
  ]
    .filter(Boolean)
    .join('\n');

  const handleSelectUpgrade = (modelName: string) => {
    setTargetModel(modelName);
    const el = document.getElementById('swap-form-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col w-full">
      {/* Breadcrumb */}
      <section className="w-full bg-pure-white border-b border-border-grey/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-1.5 text-xs font-medium text-muted-text">
          <button type="button" onClick={() => navigate('/')} className="hover:text-primary cursor-pointer">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-on-surface font-semibold">Swap Your Phone</span>
        </div>
      </section>

      {/* Hero */}
      <section className="w-full bg-pure-white border-b border-border-grey/80 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              CANDO Device Exchange Program
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight leading-tight">
              Your Old Phone. <span className="text-primary">Your Next Upgrade.</span>
            </h1>
            <p className="text-base text-on-surface-variant leading-relaxed max-w-2xl">
              Trade in your current smartphone toward any Brand New or UK Used iPhone, iPad, or MacBook. Submit your specs below for an instant transparent valuation via WhatsApp.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#swap-form-section"
                className="px-5 py-3 rounded-lg bg-primary-container hover:bg-blue-hover text-pure-white text-sm font-bold inline-flex items-center gap-2 transition-colors"
              >
                <Repeat className="w-4 h-4" />
                <span>Start Swap Enquiry</span>
              </a>
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="px-5 py-3 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface text-sm font-bold transition-colors cursor-pointer"
              >
                Explore Available Upgrades
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container-low border border-border-grey/70">
              <SafeImage
                src={CANDO_IMAGES.swapHero}
                alt="iPhone swap and trade-in upgrade valuation at CANDO"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Swap Flow */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              step: '01. Tell Us About Your Phone',
              text: 'Enter your current model, storage, battery health, and cosmetic condition.',
            },
            {
              step: '02. Choose Your Next Device',
              text: 'Pick the iPhone or MacBook upgrade you want across Brand New or UK Used tiers.',
            },
            {
              step: '03. Get Your Swap Assessment',
              text: 'Send directly to our WhatsApp specialists and verify in person at Accra, Kumasi, Akwatia, or Asanko hubs.',
            },
          ].map((item) => (
            <div key={item.step} className="bg-pure-white rounded-xl border border-border-grey/80 p-5">
              <h2 className="font-display font-bold text-base text-on-surface">{item.step}</h2>
              <p className="text-sm text-on-surface-variant mt-1.5 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Main 2-Column Swap Application Workspace */}
      <section id="swap-form-section" className="max-w-7xl mx-auto w-full px-4 sm:px-6 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Section 1: Current Device */}
            <div className="bg-pure-white rounded-2xl border border-border-grey/80 p-5 sm:p-7 flex flex-col gap-5">
              <div className="flex items-center gap-3 pb-3 border-b border-border-grey/70">
                <span className="w-8 h-8 rounded-full bg-primary text-pure-white font-bold text-sm flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <h2 className="font-display font-bold text-lg text-on-surface">
                    Tell Us About Your Current Phone
                  </h2>
                  <p className="text-xs text-muted-text">Accurate details yield faster valuation</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1.5">Device Brand</label>
                  <select
                    value={currentBrand}
                    onChange={(e) => setCurrentBrand(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="Apple">Apple</option>
                    <option value="Samsung">Samsung</option>
                    <option value="Google Pixel">Google Pixel</option>
                    <option value="Tecno / Infinix">Tecno / Infinix</option>
                    <option value="Other">Other Brand</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1.5">Phone Model</label>
                  <input
                    type="text"
                    value={currentModel}
                    onChange={(e) => setCurrentModel(e.target.value)}
                    placeholder="e.g. iPhone 13 Pro Max"
                    className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1.5">Storage Capacity</label>
                  <select
                    value={currentStorage}
                    onChange={(e) => setCurrentStorage(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {['64GB', '128GB', '256GB', '512GB', '1TB'].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1.5">Battery Health (%)</label>
                  <input
                    type="text"
                    value={batteryHealth}
                    onChange={(e) => setBatteryHealth(e.target.value)}
                    placeholder="e.g. 88% (leave blank if Android)"
                    className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface mb-2">
                  Overall Cosmetic Condition
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {COSMETIC_OPTIONS.map((opt) => {
                    const active = cosmeticCondition === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCosmeticCondition(opt.id)}
                        className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                          active
                            ? 'bg-primary-fixed/40 border-primary ring-1 ring-primary'
                            : 'bg-surface-container-low border-transparent hover:bg-surface-container'
                        }`}
                      >
                        <p className="text-xs font-bold text-on-surface">{opt.id}</p>
                        <p className="text-[11px] text-on-surface-variant mt-0.5">{opt.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-2">Screen Condition</label>
                  <div className="flex flex-wrap gap-1.5">
                    {['No scratches', 'Micro-scratches', 'Cracked glass', 'Lines/bleeding'].map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setScreenCondition(chip)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                          screenCondition === chip
                            ? 'bg-on-surface text-pure-white'
                            : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                        }`}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-2">Body &amp; Frame</label>
                  <div className="flex flex-wrap gap-1.5">
                    {['Flawless', 'Minor signs of use', 'Visible scratches', 'Dented/Bent'].map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setHousingCondition(chip)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                          housingCondition === chip
                            ? 'bg-on-surface text-pure-white'
                            : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                        }`}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface mb-2">Functional Status</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {['100% Functional', 'Minor Fault (FaceID / Mic)', 'Hardware Fault'].map((fn) => (
                    <label
                      key={fn}
                      className="flex items-center gap-2 p-3 rounded-lg bg-surface-container-low text-xs font-semibold text-on-surface cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="functionality"
                        checked={functionality === fn}
                        onChange={() => setFunctionality(fn)}
                        className="accent-primary"
                      />
                      <span>{fn}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface mb-1.5">
                  Additional Notes or Accessories (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Mention original box, past screen/battery replacements, or Face ID notes."
                  className="w-full p-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Section 2: Desired Upgrade */}
            <div className="bg-pure-white rounded-2xl border border-border-grey/80 p-5 sm:p-7 flex flex-col gap-5">
              <div className="flex items-center gap-3 pb-3 border-b border-border-grey/70">
                <span className="w-8 h-8 rounded-full bg-primary text-pure-white font-bold text-sm flex items-center justify-center shrink-0">
                  2
                </span>
                <div>
                  <h2 className="font-display font-bold text-lg text-on-surface">
                    What Would You Like to Swap For?
                  </h2>
                  <p className="text-xs text-muted-text">Pick the device you want to walk away with</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {['iPhone', 'iPad', 'MacBook', 'Apple Watch'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setTargetCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      targetCategory === cat
                        ? 'bg-on-surface text-pure-white'
                        : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1.5">Desired Model</label>
                  <input
                    type="text"
                    value={targetModel}
                    onChange={(e) => setTargetModel(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1.5">Preferred Storage</label>
                  <select
                    value={targetStorage}
                    onChange={(e) => setTargetStorage(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {['128GB', '256GB', '512GB', '1TB', 'Any Storage'].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { title: 'Brand New Sealed', sub: '0 cycles, 1-year Apple warranty' },
                  { title: 'UK Used Grade A', sub: '85%+ OEM battery, 6-mo warranty' },
                  { title: 'Ghana Used (Verified)', sub: 'Budget-friendly inspected unit' },
                  { title: 'Lowest Top-up Option', sub: 'Recommend best value tier' },
                ].map((tier) => (
                  <button
                    key={tier.title}
                    type="button"
                    onClick={() => setTargetCondition(tier.title)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      targetCondition === tier.title
                        ? 'bg-primary-fixed/40 border-primary ring-1 ring-primary'
                        : 'bg-surface-container-low border-transparent hover:bg-surface-container'
                    }`}
                  >
                    <p className="text-xs font-bold text-on-surface">{tier.title}</p>
                    <p className="text-[11px] text-on-surface-variant mt-0.5">{tier.sub}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Section 3: Contact & Hub */}
            <div className="bg-pure-white rounded-2xl border border-border-grey/80 p-5 sm:p-7 flex flex-col gap-5">
              <div className="flex items-center gap-3 pb-3 border-b border-border-grey/70">
                <span className="w-8 h-8 rounded-full bg-primary text-pure-white font-bold text-sm flex items-center justify-center shrink-0">
                  3
                </span>
                <div>
                  <h2 className="font-display font-bold text-lg text-on-surface">Contact &amp; Hub</h2>
                  <p className="text-xs text-muted-text">Select your preferred physical inspection location</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1.5">Your Full Name</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1.5">
                    WhatsApp Number (+233)
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface mb-2">
                  Preferred Inspection Hub
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {[
                    'Accra Hub (Circle / East Legon)',
                    'Kumasi Hub (Adum)',
                    'Akwatia Hub (Town Center)',
                    'Asanko Hub (Pickup Desk)',
                    'Courier Evaluation (Other Regions)',
                  ].map((h) => (
                    <label
                      key={h}
                      className="flex items-center gap-2 p-3 rounded-lg bg-surface-container-low text-xs font-semibold text-on-surface cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="swap-hub"
                        checked={hub === h}
                        onChange={() => setHub(h)}
                        className="accent-primary"
                      />
                      <span>{h}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Sticky Live Preview */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-5">
            <div className="bg-pure-white rounded-2xl border border-border-grey/80 p-5 sm:p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    Live Assessment Preview
                  </p>
                  <h3 className="font-display font-bold text-lg text-on-surface">Your Swap Summary</h3>
                </div>
                <Repeat className="w-5 h-5 text-whatsapp-green" />
              </div>

              <div className="p-3.5 rounded-xl bg-surface-container-low space-y-1">
                <p className="text-[11px] font-bold uppercase text-muted-text">Trading In</p>
                <p className="font-display font-bold text-sm text-on-surface">
                  {currentBrand} {currentModel} · {currentStorage}
                </p>
                <p className="text-xs text-on-surface-variant flex items-center gap-1.5">
                  <BatteryCharging className="w-3.5 h-3.5 text-success-green" />
                  <span>{batteryHealth || 'N/A'}</span>
                  <span>·</span>
                  <span>{cosmeticCondition}</span>
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-surface-container-low space-y-1">
                <p className="text-[11px] font-bold uppercase text-muted-text">Upgrading To</p>
                <p className="font-display font-bold text-sm text-on-surface">
                  {targetModel} · {targetStorage}
                </p>
                <p className="text-xs text-primary font-semibold">{targetCondition}</p>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase text-muted-text mb-1.5">
                  WhatsApp Payload Preview
                </p>
                <pre className="p-3 rounded-lg bg-surface-container-high text-on-surface font-mono text-[11px] leading-relaxed whitespace-pre-wrap max-h-48 overflow-y-auto">
                  {payload}
                </pre>
              </div>

              <a
                href={buildWhatsAppUrl(payload)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 rounded-xl bg-whatsapp-green hover:bg-success-green text-pure-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Submit Swap via WhatsApp</span>
              </a>

              <div className="flex items-center gap-2 text-xs text-muted-text">
                <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                <span>Zero obligation quote · Verified in person before top-up</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Upgrade Targets */}
      <section className="w-full bg-pure-white border-t border-border-grey/80 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-2xl font-extrabold text-on-surface mb-6">
            Explore Popular Upgrade Devices
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {upgradeProducts.map((p) => (
              <div
                key={p.id}
                className="bg-surface rounded-xl border border-border-grey/80 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] bg-surface-container-low overflow-hidden">
                    <SafeImage src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-muted-text">{p.defaultCondition} · {p.defaultStorage}</p>
                    <h3 className="font-display font-bold text-base text-on-surface mt-0.5">{p.name}</h3>
                    <p className="font-display font-extrabold text-primary tabular-nums mt-1">
                      {formatGHC(p.price)}
                    </p>
                  </div>
                </div>
                <div className="p-4 pt-0">
                  <button
                    type="button"
                    onClick={() => handleSelectUpgrade(p.name)}
                    className="w-full py-2 rounded-lg bg-primary-fixed text-primary hover:bg-primary hover:text-pure-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Select as Swap Target
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Swap FAQs */}
      <section className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-12">
        <h2 className="font-display text-2xl font-extrabold text-on-surface text-center mb-6">
          Phone Swapping FAQs
        </h2>
        <div className="space-y-3">
          {swapFaqs.map((faq) => {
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

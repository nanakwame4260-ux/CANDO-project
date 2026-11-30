import React, { useState } from 'react';
import {
  ChevronRight,
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  Send,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DISPLAY_PHONE, SHORT_PHONE, buildWhatsAppUrl } from '../data/catalog';
import { ALL_FAQS } from '../data/faqs';

export const ContactPage: React.FC = () => {
  const { navigate, pushToast } = useStore();

  const [fullName, setFullName] = useState('Kofi Mensah');
  const [phone, setPhone] = useState('024 456 7890');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState('Product Enquiry');
  const [subject, setSubject] = useState('iPhone 15 Pro Max UK Used Availability');
  const [orderRef, setOrderRef] = useState('');
  const [messageBody, setMessageBody] = useState(
    'Hello CANDO, please let me know if you have the UK Used iPhone 15 Pro Max in Natural Titanium with battery health above 90% in stock.'
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const contactFaqs = ALL_FAQS.filter((f) => ['o1', 'o5', 'd1', 'd2', 's1', 'w1'].includes(f.id));

  const payload = [
    '*CANDO GHANA — CUSTOMER ENQUIRY*',
    '----------------------------------------',
    `👤 *Customer:* ${fullName || 'Customer'}`,
    `📞 *Phone:* +233 ${phone}`,
    email ? `✉️ *Email:* ${email}` : null,
    `📁 *Category:* ${enquiryType}`,
    `📋 *Subject:* ${subject}`,
    `🔖 *Order Ref:* ${orderRef || 'N/A'}`,
    '----------------------------------------',
    '💬 *Message:*',
    messageBody,
    '----------------------------------------',
    '_Generated via cando.com.gh enquiry desk_',
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopyPayload = async () => {
    try {
      await navigator.clipboard.writeText(payload);
      pushToast('Enquiry Copied', 'You can also paste directly into WhatsApp.', 'success');
    } catch {
      // ignore
    }
  };

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-pure-white border-b border-border-grey/80 py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-1.5 text-xs font-medium text-muted-text mb-4">
            <button type="button" onClick={() => navigate('/')} className="hover:text-primary cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-on-surface font-semibold">Contact Us</span>
          </nav>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight">
            We&apos;re Here to Help.
          </h1>
          <p className="text-base text-on-surface-variant mt-2.5 max-w-2xl">
            Have a question about stock, live battery percentages, phone swaps, or nationwide delivery across Ghana? Message our human specialists directly.
          </p>

          {/* 4 Contact Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            <div className="bg-surface-container-low rounded-xl p-5 flex flex-col justify-between gap-4">
              <div>
                <MessageCircle className="w-6 h-6 text-whatsapp-green mb-2" />
                <h2 className="font-display font-bold text-base text-on-surface">WhatsApp Desk</h2>
                <p className="text-xs text-on-surface-variant mt-1">Live photos &amp; battery checks</p>
                <p className="font-display font-bold text-success-green mt-2 tabular-nums">{SHORT_PHONE}</p>
              </div>
              <a
                href={buildWhatsAppUrl('Hello CANDO, I need customer support.')}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 rounded-lg bg-whatsapp-green hover:bg-success-green text-pure-white text-xs font-bold text-center transition-colors"
              >
                Start Chat
              </a>
            </div>

            <div className="bg-surface-container-low rounded-xl p-5 flex flex-col justify-between gap-4">
              <div>
                <Phone className="w-6 h-6 text-primary mb-2" />
                <h2 className="font-display font-bold text-base text-on-surface">Call Direct</h2>
                <p className="text-xs text-on-surface-variant mt-1">Urgent stock &amp; hub inquiries</p>
                <p className="font-display font-bold text-primary mt-2 tabular-nums">{DISPLAY_PHONE}</p>
              </div>
              <a
                href="tel:+233257174242"
                className="py-2 rounded-lg bg-pure-white border border-border-grey text-on-surface text-xs font-bold text-center hover:border-primary transition-colors"
              >
                Call Now
              </a>
            </div>

            <div className="bg-surface-container-low rounded-xl p-5 flex flex-col justify-between gap-4">
              <div>
                <MapPin className="w-6 h-6 text-primary mb-2" />
                <h2 className="font-display font-bold text-base text-on-surface">Ghana Pickup Hubs</h2>
                <p className="text-xs text-on-surface-variant mt-1">
                  Accra (Circle &amp; East Legon), Kumasi, Akwatia &amp; Asanko
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/about-us')}
                className="py-2 rounded-lg bg-pure-white border border-border-grey text-on-surface text-xs font-bold text-center hover:border-primary transition-colors cursor-pointer"
              >
                About Hubs
              </button>
            </div>

            <div className="bg-surface-container-low rounded-xl p-5 flex flex-col justify-between gap-4">
              <div>
                <Clock className="w-6 h-6 text-success-green mb-2" />
                <h2 className="font-display font-bold text-base text-on-surface">Operating Hours</h2>
                <p className="text-xs text-on-surface-variant mt-1">Mon–Sat: 8:30 AM – 7:00 PM GMT</p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/faqs')}
                className="py-2 rounded-lg bg-pure-white border border-border-grey text-on-surface text-xs font-bold text-center hover:border-primary transition-colors cursor-pointer"
              >
                Browse 29 FAQs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Enquiry Portal */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Message Form */}
          <div className="lg:col-span-8 bg-pure-white rounded-2xl border border-border-grey/80 p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-on-surface">Send Us a Message</h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Complete the form below to generate a pre-formatted WhatsApp enquiry.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-on-surface mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface mb-1.5">
                  Phone / WhatsApp (+233)
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface mb-1.5">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface mb-1.5">Enquiry Type</label>
                <select
                  value={enquiryType}
                  onChange={(e) => setEnquiryType(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="Product Enquiry">Product Enquiry</option>
                  <option value="Order Enquiry">Order Verification (#CD)</option>
                  <option value="Delivery Question">Delivery Across Ghana</option>
                  <option value="Phone Swap / Trade-In">Phone Swap / Trade-In</option>
                  <option value="Installment Enquiry">Installment Plans</option>
                  <option value="Warranty & Returns">Warranty &amp; Testing</option>
                </select>
              </div>
              <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-on-surface mb-1.5">Subject</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1.5">
                    Order Ref (Optional)
                  </label>
                  <input
                    type="text"
                    value={orderRef}
                    onChange={(e) => setOrderRef(e.target.value)}
                    placeholder="#CD-8824"
                    className="w-full h-11 px-3 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-on-surface mb-1.5">Message</label>
                <textarea
                  rows={4}
                  value={messageBody}
                  onChange={(e) => setMessageBody(e.target.value)}
                  className="w-full p-3.5 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppUrl(payload)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 h-12 rounded-xl bg-primary hover:bg-blue-hover text-pure-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>Send Enquiry via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCopyPayload}
                className="h-12 px-5 rounded-xl bg-surface-container-low hover:bg-surface-container-high text-on-surface text-sm font-bold cursor-pointer"
              >
                Copy Message
              </button>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-text mb-1.5">
                Live WhatsApp Payload Preview
              </p>
              <pre className="p-4 rounded-xl bg-surface-container-high font-mono text-xs leading-relaxed whitespace-pre-wrap text-on-surface">
                {payload}
              </pre>
            </div>
          </div>

          {/* Right Dark Instant Chat Panel */}
          <aside className="lg:col-span-4 flex flex-col gap-5">
            <div className="bg-on-surface text-pure-white rounded-2xl p-6 space-y-5 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-whatsapp-green">
                  Fastest Response
                </span>
                <ShieldCheck className="w-5 h-5 text-whatsapp-green" />
              </div>
              <h3 className="font-display text-xl font-extrabold">Prefer Instant Chat?</h3>
              <p className="text-sm text-surface-dim leading-relaxed">
                Speak straight with our Accra, Kumasi, Akwatia, or Asanko desk for live product videos, IMEI verification, or instant swap feedback.
              </p>
              <div className="p-4 rounded-xl bg-inverse-surface">
                <p className="text-[11px] uppercase text-surface-dim">Official WhatsApp Line</p>
                <p className="font-display text-xl font-bold text-pure-white tabular-nums mt-0.5">
                  {DISPLAY_PHONE}
                </p>
              </div>
              <a
                href={buildWhatsAppUrl('Hello CANDO, I want to start an instant chat.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-whatsapp-green hover:bg-success-green text-pure-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat With Us Now</span>
              </a>
            </div>

            {/* Nationwide Logistics Coverage */}
            <div className="bg-pure-white rounded-2xl border border-border-grey/80 p-6 space-y-3">
              <h4 className="font-display font-bold text-base text-on-surface">
                Nationwide Delivery &amp; Hub Coverage
              </h4>
              <div className="space-y-2 text-xs text-on-surface-variant">
                <p>
                  <strong className="text-on-surface">Greater Accra &amp; Tema:</strong> Same-day rider dispatch (1–4 hrs)
                </p>
                <p>
                  <strong className="text-on-surface">Kumasi (Ashanti):</strong> Adum Tech Center pickup &amp; dispatch
                </p>
                <p>
                  <strong className="text-on-surface">Akwatia &amp; Asanko:</strong> Local hub collection &amp; doorstep dispatch
                </p>
                <p>
                  <strong className="text-on-surface">Takoradi, Cape Coast &amp; Sunyani:</strong> Insured next-day parcel
                </p>
                <p>
                  <strong className="text-on-surface">Tamale, Ho &amp; Northern Regions:</strong> Verified express delivery
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Common Contact FAQs */}
        <div className="max-w-4xl mx-auto mt-14">
          <h2 className="font-display text-2xl font-extrabold text-on-surface text-center mb-6">
            Quick Answers Before You Message
          </h2>
          <div className="space-y-3">
            {contactFaqs.map((faq) => {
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
        </div>
      </section>
    </div>
  );
};

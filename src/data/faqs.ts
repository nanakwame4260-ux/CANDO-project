export type FaqCategory =
  | 'all'
  | 'products'
  | 'conditions'
  | 'orders'
  | 'delivery'
  | 'swapping'
  | 'installment'
  | 'warranty';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  categoryLabel: string;
  question: string;
  answer: string;
  actionLabel?: string;
  actionRoute?: string;
}

export const FAQ_CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: 'all', label: 'All Questions' },
  { id: 'products', label: 'Products & Authenticity' },
  { id: 'conditions', label: 'Device Conditions' },
  { id: 'orders', label: 'Orders & WhatsApp' },
  { id: 'delivery', label: 'Delivery Across Ghana' },
  { id: 'swapping', label: 'Phone Swapping' },
  { id: 'installment', label: 'Installment Plans' },
  { id: 'warranty', label: 'Warranty & Returns' },
];

export const ALL_FAQS: FaqItem[] = [
  {
    id: 'p1',
    category: 'products',
    categoryLabel: 'Products & Authenticity',
    question: 'What types of products does CANDO sell?',
    answer:
      'CANDO specializes in genuine Apple products (iPhones, MacBooks, iPads, Apple Watches, AirPods, and accessories) as well as essential IT hardware like 4G LTE MiFi routers and official fast chargers. Every product is factory unlocked for all Ghanaian networks (MTN, Telecel, and AT).',
    actionLabel: 'Browse Shop',
    actionRoute: '/shop',
  },
  {
    id: 'p2',
    category: 'products',
    categoryLabel: 'Products & Authenticity',
    question: 'Are all CANDO iPhones and Apple products original and unlocked?',
    answer:
      'Yes. We strictly source authentic Apple devices—zero clones, bypassed units, or hidden carrier locks. Every iPhone and MacBook is serial-checked on Apple coverage portals and diagnostic-verified before listing.',
  },
  {
    id: 'p3',
    category: 'products',
    categoryLabel: 'Products & Authenticity',
    question: 'Can I request live photos, battery percentage, or serial numbers before paying?',
    answer:
      'Absolutely. Simply tap "Chat on WhatsApp" on any product card or contact 0257174242. Our Accra or Kumasi hub technicians will send real-time photos, 3uTools/Battery Health screenshots, and verify stock before you place your order.',
  },
  {
    id: 'p4',
    category: 'products',
    categoryLabel: 'Products & Authenticity',
    question: 'What accessories come inside the box for UK Used and Ghana Used iPhones?',
    answer:
      'All UK Used and Ghana Used phones include a quality-tested charging cable and a CANDO inspection verification card. Brand New units come in their original factory-sealed Apple packaging with all factory contents intact.',
  },
  {
    id: 'c1',
    category: 'conditions',
    categoryLabel: 'Device Conditions',
    question: 'What is the difference between Brand New, UK Used, and Ghana Used?',
    answer:
      'Brand New devices are factory-sealed with 100% battery health and 0 charge cycles. UK Used (Home Used) are pristine Grade A/A+ pre-owned units imported from the UK with 85%+–95% original OEM battery and zero unauthorized repairs. Ghana Used devices are clean, locally traded phones tested across 30+ hardware checkpoints for maximum budget value.',
  },
  {
    id: 'c2',
    category: 'conditions',
    categoryLabel: 'Device Conditions',
    question: 'What minimum battery health percentage can I expect on UK Used iPhones?',
    answer:
      'CANDO guarantees at least 85%+ original Apple battery health on all UK Used iPhones, with most flagship iPhone 14 Pro, 15, and 15 Pro Max inventory ranging between 90% and 97%. We never use boosted or altered battery chips.',
  },
  {
    id: 'c3',
    category: 'conditions',
    categoryLabel: 'Device Conditions',
    question: 'Have UK Used phones been opened or had screens/batteries replaced?',
    answer:
      'We prioritize un-opened, factory-original UK Home Used units with original True Tone, Face ID, and factory seals intact. If any unit has ever had a verified Apple service part, it is explicitly disclosed upfront before purchase.',
  },
  {
    id: 'c4',
    category: 'conditions',
    categoryLabel: 'Device Conditions',
    question: 'What is CANDO’s 30-Point Hardware Inspection?',
    answer:
      'Before listing or handing over any device, our specialists check Face ID/Touch ID, True Tone, front & telephoto cameras, microphones, speakers, cellular signal bands, Wi-Fi/Bluetooth, charging port wattage, battery cycle count, and cosmetic chassis integrity.',
  },
  {
    id: 'o1',
    category: 'orders',
    categoryLabel: 'Orders & WhatsApp',
    question: 'How does ordering via WhatsApp work at CANDO?',
    answer:
      'Add your preferred device and storage tier to your CANDO Shopping Bag, proceed through Checkout to select delivery or hub pickup, and submit. Your pre-formatted order summary with a unique #CD reference opens directly in WhatsApp (0257174242) so a real specialist confirms stock, verifies serial details, and finalizes payment.',
    actionLabel: 'View Shopping Bag',
    actionRoute: '/cart',
  },
  {
    id: 'o2',
    category: 'orders',
    categoryLabel: 'Orders & WhatsApp',
    question: 'Do I have to enter my card number or MoMo PIN on the website?',
    answer:
      'Never. CANDO does not collect credit card numbers or Mobile Money PINs on this website. Payment via MTN MoMo, Telecel Cash, Bank Instant Transfer, or cash at pickup is arranged transparently only after your CANDO specialist confirms live stock on WhatsApp.',
  },
  {
    id: 'o3',
    category: 'orders',
    categoryLabel: 'Orders & WhatsApp',
    question: 'What payment methods does CANDO accept in Ghana?',
    answer:
      'We accept MTN Mobile Money (MoMo), Telecel Cash, Ghana Interbank Instant Transfers (Fidelity, Ecobank, GCB, Stanbic, Absa), and Cash/POS upon physical hub collection in Accra, Kumasi, Akwatia, or Asanko.',
  },
  {
    id: 'o4',
    category: 'orders',
    categoryLabel: 'Orders & WhatsApp',
    question: 'Can I reserve a device before visiting the shop?',
    answer:
      'Yes! Placing a Checkout enquiry via WhatsApp lets our team tag and hold your chosen model and storage option at our Accra (Circle Mall / East Legon), Kumasi (Adum), Akwatia, or Asanko desk prior to your arrival.',
  },
  {
    id: 'o5',
    category: 'orders',
    categoryLabel: 'Orders & WhatsApp',
    question: 'What are CANDO’s operating hours?',
    answer:
      'Our hubs and WhatsApp enquiry desk operate Monday to Saturday from 8:30 AM to 7:00 PM GMT. Enquiries submitted on Sunday or late evening are queued first thing Monday morning.',
  },
  {
    id: 'd1',
    category: 'delivery',
    categoryLabel: 'Delivery Across Ghana',
    question: 'How fast is delivery within Accra and Tema?',
    answer:
      'Orders confirmed before 3:00 PM in Greater Accra and Tema typically qualify for same-day courier dispatch (1–4 hours depending on traffic and area such as East Legon, Airport, Osu, Spintex, Cantonments, or Tema).',
  },
  {
    id: 'd2',
    category: 'delivery',
    categoryLabel: 'Delivery Across Ghana',
    question: 'Do you deliver outside Accra, such as Kumasi, Akwatia, Asanko, Takoradi, or Tamale?',
    answer:
      'Yes! Besides direct pickups at our Kumasi Adum Tech Center, Akwatia Hub, and Asanko Hub, we dispatch insured next-day parcels to Takoradi, Cape Coast, Sunyani, Ho, Koforidua, and Tamale via trusted courier and VIP/STC Express parcel partners.',
  },
  {
    id: 'd3',
    category: 'delivery',
    categoryLabel: 'Delivery Across Ghana',
    question: 'Can I pick up and test my phone in person?',
    answer:
      'Definitely. Select "Hub Self-Collection" at Checkout to visit our Accra hubs (Circle Mall or East Legon), Kumasi Adum Tech Center, Akwatia Hub, or Asanko Hub, where you can unbox, test Face ID, cameras, and insert your SIM before paying.',
  },
  {
    id: 'd4',
    category: 'delivery',
    categoryLabel: 'Delivery Across Ghana',
    question: 'How much does delivery cost?',
    answer:
      'Hub self-collection is always free. Accra & Tema rider dispatch generally ranges between GH₵ 40 and GH₵ 80 depending on distance, while regional parcel fees are confirmed upfront on WhatsApp with zero hidden charges.',
  },
  {
    id: 's1',
    category: 'swapping',
    categoryLabel: 'Phone Swapping',
    question: 'Which phones are eligible for a CANDO Swap / Trade-In?',
    answer:
      'We primarily accept iPhones (iPhone X up to iPhone 15 series) as well as clean flagship Samsung Galaxy, Google Pixel, and select Android smartphones. Even devices with minor cosmetic wear or cracked glass can still receive an assessment.',
    actionLabel: 'Start Swap Enquiry',
    actionRoute: '/swap-your-phone',
  },
  {
    id: 's2',
    category: 'swapping',
    categoryLabel: 'Phone Swapping',
    question: 'How is my old phone valued for a swap?',
    answer:
      'Valuation depends on 4 transparent criteria: Model & Storage Capacity, Originality of Screen/Battery/Parts, Cosmetic Housing Condition, and Full Functionality (Face ID, speakers, cameras, and zero iCloud lock). Submit the Swap form for an instant estimate range.',
  },
  {
    id: 's3',
    category: 'swapping',
    categoryLabel: 'Phone Swapping',
    question: 'Must I remove my iCloud / Apple ID before swapping?',
    answer:
      'Yes. For your security and smooth transfer, Find My iPhone and your Apple ID (or Google FRP lock on Android) must be signed out during the physical hub check. Our technicians can guide you through backing up and wiping your data safely.',
  },
  {
    id: 's4',
    category: 'swapping',
    categoryLabel: 'Phone Swapping',
    question: 'Can I swap outside Accra if I live in Kumasi, Akwatia, Asanko, or another region?',
    answer:
      'Yes! You can visit our Kumasi Adum Tech Center, Akwatia Hub, or Asanko Hub for physical inspection, or speak with our WhatsApp team to coordinate verified courier swap evaluation.',
  },
  {
    id: 'i1',
    category: 'installment',
    categoryLabel: 'Installment Plans',
    question: 'How do CANDO flexible installment plans work?',
    answer:
      'Pick any eligible device, start with an affordable initial deposit (typically 30%–50%), and spread your remaining balance across 2, 3, 4, or 6 monthly payments. Use our Installment Calculator to preview estimated payments and send a direct WhatsApp enquiry.',
    actionLabel: 'Installment Calculator',
    actionRoute: '/installment-plans',
  },
  {
    id: 'i2',
    category: 'installment',
    categoryLabel: 'Installment Plans',
    question: 'What documents or requirements are needed for an installment enquiry?',
    answer:
      'After submitting your enquiry, our specialist confirms exact eligibility—typically a valid Ghana Card, verifiable active phone number, proof of regular income/employment or business, and your preferred initial deposit.',
  },
  {
    id: 'i3',
    category: 'installment',
    categoryLabel: 'Installment Plans',
    question: 'Can I combine a Phone Swap with an Installment Plan?',
    answer:
      'Yes! Many customers use the trade-in value of their current phone as part or all of their initial down payment, then spread the remaining balance over 2 to 6 months. Mention this in your WhatsApp chat for a tailored bundle.',
  },
  {
    id: 'i4',
    category: 'installment',
    categoryLabel: 'Installment Plans',
    question: 'Is there a penalty if I pay off my installment balance early?',
    answer:
      'Never. You can clear your remaining installment balance early at any point without prepayment penalties.',
  },
  {
    id: 'w1',
    category: 'warranty',
    categoryLabel: 'Warranty & Returns',
    question: 'What warranty do I receive when buying from CANDO?',
    answer:
      'Brand New Apple devices carry their 1-Year Apple International Hardware Warranty. UK Used devices include a 6-Month CANDO Hardware Warranty, and Ghana Used devices include a 3-Month CANDO Hardware Warranty covering manufacturing defects.',
  },
  {
    id: 'w2',
    category: 'warranty',
    categoryLabel: 'Warranty & Returns',
    question: 'What does the CANDO Warranty cover and exclude?',
    answer:
      'Warranty covers genuine internal hardware malfunctions, motherboard issues, and unforeseen component failures not caused by user impact. Physical drops, cracked screens, liquid submersion, or third-party unauthorized repairs are excluded.',
  },
  {
    id: 'w3',
    category: 'warranty',
    categoryLabel: 'Warranty & Returns',
    question: 'What if I notice an issue shortly after receiving my device?',
    answer:
      'Contact us immediately on WhatsApp (0257174242) with your order reference (#CD). We provide a priority 7-day diagnostic swap window if a verified hardware defect appears under normal usage.',
  },
  {
    id: 'w4',
    category: 'warranty',
    categoryLabel: 'Warranty & Returns',
    question: 'Does CANDO provide a physical receipt or invoice?',
    answer:
      'Yes. Every completed purchase, swap, or installment deposit receives an official CANDO stamped invoice detailing your device model, IMEI/serial number, condition tier, and warranty period.',
  },
];

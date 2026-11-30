export type ConditionTier = 'Brand New' | 'UK Used' | 'Ghana Used';

export type ProductCategory =
  | 'iPhones'
  | 'iPads'
  | 'MacBooks'
  | 'Apple Watches'
  | 'AirPods'
  | 'Accessories'
  | 'Other IT Brands';

export type AvailabilityHub =
  | 'Accra Hub'
  | 'Kumasi Hub'
  | 'Akwatia Hub'
  | 'Asanko Hub'
  | 'Nationwide Courier';

export interface ConditionOption {
  tier: ConditionTier;
  label: string;
  price: number;
  batteryHealth: string;
  warranty: string;
  summary: string;
}

export interface ColorOption {
  name: string;
  hex: string;
  ringHex?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  shortName: string;
  brand: string;
  category: ProductCategory;
  defaultCondition: ConditionTier;
  price: number;
  originalPrice?: number;
  batteryHealth: string;
  defaultStorage: string;
  storageOptions: { size: string; delta: number }[];
  colors: ColorOption[];
  image: string;
  gallery: { label: string; url: string }[];
  conditionOptions: ConditionOption[];
  hubs: AvailabilityHub[];
  inStock: boolean;
  isPopular?: boolean;
  rating: number;
  reviewCount: number;
  badgeText: string;
  shortDescription: string;
  highlights: string[];
  specs: ProductSpec[];
}

export const WHATSAPP_NUMBER = '233257174242';
export const DISPLAY_PHONE = '+233 25 717 4242';
export const SHORT_PHONE = '0257174242';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatGHC(amount: number): string {
  return `GH₵ ${amount.toLocaleString('en-GH')}`;
}

export const CANDO_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrBZMYZBPGynSKfF1HrRxlOoec-19UqrphObvPQjqeDvgK79aZZVMPPYPLd-JYtggVqsslG0qQWIGkdhMpNbG8BHKCn54HZaulSFagPu3rpCvZXe_OIR4nJqFwacmiHNfBSBKeiPVe1qGB_LNfP4q2gtUO7ovPN2o8z-XnAQg6P4NKy6Gt6tuhTcHWe33-V1jJfV7ZfKa65KolZ2fOhxQPaLinXOfo8MrsRHgg7dTwddTqEpMF2FkpTUpqg',
  homeHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC-ysaPFNYUybHyt9qwuPop5tXrY8lQfllDbdtRKKY80ElU32lOq8dqH6iJ5VamzVqlH5D1ZGYXziK6AWy8K4PdAR-dUH1mk9nITG2tboHgrI3EqvtxpPQl53DPpD_9asvurHxkhypHFth-rwZ_fnEBJKXz7xcXxY5Ufio5Avc0Gcou8VwysU9t5cMXcmEkvtpRpigacfqKap1goY9NlcG6fGsCqQxc4TrvK_NDV3s',
  swapPromo:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDZr-B2JLmaEw3kfuQ-P8ukQe3HFZb_T8dGF26akcipBH9MDoqrJW-Uourc7C8uK6GRXhB8vgw1gRJYaH0SGtUBAMvhlsiJceuZjSCGYBPkNxQ60NeH2Kv7QK9CBv9WG73JctO2UEMHlacvfj_XZJZKO8urVj16piiZuX7IMzb70R-6KrvqS91cXAEqTzmO0AEwx2-kjTgPm_2y_8vxT-GJ8kgScrzY4SlOaysOs44',
  shopHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDRjVqQXaHWINt0jvdRAN_H_NLFttwFKsS85Pdwri9T9NyipTqnniTPhwR-NL1hLKJlNK8o_lGdLhAlyW7GokhJ92zak6KmDGJgCElotCLAc91lo38iRJelqhU3d6MZQ9obsrEyTRu3qxVgvdUdl6nC3nRhdXkS6wSkRXhThqD6RBUQc7wXaTw6MrOA0L37NzX4BoCrUgj5OkqJTi5KHWRyWQ2bvJl3msfeKYYD4pM',
  aboutHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAmrpIHFH_OV1A7aaULsdnGAXTA95dhNg7-94lqidltWhjE9TEnx5IAt_m2RHJhjsuoUMebeqTYDA74JF6YIdywV3KsvcPwHFxRPJj0Z01XUnIS4KQ8oDvKME5QgIi0k7AcaEysykyJy4ca_ZIcy01OzDxbfhR8jdFE83KI-nJviE32ifBH_HqYypZ1fzbQpSO5FGIM0Wux8sQnXHxt9YMZVN-TpC9omcfiMoixq5U',
  aboutShowroom:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAq3iB8zu94XtPplIzsWncF-V0xEjvYCsDPri7USyM7EExwP7gYjFQeRDTDSZ7lM_m_p3Qcn-I6xvwzqCsp1Ke-p4NzbfSi18hZD-BHA4-1xT5tRGjzngdIupFgBfN68OQPwZ9Mn9tBf2h50ih4kZJRYe7XrZQovAl9xJddX3EOMeqU0EpneQvu_zbxIFHFxRB0zCQlkQpO5JvHAD5t0eQP6YY5AMzPJ3Te2eQ6k0s',
  swapHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA9l5YYH807n1QExm7NrgvCZUdH4b1rUIEViCykaWw9xhhK14Tjd6SmAyxkmdSQZeYucEBdzXAL4XbCuwnzPZ_vfZmtTJB4o1VZqeQ_KuIypPWmChqWZuYWPuY69xns4pUBiAMXGD77-sTq4bFkfy8Nu5PNcPNNvQUaFvrSvgv_10rheHmPxnQhCZrQJGP7D8dEXvliaIx6nQ3-rZDLhaCrasfbbaVq16_AyWpDzaw',
  catIPhones:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBA0c7s9KArdugqO6KFcEo7wAM6G2N6sD1pRb5m4PgEiMJGwnfYGvBTAkdZPLBPkqWMInXClSQ21NlpsDtbtTpb4FlmiD6HCNgrl8siJV82_UHarcpdjBX6UbDOmnNqT9qXXSuduIHB8md83LirY9uvejlEWpkqJWdcgDmp-vZhLb-JN2Ic_AmUUkPcPRj5rafzvwtSj4gEbGLpU_k7YePZm-RgQUAHe8SqpUJn9pU',
  catIPads:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBnkFCCvnMJb4oIJ2RooOK30V7n2kF6huUzLVKIEF9lLGIsBC6VnqiU2QVYz6eMmr6bOw2UEmCEWj1cDX3EsvHIjOVioiB9HVc4T8jC5bHMmrIh9pB4VUaM16YESmVAB6SeZccxwauzN5C10kSjKkNaB8sNdQImI6oGqXeik7hWtw4z66TFL0uL7RkbsJ-Rr3Dw0TAF4YpeXtDf1d_YYI1j6fHXeUGAH_nPKyb6Vmc',
  catMacBooks:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBg-weopJ2x6EWZ0XaZnvIOHAa2voEhIQNVDGMDbJR6vAoTe8YwxumTZcE7XnB7t07J-qnDJNM0naiNS0uTfilafTlLTq0BItTIpbG3gGvf1YVlrbLRSQJydO91-X38voN1seQD6GjcU9M9LjpSmsIf8167Y4H6IyizJZKSM_GnnJQRgZvm_cEke9SkiCV1IwH9KLsYwJiwqrrPxYOKfwNfJ0fPvmnzo-cg1iJJuOs',
  catWatches:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAcnEjvoo87Xa14BcTxdxEIMv2e1X93KVbFkiUqtdc3gB5JioNFQYp43UhMZQTQu7n0SE5pOBCndv7p1_atkL40GrJHmu2pkpwRL-e24-AF3W1nSLCJ7-aEcVWpd2Wd9x2byrlmVzfnucRHHMeeOo_TyDO-IrWWd5wyPI7oJuJqU4NciWhRde069N5edx2fRgbv56lsZY5w5g1AcO3TrTdUd2KXwfCFGQ_4hEotDEA',
  catAirPods:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCu19rS3aG3D_iMZt5WlCO-vdHYpjrijjxqeVaY9aH8gsrjMO-e57RyGL3uq35hSieQa5V_PeHWLBwBaVb9RN74sUsuryq0bWEFH4KNaUr8j4Auc_CNB7juPIateMly73nImZJTrOIdmPR7yyIbL8GD8llvvMofg4YsHGKDiD_Jm_T8E8LjvNQ2cW7k8BzobUL2chhdW_KdVNWrQmUKXxzwnV76PAJ3txO7TXWJAf4',
  catAccessories:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCTUS__BhQE_-zesGSgGw4irk6KmfmHxwBr9TFXE-zOm65Ixu8PG8uPzzuZyr_CdFZjOsGF633wQWjIxMlBqZwTxuwXz0-q-ekp8C9SV39otA8FniMl4Bzg30d4GdakpIn0EW_lCL4d12ks_QkqolDrN1mmKd4elQoVRf4o3VlFd_XCJwZTqks1x4-oXnepU0b6gxoaqBNjlLlnLXHE-8bOcVE0m3jju1QbjtYJrro',
};

export const PRODUCTS: Product[] = [
  {
    id: 'iphone-15-pro-max',
    sku: 'CANDO-IP15PM-256-NT',
    name: 'iPhone 15 Pro Max',
    shortName: 'iPhone 15 Pro Max',
    brand: 'Apple',
    category: 'iPhones',
    defaultCondition: 'UK Used',
    price: 8500,
    originalPrice: 9800,
    batteryHealth: '94% Battery Health',
    defaultStorage: '256GB',
    storageOptions: [
      { size: '256GB', delta: 0 },
      { size: '512GB', delta: 950 },
      { size: '1TB', delta: 1950 },
    ],
    colors: [
      { name: 'Natural Titanium', hex: '#A8A59E' },
      { name: 'Blue Titanium', hex: '#2F4259' },
      { name: 'Black Titanium', hex: '#232426' },
      { name: 'White Titanium', hex: '#EAE8E3' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCzePRWK2nyVZWSNXIowTRnwXQPPTpRqbiP_bRpriNlvzne5K9srl1KHA1iKcx_qwr417g6wmJWqx5b28KhpXOKAE51YsGgKguCl5opd16DgBo8oP55adOUeoCOGHF1jfePQYUdjIT22dS2wUZuA81xYg_4jN_VsVX2626scTDaaxpJt4vqKERWVxO0Gp-ZR_9x4EXbVo-Bfkjs-wwEt2agbINVGOd1C1YtO2eRTUU',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzePRWK2nyVZWSNXIowTRnwXQPPTpRqbiP_bRpriNlvzne5K9srl1KHA1iKcx_qwr417g6wmJWqx5b28KhpXOKAE51YsGgKguCl5opd16DgBo8oP55adOUeoCOGHF1jfePQYUdjIT22dS2wUZuA81xYg_4jN_VsVX2626scTDaaxpJt4vqKERWVxO0Gp-ZR_9x4EXbVo-Bfkjs-wwEt2agbINVGOd1C1YtO2eRTUU',
      },
      {
        label: 'Front Display',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJQP9BevaBqnl_F0HqivZSqkLNBQx9gvmiF0JMOu5Xp4clAOdsqxY2zCCktqyRJs4ssXS1ufpOcLSeGPBv17Esjj_rSURbL98SQkDWJGoGsIiyYX9E03iZzg86ytGtuXmGPWKhVrLAUs1tr_SLzGgli-ILOJmLTZuKUziLOefJ5Rb6kKFPmpcDHKjVrkD6O9oP9iGyTD5sE-XWw1NoQXl6J6lSUmHfAZX3ZwnmlvM',
      },
      {
        label: 'Titanium Back',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIFHSR_j6k725-7HM4pYPZJDsSvXk0N9Zjt7QXLLpujrvlqfkTqjXrnwN_-Kxptd_gczaogOR3Idp7GHXV8xCOJNi6lGIvpoySvmVoucUKKbVzcEcqMOKIjFO1f_t6L7N3xRCttmg_zqIKYqqQ9d6v1Ec2iCV5Ijja9LjjKWFBP8iCsyvp5EE3nK8fA0DbhSk0n9qOITTR2fCI0yXTo4DgJa3-bKWlzoOSCUAzyzQ',
      },
      {
        label: 'Side Profile',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbfWUInn6d589oxBUfQ1qQr869Y6lZX4Kwf4dY9RK70emR1UKDd1WHTPAkbNI3NzadBxFlnK-WEcg_xU6A4fJCHYzAeUYJywMnbmtrxHG1oapPjsoLK3-s2jM54VXxSJS2iGQ6TrEPK-c0Yxtf-OX63IEg-PXyftITkiv_T8JtZ33YuyKMTxcc5VI0U3Fa7Xg0aU0gbBK9tp_IEpSbszXKzEb4fzci0j_BGpM-3sE',
      },
      {
        label: '5x Telephoto Lens',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJIiY5sxhhRN0v2Da8eOh8nWg-BAiD7Y24RPYJQGOJMT639IWSMNVxt4y8FYHbWsyLCN6GjFNEpgqXvH6b9pcMeacKokp6424G7qiFPbgfulI2XR_P6lZs0dieV52ZGShjHQaisQLM5NN57beMCRpCS1ycSO_wWAyK0Ag5GNjaGBcXCsz3OI-dQg4MAS5QqjVcqG5WcIlwRaqQdkPUtr57k5NVFD-QJtPFKSOSGSw',
      },
    ],
    conditionOptions: [
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 8500,
        batteryHealth: '94% Battery Health',
        warranty: '6 Months CANDO Hardware Warranty',
        summary: 'Mint cosmetic grade, zero scratches, original OEM parts verified.',
      },
      {
        tier: 'Brand New',
        label: 'Brand New (Factory Sealed)',
        price: 11200,
        batteryHealth: '100% Battery Health (0 Cycles)',
        warranty: '1-Year Apple Warranty + CANDO Verification',
        summary: 'Factory-sealed Apple box with pull-tabs intact.',
      },
      {
        tier: 'Ghana Used',
        label: 'Ghana Used (Verified)',
        price: 7600,
        batteryHealth: '87% Battery Health',
        warranty: '3 Months CANDO Hardware Warranty',
        summary: 'Clean locally traded unit, 30-point diagnostic passed.',
      },
    ],
    hubs: ['Accra Hub', 'Kumasi Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    isPopular: true,
    rating: 4.9,
    reviewCount: 38,
    badgeText: 'UK Used · Grade A',
    shortDescription:
      'Aerospace-grade Titanium chassis, A17 Pro chip, and pro-level 5x Optical Telephoto camera—verified and factory unlocked for all Ghanaian networks.',
    highlights: [
      'A17 Pro chip with 6-core GPU for console-grade performance and pro video workflows',
      '6.7-inch Super Retina XDR OLED display with 120Hz ProMotion and Always-On mode',
      'Pro camera system featuring 48MP Main sensor and 5x Telephoto zoom at 120mm',
      'USB-C port with USB 3 transfer speeds up to 10Gb/s and Action button',
      'Factory Unlocked — Works seamlessly with MTN Ghana, Telecel, and AT 4G/LTE & eSIM',
    ],
    specs: [
      { label: 'Display', value: '6.7" Super Retina XDR OLED, 120Hz ProMotion' },
      { label: 'Processor', value: 'Apple A17 Pro (3nm, 6-core GPU)' },
      { label: 'Camera', value: '48MP Main + 12MP Ultra Wide + 12MP 5x Telephoto' },
      { label: 'Chassis & Glass', value: 'Grade 5 Titanium & Ceramic Shield' },
      { label: 'SIM Support', value: 'Physical Nano-SIM + Dual eSIM (Factory Unlocked)' },
      { label: 'Connector', value: 'USB-C (USB 3, 10Gbps) + MagSafe 15W' },
    ],
  },
  {
    id: 'iphone-16-pro-max',
    sku: 'CANDO-IP16PM-256-DT',
    name: 'iPhone 16 Pro Max',
    shortName: 'iPhone 16 Pro Max',
    brand: 'Apple',
    category: 'iPhones',
    defaultCondition: 'Brand New',
    price: 15500,
    originalPrice: 16800,
    batteryHealth: '100% Battery Health',
    defaultStorage: '256GB',
    storageOptions: [
      { size: '256GB', delta: 0 },
      { size: '512GB', delta: 1400 },
      { size: '1TB', delta: 2800 },
    ],
    colors: [
      { name: 'Desert Titanium', hex: '#B89E8A' },
      { name: 'Natural Titanium', hex: '#A8A59E' },
      { name: 'Black Titanium', hex: '#232426' },
      { name: 'White Titanium', hex: '#EAE8E3' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA3NRy9DSsuyiIt97nfVzChufj08SUxrruomruWsqlkl_1ZEG_TpB8lHKUWREAn7bsyVg-WwqGqlL94MAhDdLgdq0KdO6O6IuRRirdJuI3dnT3ki3Eety1ch_fW5dVKagHxtgGy2qFjo6NFCEo9EZ8XtAGUlQdybJpihhcuBOqjSpWB6ifLma_4Y-baa1hNqFsYC60KkyHnyX6RnPXFZamXbG9k7XSeee7EGAFRRX4',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3NRy9DSsuyiIt97nfVzChufj08SUxrruomruWsqlkl_1ZEG_TpB8lHKUWREAn7bsyVg-WwqGqlL94MAhDdLgdq0KdO6O6IuRRirdJuI3dnT3ki3Eety1ch_fW5dVKagHxtgGy2qFjo6NFCEo9EZ8XtAGUlQdybJpihhcuBOqjSpWB6ifLma_4Y-baa1hNqFsYC60KkyHnyX6RnPXFZamXbG9k7XSeee7EGAFRRX4',
      },
      {
        label: 'Titanium Showcase',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-ysaPFNYUybHyt9qwuPop5tXrY8lQfllDbdtRKKY80ElU32lOq8dqH6iJ5VamzVqlH5D1ZGYXziK6AWy8K4PdAR-dUH1mk9nITG2tboHgrI3EqvtxpPQl53DPpD_9asvurHxkhypHFth-rwZ_fnEBJKXz7xcXxY5Ufio5Avc0Gcou8VwysU9t5cMXcmEkvtpRpigacfqKap1goY9NlcG6fGsCqQxc4TrvK_NDV3s',
      },
    ],
    conditionOptions: [
      {
        tier: 'Brand New',
        label: 'Brand New (Factory Sealed)',
        price: 15500,
        batteryHealth: '100% Battery Health (0 Cycles)',
        warranty: '1-Year Apple International Warranty',
        summary: 'Sealed flagship box with Camera Control and A18 Pro chip.',
      },
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 11500,
        batteryHealth: '98% Battery Health',
        warranty: '6 Months CANDO Hardware Warranty',
        summary: 'Pristine open-box UK stock, tested by Accra diagnostic bench.',
      },
    ],
    hubs: ['Accra Hub', 'Kumasi Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    isPopular: true,
    rating: 5.0,
    reviewCount: 24,
    badgeText: 'Brand New · Sealed',
    shortDescription:
      '6.9-inch Super Retina XDR display, A18 Pro chip, Camera Control button, and 4K 120fps Dolby Vision capture.',
    highlights: [
      'A18 Pro chip engineered for Apple Intelligence and peak efficiency',
      'Largest 6.9-inch Super Retina XDR display with ultra-thin borders',
      'Dedicated Camera Control button for instant tactile shutter & zoom',
      '4K 120fps Dolby Vision video with studio-quality four-mic array',
    ],
    specs: [
      { label: 'Display', value: '6.9" Super Retina XDR OLED, 120Hz' },
      { label: 'Processor', value: 'Apple A18 Pro' },
      { label: 'Camera', value: '48MP Fusion + 48MP Ultra Wide + 5x Telephoto' },
      { label: 'Battery Life', value: 'Up to 33 hours video playback' },
      { label: 'SIM Support', value: 'Physical Nano-SIM + eSIM (Unlocked)' },
    ],
  },
  {
    id: 'iphone-16-plus',
    sku: 'CANDO-IP16PL-128-UM',
    name: 'iPhone 16 Plus',
    shortName: 'iPhone 16 Plus',
    brand: 'Apple',
    category: 'iPhones',
    defaultCondition: 'Brand New',
    price: 8500,
    batteryHealth: '100% Battery Health',
    defaultStorage: '128GB',
    storageOptions: [
      { size: '128GB', delta: 0 },
      { size: '256GB', delta: 1100 },
    ],
    colors: [
      { name: 'Ultramarine', hex: '#4B6EE8' },
      { name: 'Teal', hex: '#48908E' },
      { name: 'Black', hex: '#232426' },
      { name: 'White', hex: '#F4F4F2' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC-itwF82fp1oaW-kcIEbWOL7rcqikxdHG11cCU5_N68LupNP912ijyeWonCLYVLMQQmE5QOjIGflRVT9IKholyQQLY5lxMuLx7YGXk6aPyMaq-kag2C79vvU4EwGu_PAUUAzOyARvuQXmg2RiedQVj84AZV33EsFLDbq73EDyMbz9w1bkdSk8lPrWzg0IAuHBQkuRjB4v9Q5R79Q5_yBM1fBf90xF5zkY8Oz2G4Zk',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-itwF82fp1oaW-kcIEbWOL7rcqikxdHG11cCU5_N68LupNP912ijyeWonCLYVLMQQmE5QOjIGflRVT9IKholyQQLY5lxMuLx7YGXk6aPyMaq-kag2C79vvU4EwGu_PAUUAzOyARvuQXmg2RiedQVj84AZV33EsFLDbq73EDyMbz9w1bkdSk8lPrWzg0IAuHBQkuRjB4v9Q5R79Q5_yBM1fBf90xF5zkY8Oz2G4Zk',
      },
    ],
    conditionOptions: [
      {
        tier: 'Brand New',
        label: 'Brand New (Factory Sealed)',
        price: 8500,
        batteryHealth: '100% Battery Health',
        warranty: '1-Year Apple Warranty',
        summary: 'Brand new factory-sealed iPhone 16 Plus with all-day battery.',
      },
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 7300,
        batteryHealth: '96% Battery Health',
        warranty: '6 Months CANDO Warranty',
        summary: 'Mint UK Home Used unit.',
      },
    ],
    hubs: ['Accra Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    rating: 4.8,
    reviewCount: 15,
    badgeText: 'Brand New · Sealed',
    shortDescription:
      'Expansive 6.7-inch display powered by the A18 chip, Action button, Camera Control, and marathon battery endurance.',
    highlights: [
      'A18 chip delivers flagship graphics and smooth multitasking',
      'Camera Control and 48MP Fusion camera with 2x Optical Telephoto',
      'Extended Plus battery built for full-day Ghana travel & work',
    ],
    specs: [
      { label: 'Display', value: '6.7" Super Retina XDR OLED' },
      { label: 'Processor', value: 'Apple A18' },
      { label: 'Camera', value: '48MP Fusion + 12MP Ultra Wide' },
      { label: 'Connectivity', value: 'USB-C, Wi-Fi 7, 5G Unlocked' },
    ],
  },
  {
    id: 'iphone-16',
    sku: 'CANDO-IP16-128-BK',
    name: 'iPhone 16',
    shortName: 'iPhone 16',
    brand: 'Apple',
    category: 'iPhones',
    defaultCondition: 'Brand New',
    price: 8000,
    batteryHealth: '100% Battery Health',
    defaultStorage: '128GB',
    storageOptions: [
      { size: '128GB', delta: 0 },
      { size: '256GB', delta: 950 },
    ],
    colors: [
      { name: 'Black', hex: '#232426' },
      { name: 'Ultramarine', hex: '#4B6EE8' },
      { name: 'Pink', hex: '#E6A0B8' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBxSgjr1nv0-90znxqflRIilDxZe-PwHRTmgyOQtzbAzxTz56JL86bR_dlN-mBLo2nQLeJTqGuomEvH9JeCwdTXZpyhOof_aoVqm9dRxARoz-uNhYwMQCHZpKT6o_5m28roBATD3O12MvDe8azNs4nDIv0cXMlPBUc_32HYaPYV9U4-ISCOSyP2me_BzgmxK5iSzgj56sLCZ-_1h9lyV4HQu8IPw4CHfArpyuvrpF8',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxSgjr1nv0-90znxqflRIilDxZe-PwHRTmgyOQtzbAzxTz56JL86bR_dlN-mBLo2nQLeJTqGuomEvH9JeCwdTXZpyhOof_aoVqm9dRxARoz-uNhYwMQCHZpKT6o_5m28roBATD3O12MvDe8azNs4nDIv0cXMlPBUc_32HYaPYV9U4-ISCOSyP2me_BzgmxK5iSzgj56sLCZ-_1h9lyV4HQu8IPw4CHfArpyuvrpF8',
      },
    ],
    conditionOptions: [
      {
        tier: 'Brand New',
        label: 'Brand New (Factory Sealed)',
        price: 8000,
        batteryHealth: '100% Battery Health',
        warranty: '1-Year Apple Warranty',
        summary: 'Factory sealed Apple retail packaging.',
      },
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 6800,
        batteryHealth: '95% Battery Health',
        warranty: '6 Months CANDO Warranty',
        summary: 'Verified clean UK pre-owned device.',
      },
    ],
    hubs: ['Accra Hub', 'Kumasi Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    rating: 4.9,
    reviewCount: 19,
    badgeText: 'Brand New · Sealed',
    shortDescription:
      'Compact 6.1-inch flagship with A18 chip, vertical spatial camera array, Action button, and USB-C.',
    highlights: [
      'A18 chip performance with Apple Intelligence readiness',
      '48MP Fusion camera captures spatial photos & macro shots',
      'Durable aerospace-grade aluminum and Ceramic Shield front',
    ],
    specs: [
      { label: 'Display', value: '6.1" Super Retina XDR OLED' },
      { label: 'Processor', value: 'Apple A18' },
      { label: 'Camera', value: '48MP Fusion + 12MP Ultra Wide' },
    ],
  },
  {
    id: 'iphone-15-pro',
    sku: 'CANDO-IP15P-128-BT',
    name: 'iPhone 15 Pro',
    shortName: 'iPhone 15 Pro',
    brand: 'Apple',
    category: 'iPhones',
    defaultCondition: 'UK Used',
    price: 7200,
    batteryHealth: '93% Battery Health',
    defaultStorage: '128GB',
    storageOptions: [
      { size: '128GB', delta: 0 },
      { size: '256GB', delta: 700 },
      { size: '512GB', delta: 1500 },
    ],
    colors: [
      { name: 'Blue Titanium', hex: '#2F4259' },
      { name: 'Natural Titanium', hex: '#A8A59E' },
      { name: 'Black Titanium', hex: '#232426' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC8nu-FzVJQzbNO6fOlPlEfcc7-eWpkIPiGz2AJJtv1zizcpihYfS3FMiAR-Pe4kAfpCE8QQV0ZgnCTMlwtwglXozPq16eUsNDC-F5iEIDgQ-5QmVMUOiHP7wP25A6j0IJIQCIv2WliA-drtVmrLlSNnwoZRRvkdVq0nOr6-Z1rSwgxg04_ohssc3v3bUCw0F8WT7WK5EJqtXtZHrhjhV7--r2PFBWQQa4-n1j31f4',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8nu-FzVJQzbNO6fOlPlEfcc7-eWpkIPiGz2AJJtv1zizcpihYfS3FMiAR-Pe4kAfpCE8QQV0ZgnCTMlwtwglXozPq16eUsNDC-F5iEIDgQ-5QmVMUOiHP7wP25A6j0IJIQCIv2WliA-drtVmrLlSNnwoZRRvkdVq0nOr6-Z1rSwgxg04_ohssc3v3bUCw0F8WT7WK5EJqtXtZHrhjhV7--r2PFBWQQa4-n1j31f4',
      },
    ],
    conditionOptions: [
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 7200,
        batteryHealth: '93% Battery Health',
        warranty: '6 Months CANDO Warranty',
        summary: 'Pristine Grade A Titanium unit with original battery.',
      },
      {
        tier: 'Brand New',
        label: 'Brand New (Sealed)',
        price: 9400,
        batteryHealth: '100% Battery Health',
        warranty: '1-Year Apple Warranty',
        summary: 'Factory sealed new unit.',
      },
    ],
    hubs: ['Accra Hub', 'Kumasi Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    rating: 4.9,
    reviewCount: 27,
    badgeText: 'UK Used · Grade A',
    shortDescription:
      'Pro Titanium power in a pocketable 6.1-inch frame with 120Hz ProMotion and A17 Pro silicon.',
    highlights: [
      'Lightweight forged Titanium frame with customizable Action button',
      'A17 Pro performance with 120Hz ProMotion OLED screen',
      '48MP ProRAW photography & 3x optical telephoto lens',
    ],
    specs: [
      { label: 'Display', value: '6.1" Super Retina XDR, 120Hz' },
      { label: 'Processor', value: 'Apple A17 Pro' },
      { label: 'Camera', value: '48MP Main + 3x Telephoto + Ultra Wide' },
    ],
  },
  {
    id: 'iphone-15',
    sku: 'CANDO-IP15-128-PNK',
    name: 'iPhone 15',
    shortName: 'iPhone 15',
    brand: 'Apple',
    category: 'iPhones',
    defaultCondition: 'UK Used',
    price: 5500,
    batteryHealth: '91% Battery Health',
    defaultStorage: '128GB',
    storageOptions: [
      { size: '128GB', delta: 0 },
      { size: '256GB', delta: 650 },
    ],
    colors: [
      { name: 'Pink', hex: '#F3C8D1' },
      { name: 'Blue', hex: '#C6DDF0' },
      { name: 'Black', hex: '#2B2C2E' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBZQAVI28jZ7eB0eHdCAnL0X59x5NaSTnKNHLSrgrC1bcSp6KYTwReTFsND9tXxcqpvjFuNFIE7DVwZLFeS2RrEAZZ5Je75WfH1u_X-Yi8oxkiD7FSHP-DUWo1PDoGuc4Izh6n3VW4dR144Q1PfSas5Q243U7Q-85iZ0vBZzTUetErO5OjrJsM6eN3_O-byNIFo_GeNiNvEnzj0Tp2bpGe7uXVrVaNPOgslIEkyRe0',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZQAVI28jZ7eB0eHdCAnL0X59x5NaSTnKNHLSrgrC1bcSp6KYTwReTFsND9tXxcqpvjFuNFIE7DVwZLFeS2RrEAZZ5Je75WfH1u_X-Yi8oxkiD7FSHP-DUWo1PDoGuc4Izh6n3VW4dR144Q1PfSas5Q243U7Q-85iZ0vBZzTUetErO5OjrJsM6eN3_O-byNIFo_GeNiNvEnzj0Tp2bpGe7uXVrVaNPOgslIEkyRe0',
      },
    ],
    conditionOptions: [
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 5500,
        batteryHealth: '91% Battery Health',
        warranty: '6 Months CANDO Warranty',
        summary: 'Clean color-infused glass unit, Dynamic Island & USB-C.',
      },
      {
        tier: 'Brand New',
        label: 'Brand New (Sealed)',
        price: 7200,
        batteryHealth: '100% Battery Health',
        warranty: '1-Year Apple Warranty',
        summary: 'Factory sealed Apple box.',
      },
    ],
    hubs: ['Accra Hub', 'Kumasi Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    isPopular: true,
    rating: 4.8,
    reviewCount: 41,
    badgeText: 'UK Used · Grade A',
    shortDescription:
      'Dynamic Island, 48MP main camera with 2x telephoto crop, and universal USB-C charging.',
    highlights: [
      'Dynamic Island alerts for Live Activities and timers',
      '48MP Main camera with razor-sharp 2x optical-quality zoom',
      'USB-C port charges Mac, iPad, and iPhone with one cable',
    ],
    specs: [
      { label: 'Display', value: '6.1" Super Retina XDR OLED' },
      { label: 'Processor', value: 'Apple A16 Bionic' },
      { label: 'Charging', value: 'USB-C & MagSafe Wireless' },
    ],
  },
  {
    id: 'iphone-14-pro-max',
    sku: 'CANDO-IP14PM-128-DP',
    name: 'iPhone 14 Pro Max',
    shortName: 'iPhone 14 Pro Max',
    brand: 'Apple',
    category: 'iPhones',
    defaultCondition: 'UK Used',
    price: 6800,
    batteryHealth: '90% Battery Health',
    defaultStorage: '128GB',
    storageOptions: [
      { size: '128GB', delta: 0 },
      { size: '256GB', delta: 650 },
    ],
    colors: [
      { name: 'Deep Purple', hex: '#4B3E5A' },
      { name: 'Space Black', hex: '#222325' },
      { name: 'Gold', hex: '#DECAA6' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBLd3AsPQ5kpeLqtPQ2_B7LnzqFVGZc0s3xx4h71UWW7VlgUPk4S6cuOeWF__nLL5wAm6iJFOeUUemLVz6QRglbvnATXQRcRTj__JNRJwKfMK7TBTagEy8Dn0bAy52TR5zzDAyMg_p3eEOcVGqLz0KtsKRN_aZ0j9OhjnUr0pVDkN9Rqp23sSLBkXH0mbgOj1qcXLo-HfGYRhU9F7LwDsL702CyT1pWo-SjautOvOc',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLd3AsPQ5kpeLqtPQ2_B7LnzqFVGZc0s3xx4h71UWW7VlgUPk4S6cuOeWF__nLL5wAm6iJFOeUUemLVz6QRglbvnATXQRcRTj__JNRJwKfMK7TBTagEy8Dn0bAy52TR5zzDAyMg_p3eEOcVGqLz0KtsKRN_aZ0j9OhjnUr0pVDkN9Rqp23sSLBkXH0mbgOj1qcXLo-HfGYRhU9F7LwDsL702CyT1pWo-SjautOvOc',
      },
    ],
    conditionOptions: [
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 6800,
        batteryHealth: '90% Battery Health',
        warranty: '6 Months CANDO Warranty',
        summary: 'Iconic Deep Purple UK Home Used unit with crisp OLED.',
      },
      {
        tier: 'Ghana Used',
        label: 'Ghana Used (Verified)',
        price: 6100,
        batteryHealth: '86% Battery Health',
        warranty: '3 Months CANDO Warranty',
        summary: 'Verified trade-in unit, tested True Tone and Face ID.',
      },
    ],
    hubs: ['Accra Hub', 'Kumasi Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    rating: 4.8,
    reviewCount: 33,
    badgeText: 'UK Used · Grade A',
    shortDescription:
      'Flagship 6.7-inch 120Hz ProMotion screen, Dynamic Island, and stainless steel craftsmanship.',
    highlights: [
      'A16 Bionic power and surgical-grade stainless steel frame',
      '48MP Pro camera system with Cinematic Mode 4K HDR',
      'True Tone & Face ID 100% tested before dispatch',
    ],
    specs: [
      { label: 'Display', value: '6.7" Super Retina XDR ProMotion' },
      { label: 'Processor', value: 'Apple A16 Bionic' },
      { label: 'SIM', value: 'Unlocked Physical SIM + eSIM' },
    ],
  },
  {
    id: 'iphone-14-pro',
    sku: 'CANDO-IP14P-128-SB',
    name: 'iPhone 14 Pro',
    shortName: 'iPhone 14 Pro',
    brand: 'Apple',
    category: 'iPhones',
    defaultCondition: 'UK Used',
    price: 6200,
    batteryHealth: '89% Battery Health',
    defaultStorage: '128GB',
    storageOptions: [
      { size: '128GB', delta: 0 },
      { size: '256GB', delta: 550 },
    ],
    colors: [
      { name: 'Space Black', hex: '#222325' },
      { name: 'Deep Purple', hex: '#4B3E5A' },
      { name: 'Silver', hex: '#E3E4E6' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCqEhy4LJDzG6bfr6gPQIwv7V4W5e6hx7ZDqK-OBlReN8xdyHb-Qc9d71T9geeu3jZWSnr09fWyvjAF3oOQ3vj9sNvMTrwfngfBHv4MbickqqAxM8Dzey1sMOHIpvOlWgKtlP_SQiLF902lYcSfoXxXVs6Lv4ukmsFS2XdaTzbjjRqQwiF1aiIcUjNaTgdxGZxmOAWLti0qJ2kJ2DO18_r1r9adKjB5r4Wq_Sptik0',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqEhy4LJDzG6bfr6gPQIwv7V4W5e6hx7ZDqK-OBlReN8xdyHb-Qc9d71T9geeu3jZWSnr09fWyvjAF3oOQ3vj9sNvMTrwfngfBHv4MbickqqAxM8Dzey1sMOHIpvOlWgKtlP_SQiLF902lYcSfoXxXVs6Lv4ukmsFS2XdaTzbjjRqQwiF1aiIcUjNaTgdxGZxmOAWLti0qJ2kJ2DO18_r1r9adKjB5r4Wq_Sptik0',
      },
    ],
    conditionOptions: [
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 6200,
        batteryHealth: '89% Battery Health',
        warranty: '6 Months CANDO Warranty',
        summary: 'Clean 6.1-inch Pro display with Dynamic Island.',
      },
      {
        tier: 'Ghana Used',
        label: 'Ghana Used (Verified)',
        price: 5550,
        batteryHealth: '85% Battery Health',
        warranty: '3 Months CANDO Warranty',
        summary: 'Vetted locally used unit ready for swap or cash buy.',
      },
    ],
    hubs: ['Accra Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    rating: 4.8,
    reviewCount: 22,
    badgeText: 'UK Used · Grade A',
    shortDescription:
      'Always-On 120Hz ProMotion OLED, Dynamic Island, and 48MP triple camera in a 6.1-inch frame.',
    highlights: [
      'A16 Bionic performance with Always-On OLED display',
      'Triple 48MP Pro camera array with ProRAW',
      'Clean UK Grade A glass and stainless housing',
    ],
    specs: [
      { label: 'Display', value: '6.1" Super Retina XDR 120Hz' },
      { label: 'Processor', value: 'Apple A16 Bionic' },
    ],
  },
  {
    id: 'iphone-13',
    sku: 'CANDO-IP13-128-MN',
    name: 'iPhone 13',
    shortName: 'iPhone 13',
    brand: 'Apple',
    category: 'iPhones',
    defaultCondition: 'UK Used',
    price: 3500,
    batteryHealth: '91% Battery Health',
    defaultStorage: '128GB',
    storageOptions: [
      { size: '128GB', delta: 0 },
      { size: '256GB', delta: 450 },
    ],
    colors: [
      { name: 'Midnight', hex: '#232730' },
      { name: 'Starlight', hex: '#F3F1EC' },
      { name: 'Blue', hex: '#437393' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBcZHMtz81Yi0wmd9T9ZpnScU-wkoI9BdE5NfdFEYOe2BqpO85TF1kwnOtXOV-ZD-dIs2UpZv3ZH91yuZBFiZOUD4pKEMl4tKL94xqPM542dSfHmHbmMFLHQyfh1EgjbjFiSgzBIyXWQ545iQ2CLXJMIwO1H3rg-ZRVUq6-tnBx7hYCDhSRRMTkcgNUBw2fXesC_gxoW11CNpqJzeDlgHOsWLP4myKmttpvo1sVAXs',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcZHMtz81Yi0wmd9T9ZpnScU-wkoI9BdE5NfdFEYOe2BqpO85TF1kwnOtXOV-ZD-dIs2UpZv3ZH91yuZBFiZOUD4pKEMl4tKL94xqPM542dSfHmHbmMFLHQyfh1EgjbjFiSgzBIyXWQ545iQ2CLXJMIwO1H3rg-ZRVUq6-tnBx7hYCDhSRRMTkcgNUBw2fXesC_gxoW11CNpqJzeDlgHOsWLP4myKmttpvo1sVAXs',
      },
    ],
    conditionOptions: [
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 3500,
        batteryHealth: '91% Battery Health',
        warranty: '6 Months CANDO Warranty',
        summary: 'Ghana’s most popular value flagship. Unlocked and mint.',
      },
      {
        tier: 'Ghana Used',
        label: 'Ghana Used (Verified)',
        price: 3150,
        batteryHealth: '86% Battery Health',
        warranty: '3 Months CANDO Warranty',
        summary: 'Budget-friendly inspected locally used unit.',
      },
    ],
    hubs: ['Accra Hub', 'Kumasi Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    isPopular: true,
    rating: 4.9,
    reviewCount: 64,
    badgeText: 'UK Used · Grade A',
    shortDescription:
      'Dual diagonal 12MP Cinematic camera, A15 Bionic speed, and dependable full-day battery at an unbeatable Ghana price.',
    highlights: [
      'A15 Bionic chip supporting latest iOS updates effortlessly',
      'Super Retina XDR OLED display with Ceramic Shield protection',
      'Sensor-shift optical image stabilization for crisp low-light photos',
    ],
    specs: [
      { label: 'Display', value: '6.1" Super Retina XDR OLED' },
      { label: 'Processor', value: 'Apple A15 Bionic' },
      { label: 'Battery', value: 'Up to 19 hours video playback' },
    ],
  },
  {
    id: 'iphone-12-pro-max',
    sku: 'CANDO-IP12PM-128-PB',
    name: 'iPhone 12 Pro Max',
    shortName: 'iPhone 12 Pro Max',
    brand: 'Apple',
    category: 'iPhones',
    defaultCondition: 'UK Used',
    price: 4100,
    batteryHealth: '88% Battery Health',
    defaultStorage: '128GB',
    storageOptions: [
      { size: '128GB', delta: 0 },
      { size: '256GB', delta: 500 },
    ],
    colors: [
      { name: 'Pacific Blue', hex: '#2E4756' },
      { name: 'Graphite', hex: '#3A3A3C' },
      { name: 'Gold', hex: '#E1D2B4' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDpxvGBDSKqjp2PeIqPY--RiggVVZo7L93oNOojJgsqsdj9so_mHeYzCEoJBkQLgUhHePLgN3HUGHqCm0v-Y8XxaMaI_UzGCHBb8lh7KVybIQufsTYOl40OKqujdOS5_hb3sC86Ure6LWMI2Hn5HF_J9d0T-oFBaS21Wo3dQSSCK3bzAgWzCoccPkFHzFoMqDOcaOYXYNUMAlTZ3WL3oZ7LOZYhqTV1qkG3K8XSRiA',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpxvGBDSKqjp2PeIqPY--RiggVVZo7L93oNOojJgsqsdj9so_mHeYzCEoJBkQLgUhHePLgN3HUGHqCm0v-Y8XxaMaI_UzGCHBb8lh7KVybIQufsTYOl40OKqujdOS5_hb3sC86Ure6LWMI2Hn5HF_J9d0T-oFBaS21Wo3dQSSCK3bzAgWzCoccPkFHzFoMqDOcaOYXYNUMAlTZ3WL3oZ7LOZYhqTV1qkG3K8XSRiA',
      },
    ],
    conditionOptions: [
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 4100,
        batteryHealth: '88% Battery Health',
        warranty: '6 Months CANDO Warranty',
        summary: 'Large 6.7" Pro Max screen with LiDAR Triple Camera.',
      },
      {
        tier: 'Ghana Used',
        label: 'Ghana Used (Verified)',
        price: 3650,
        batteryHealth: '84% Battery Health',
        warranty: '3 Months CANDO Warranty',
        summary: 'Clean locally traded unit.',
      },
    ],
    hubs: ['Accra Hub', 'Kumasi Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    rating: 4.8,
    reviewCount: 29,
    badgeText: 'UK Used · Grade A',
    shortDescription:
      'Massive 6.7-inch OLED screen, LiDAR-assisted triple camera, and stainless steel build.',
    highlights: [
      '6.7-inch Super Retina XDR display ideal for content & gaming',
      'Triple 12MP Pro cameras with Night Mode portraits via LiDAR',
      'Factory Unlocked for all Ghanaian SIM & eSIM networks',
    ],
    specs: [
      { label: 'Display', value: '6.7" Super Retina XDR' },
      { label: 'Processor', value: 'Apple A14 Bionic' },
    ],
  },
  {
    id: 'iphone-11',
    sku: 'CANDO-IP11-128-BK',
    name: 'iPhone 11',
    shortName: 'iPhone 11',
    brand: 'Apple',
    category: 'iPhones',
    defaultCondition: 'UK Used',
    price: 2450,
    batteryHealth: '88% Battery Health',
    defaultStorage: '128GB',
    storageOptions: [
      { size: '64GB', delta: -250 },
      { size: '128GB', delta: 0 },
    ],
    colors: [
      { name: 'Black', hex: '#202124' },
      { name: 'White', hex: '#F3F3F1' },
      { name: 'Mint Green', hex: '#BCE0D0' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCIHDIdTaSkct9kEuGGMtm3TdzS2fKoBXgh_f08Di7SvkTC0Ctv0PcicZCb3e13n6mQGrt7EbVB1pL9t4-0d7dVF7VV4GIZgXxes-VlhGKkU6kmCWWFoOmMb_KXaw7tXNVjjUSW5KF3HODLV4HGjfosx9QZQ_6VEL4CkdkIflWfQ_SMziJUBh_lVvzjiDBnndqLWdTD_9V0HFBgCriwwPwap4evKHLs3Rx2oAGvfLY',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIHDIdTaSkct9kEuGGMtm3TdzS2fKoBXgh_f08Di7SvkTC0Ctv0PcicZCb3e13n6mQGrt7EbVB1pL9t4-0d7dVF7VV4GIZgXxes-VlhGKkU6kmCWWFoOmMb_KXaw7tXNVjjUSW5KF3HODLV4HGjfosx9QZQ_6VEL4CkdkIflWfQ_SMziJUBh_lVvzjiDBnndqLWdTD_9V0HFBgCriwwPwap4evKHLs3Rx2oAGvfLY',
      },
    ],
    conditionOptions: [
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 2450,
        batteryHealth: '88% Battery Health',
        warranty: '6 Months CANDO Warranty',
        summary: 'Clean classic entry iPhone with working Face ID & True Tone.',
      },
      {
        tier: 'Ghana Used',
        label: 'Ghana Used (Verified)',
        price: 2150,
        batteryHealth: '84% Battery Health',
        warranty: '3 Months CANDO Warranty',
        summary: 'Verified Ghana pre-owned unit.',
      },
    ],
    hubs: ['Accra Hub', 'Kumasi Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    rating: 4.7,
    reviewCount: 52,
    badgeText: 'UK Used · Budget Pick',
    shortDescription:
      'Dependable dual-camera iPhone with Liquid Retina HD display and tested Face ID.',
    highlights: [
      'Dual 12MP Ultra Wide & Wide cameras with 4K 60fps video',
      'All-day battery health verified above 85%',
      'Affordable gateway into the CANDO Apple ecosystem',
    ],
    specs: [
      { label: 'Display', value: '6.1" Liquid Retina HD' },
      { label: 'Processor', value: 'Apple A13 Bionic' },
    ],
  },
  {
    id: 'macbook-air-m2',
    sku: 'CANDO-MBAM2-256-MD',
    name: 'MacBook Air M2 (13.6")',
    shortName: 'MacBook Air M2',
    brand: 'Apple',
    category: 'MacBooks',
    defaultCondition: 'UK Used',
    price: 10500,
    batteryHealth: '96% Battery (38 Cycles)',
    defaultStorage: '256GB / 8GB RAM',
    storageOptions: [
      { size: '256GB / 8GB RAM', delta: 0 },
      { size: '512GB / 16GB RAM', delta: 2200 },
    ],
    colors: [
      { name: 'Midnight', hex: '#232834' },
      { name: 'Starlight', hex: '#EFECE6' },
      { name: 'Space Grey', hex: '#63666A' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBsKgP7qlag3ak_NNtJzF918iTy7n4i18PmgjMngc0F6ZWEKEtUoU8gOcNx-nL4ZyamBdCbOoJzglB6rMLh024dcerUtmt7MkO2StDTkpr6rDOlGaJ4WNcRN6lWJ9SO4O7UDE9I6GqdCCa0BVNnIn4bPQ6sIlDpGL0mJlkKf5szIMnzmXCT2ESAkviEbiS6MkqjufhtQZ8MU-tlaqxAUU41aG_OLa0UEUEvwcgnBV0',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsKgP7qlag3ak_NNtJzF918iTy7n4i18PmgjMngc0F6ZWEKEtUoU8gOcNx-nL4ZyamBdCbOoJzglB6rMLh024dcerUtmt7MkO2StDTkpr6rDOlGaJ4WNcRN6lWJ9SO4O7UDE9I6GqdCCa0BVNnIn4bPQ6sIlDpGL0mJlkKf5szIMnzmXCT2ESAkviEbiS6MkqjufhtQZ8MU-tlaqxAUU41aG_OLa0UEUEvwcgnBV0',
      },
    ],
    conditionOptions: [
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 10500,
        batteryHealth: '96% Battery (Low Cycles)',
        warranty: '6 Months CANDO Hardware Warranty',
        summary: 'Mint aluminum unibody, MagSafe 3 charger included.',
      },
      {
        tier: 'Brand New',
        label: 'Brand New (Sealed)',
        price: 11800,
        batteryHealth: '100% Battery (0 Cycles)',
        warranty: '1-Year Apple Warranty',
        summary: 'Factory sealed Apple MacBook Air M2.',
      },
    ],
    hubs: ['Accra Hub', 'Kumasi Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    isPopular: true,
    rating: 4.9,
    reviewCount: 21,
    badgeText: 'UK Used · Grade A',
    shortDescription:
      'Ultra-thin fanless aluminum laptop powered by Apple M2 silicon with 13.6" Liquid Retina display and up to 18 hours battery.',
    highlights: [
      'Apple M2 8-core CPU & 8-core GPU breezes through Xcode, Figma & 4K edits',
      '1080p FaceTime HD camera and Four-Speaker Spatial Audio',
      'Includes original MagSafe 3 braided cable and 35W Dual USB-C brick',
    ],
    specs: [
      { label: 'Display', value: '13.6" Liquid Retina (2560x1664), 500 nits' },
      { label: 'Chip', value: 'Apple M2 (8-Core CPU / 8-Core GPU)' },
      { label: 'Ports', value: 'MagSafe 3, 2x Thunderbolt / USB 4, 3.5mm Jack' },
    ],
  },
  {
    id: 'macbook-pro-14-m3',
    sku: 'CANDO-MBP14M3-512-SG',
    name: 'MacBook Pro 14" M3',
    shortName: 'MacBook Pro 14" M3',
    brand: 'Apple',
    category: 'MacBooks',
    defaultCondition: 'Brand New',
    price: 17500,
    batteryHealth: '100% Battery (0 Cycles)',
    defaultStorage: '512GB / 8GB RAM',
    storageOptions: [
      { size: '512GB / 8GB RAM', delta: 0 },
      { size: '1TB / 16GB RAM', delta: 3400 },
    ],
    colors: [
      { name: 'Space Grey', hex: '#5D6064' },
      { name: 'Silver', hex: '#E3E4E6' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAvERWQoq92ActUZDKD0wkQe2BKmaBLopqlFxbgNWqI0n4F6VsCvJLdme4I-qKmBpsoDc2ErQDlPkMjjXvNSEZgmHVWy_OrwtZzkAE2e_XzwJ7PLr0M_NLjT1sRENfh_YqaQiskooKmZlNimiYeB7kPBAiNzoZCgFDfDIGvDGykXCY_o60PsiJ4dW906VX9GhmUnSezb_153QgtF46nSz78rriMUNh1oIs8m9dL4Uc',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvERWQoq92ActUZDKD0wkQe2BKmaBLopqlFxbgNWqI0n4F6VsCvJLdme4I-qKmBpsoDc2ErQDlPkMjjXvNSEZgmHVWy_OrwtZzkAE2e_XzwJ7PLr0M_NLjT1sRENfh_YqaQiskooKmZlNimiYeB7kPBAiNzoZCgFDfDIGvDGykXCY_o60PsiJ4dW906VX9GhmUnSezb_153QgtF46nSz78rriMUNh1oIs8m9dL4Uc',
      },
    ],
    conditionOptions: [
      {
        tier: 'Brand New',
        label: 'Brand New (Factory Sealed)',
        price: 17500,
        batteryHealth: '100% Battery (0 Cycles)',
        warranty: '1-Year Apple Warranty',
        summary: 'Factory sealed workstation for creative studios & engineers.',
      },
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 14900,
        batteryHealth: '97% Battery Health',
        warranty: '6 Months CANDO Warranty',
        summary: 'Clean UK Pre-owned workstation.',
      },
    ],
    hubs: ['Accra Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    rating: 5.0,
    reviewCount: 11,
    badgeText: 'Brand New · Sealed',
    shortDescription:
      '14.2-inch Liquid Retina XDR 120Hz ProMotion workstation with Apple M3 chip, HDMI, and SDXC slot.',
    highlights: [
      'Liquid Retina XDR display with 1,600 nits peak HDR brightness',
      'Up to 22 hours battery life on a single charge',
      'Studio-grade six-speaker sound system and full pro I/O ports',
    ],
    specs: [
      { label: 'Display', value: '14.2" Liquid Retina XDR, 120Hz' },
      { label: 'Chip', value: 'Apple M3' },
      { label: 'Ports', value: 'HDMI, SDXC, 2x Thunderbolt, MagSafe 3' },
    ],
  },
  {
    id: 'ipad-air-5th-gen',
    sku: 'CANDO-IPADAIR5-256-SG',
    name: 'iPad Air 5th Gen (M1)',
    shortName: 'iPad Air 5th Gen',
    brand: 'Apple',
    category: 'iPads',
    defaultCondition: 'UK Used',
    price: 5800,
    batteryHealth: '95% Battery Health',
    defaultStorage: '64GB Wi-Fi',
    storageOptions: [
      { size: '64GB Wi-Fi', delta: 0 },
      { size: '256GB Wi-Fi + Cellular', delta: 1300 },
    ],
    colors: [
      { name: 'Space Grey', hex: '#5D6064' },
      { name: 'Blue', hex: '#7198B6' },
      { name: 'Starlight', hex: '#EFECE6' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA6vlUZCRz59neBAXiAO-41JXAsqr_VapQSJmHz73qP6rXweTHqZeA88IBaSATJgsr7wnWXaGYQiKG80KKNT62u9jQmMrD-rNhbmOcC6thEInRC6JMPI_94PsWaQCsEbKDpMRzahGSWJmun8zvtoUA-VXcTlWjPDwSKlLA9yFlMyAra0QFRKz0OI3HXurxNOO2arBWmQ-gIi5nK0zeJr__5ORbU7g6k9o4UKxDlnhA',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6vlUZCRz59neBAXiAO-41JXAsqr_VapQSJmHz73qP6rXweTHqZeA88IBaSATJgsr7wnWXaGYQiKG80KKNT62u9jQmMrD-rNhbmOcC6thEInRC6JMPI_94PsWaQCsEbKDpMRzahGSWJmun8zvtoUA-VXcTlWjPDwSKlLA9yFlMyAra0QFRKz0OI3HXurxNOO2arBWmQ-gIi5nK0zeJr__5ORbU7g6k9o4UKxDlnhA',
      },
    ],
    conditionOptions: [
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 5800,
        batteryHealth: '95% Battery Health',
        warranty: '6 Months CANDO Warranty',
        summary: 'Clean 10.9" M1 iPad Air, Apple Pencil 2 compatible.',
      },
      {
        tier: 'Brand New',
        label: 'Brand New (Sealed)',
        price: 7400,
        batteryHealth: '100% Battery Health',
        warranty: '1-Year Apple Warranty',
        summary: 'Sealed retail packaging.',
      },
    ],
    hubs: ['Accra Hub', 'Kumasi Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    rating: 4.9,
    reviewCount: 18,
    badgeText: 'UK Used · Grade A',
    shortDescription:
      'Apple M1 performance inside a sleek 10.9-inch Liquid Retina canvas built for university notes, design, and mobile entertainment.',
    highlights: [
      'Desktop-class M1 chip handles Procreate, LumaFusion & split-screen study',
      'Supports Apple Pencil (2nd Gen) and Magic Keyboard',
      '12MP Ultra Wide front camera with Center Stage for crisp Zoom calls',
    ],
    specs: [
      { label: 'Display', value: '10.9" Liquid Retina IPS, P3 Wide Color' },
      { label: 'Chip', value: 'Apple M1' },
      { label: 'Connector', value: 'USB-C' },
    ],
  },
  {
    id: 'apple-watch-ultra-2',
    sku: 'CANDO-AWU2-49-OR',
    name: 'Apple Watch Ultra 2 (49mm)',
    shortName: 'Apple Watch Ultra 2',
    brand: 'Apple',
    category: 'Apple Watches',
    defaultCondition: 'Brand New',
    price: 8900,
    batteryHealth: '100% Battery Health',
    defaultStorage: '49mm GPS + Cellular',
    storageOptions: [{ size: '49mm GPS + Cellular', delta: 0 }],
    colors: [
      { name: 'Orange Alpine Loop', hex: '#EA580C' },
      { name: 'Blue Ocean Band', hex: '#1E40AF' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCKsAvQc9h0YZUt9EqdPR9R77GAGZEcuFxamGrU6ybIhy5aJZPdwbWillKJfULzTte5mU0kitKNVApmxqcq8HqxzcKyEP1U16V8FFyZ55H0h0ec94wl4Aj8mlXW7NSRRi3Ioof_wuEbFKN8nmjpM0Y8dVdzIeOkK0U3NWSooFQVDlZSerk72LodfzUb_GUc-cMytmzwC7Loh2Qam89yrTpQ6tIxphfrK0RFyurTTcI',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKsAvQc9h0YZUt9EqdPR9R77GAGZEcuFxamGrU6ybIhy5aJZPdwbWillKJfULzTte5mU0kitKNVApmxqcq8HqxzcKyEP1U16V8FFyZ55H0h0ec94wl4Aj8mlXW7NSRRi3Ioof_wuEbFKN8nmjpM0Y8dVdzIeOkK0U3NWSooFQVDlZSerk72LodfzUb_GUc-cMytmzwC7Loh2Qam89yrTpQ6tIxphfrK0RFyurTTcI',
      },
    ],
    conditionOptions: [
      {
        tier: 'Brand New',
        label: 'Brand New (Sealed)',
        price: 8900,
        batteryHealth: '100% Battery Health',
        warranty: '1-Year Apple Warranty',
        summary: '49mm Titanium rugged case with 3,000-nit sapphire display.',
      },
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 7200,
        batteryHealth: '97% Battery Health',
        warranty: '6 Months CANDO Warranty',
        summary: 'Mint Titanium case with original magnetic charger.',
      },
    ],
    hubs: ['Accra Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    rating: 4.9,
    reviewCount: 14,
    badgeText: 'Brand New · Sealed',
    shortDescription:
      '49mm aerospace-grade titanium watch with S9 SiP, Double Tap gesture, and 36-hour normal battery life.',
    highlights: [
      'Brightest Apple display ever at 3,000 nits under direct Ghana sun',
      'Dual-frequency precision GPS and 100m water resistance',
      'Double Tap gesture to answer calls or pause timers one-handed',
    ],
    specs: [
      { label: 'Case', value: '49mm Grade 5 Titanium' },
      { label: 'Crystal', value: 'Flat Sapphire Front Crystal' },
    ],
  },
  {
    id: 'apple-watch-series-9',
    sku: 'CANDO-AWS9-45-MN',
    name: 'Apple Watch Series 9 (45mm)',
    shortName: 'Apple Watch Series 9',
    brand: 'Apple',
    category: 'Apple Watches',
    defaultCondition: 'UK Used',
    price: 3500,
    batteryHealth: '96% Battery Health',
    defaultStorage: '45mm GPS',
    storageOptions: [
      { size: '41mm GPS', delta: -300 },
      { size: '45mm GPS', delta: 0 },
    ],
    colors: [
      { name: 'Midnight Sport Band', hex: '#20242B' },
      { name: 'Starlight', hex: '#EAE6DF' },
    ],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBV9PfBmaOlkIHEXdZo6qY8a9Qu8DRmuHUS2dxvETude9WcLZ8cNfwUuV5BNs2XJG3H25GIItIdTLbGQuGGpxg_F0b8HnjtLDJOxNcT4YwX-pYhg6QabFXO189B9U-7tmE3cGtLwHY3v8dVAJXRwUVmMEs8EUfjOi5VoqYETx4bw96jXGEN42tJJaqAF9ZT0eF8wxsIoi5muUJY4oIN0_sy2UpGHBHpqqevUzgsu3A',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBV9PfBmaOlkIHEXdZo6qY8a9Qu8DRmuHUS2dxvETude9WcLZ8cNfwUuV5BNs2XJG3H25GIItIdTLbGQuGGpxg_F0b8HnjtLDJOxNcT4YwX-pYhg6QabFXO189B9U-7tmE3cGtLwHY3v8dVAJXRwUVmMEs8EUfjOi5VoqYETx4bw96jXGEN42tJJaqAF9ZT0eF8wxsIoi5muUJY4oIN0_sy2UpGHBHpqqevUzgsu3A',
      },
    ],
    conditionOptions: [
      {
        tier: 'UK Used',
        label: 'UK Used (Grade A)',
        price: 3500,
        batteryHealth: '96% Battery Health',
        warranty: '6 Months CANDO Warranty',
        summary: 'Clean OLED screen with original Sport Band and charger.',
      },
      {
        tier: 'Brand New',
        label: 'Brand New (Sealed)',
        price: 4500,
        batteryHealth: '100% Battery Health',
        warranty: '1-Year Apple Warranty',
        summary: 'Factory sealed Series 9.',
      },
    ],
    hubs: ['Accra Hub', 'Kumasi Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    rating: 4.8,
    reviewCount: 16,
    badgeText: 'UK Used · Grade A',
    shortDescription:
      'S9 SiP speed, Always-On 2,000-nit Retina display, ECG & blood oxygen tracking, and Double Tap control.',
    highlights: [
      'Double Tap finger gesture controls calls, music & notifications',
      'Advanced heart rate, ECG & sleep stage health tracking',
    ],
    specs: [
      { label: 'Case Size', value: '45mm Aluminum' },
      { label: 'Chip', value: 'S9 SiP with 4-core Neural Engine' },
    ],
  },
  {
    id: 'airpods-pro-2',
    sku: 'CANDO-APP2-USBC',
    name: 'AirPods Pro (2nd Gen · USB-C)',
    shortName: 'AirPods Pro 2nd Gen',
    brand: 'Apple',
    category: 'AirPods',
    defaultCondition: 'Brand New',
    price: 2200,
    batteryHealth: '100% Battery Health',
    defaultStorage: 'MagSafe USB-C Case',
    storageOptions: [{ size: 'MagSafe USB-C Case', delta: 0 }],
    colors: [{ name: 'Gloss White', hex: '#F9FAFB' }],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCAMIZQ3SeKzpLRbuqVI9uE0DC7XHIpHFm_f6cG1KrKYqrhHPqUK1XPpt_Wc2EDgQEurjlXT6_Niq5c7S5oKNPthdmNbbV0S2P-HkV5WhaUJObnCiu0IDlIlnRGbCdNPPWOU2visJoAYZQlsYbicsUrkeclBHPNXfufCEGWpTCsteE6dYvKqsg3k6hqvsV3iR1PtYvMjq4A1OvMNXl02PmAqnDaofS6P6JmJbf6X6s',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAMIZQ3SeKzpLRbuqVI9uE0DC7XHIpHFm_f6cG1KrKYqrhHPqUK1XPpt_Wc2EDgQEurjlXT6_Niq5c7S5oKNPthdmNbbV0S2P-HkV5WhaUJObnCiu0IDlIlnRGbCdNPPWOU2visJoAYZQlsYbicsUrkeclBHPNXfufCEGWpTCsteE6dYvKqsg3k6hqvsV3iR1PtYvMjq4A1OvMNXl02PmAqnDaofS6P6JmJbf6X6s',
      },
    ],
    conditionOptions: [
      {
        tier: 'Brand New',
        label: 'Brand New (Factory Sealed)',
        price: 2200,
        batteryHealth: '100% Battery Health',
        warranty: '1-Year Apple Warranty (Serial Verified)',
        summary: '100% genuine Apple H2 Pro audio with serial check at pickup.',
      },
    ],
    hubs: ['Accra Hub', 'Kumasi Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    isPopular: true,
    rating: 4.9,
    reviewCount: 47,
    badgeText: 'Brand New · Sealed',
    shortDescription:
      '2x Active Noise Cancellation powered by the H2 chip, Adaptive Audio, and USB-C MagSafe Case with Precision Finding.',
    highlights: [
      'Verified authentic Apple serial number checkable on checkcoverage.apple.com',
      'Adaptive Transparency and Conversation Awareness',
      'Up to 30 hours total listening time with MagSafe USB-C charging case',
    ],
    specs: [
      { label: 'Chip', value: 'Apple H2 Headphone Chip' },
      { label: 'Case', value: 'USB-C MagSafe with U1 Find My Speaker' },
    ],
  },
  {
    id: 'airpods-4',
    sku: 'CANDO-AP4-STD',
    name: 'AirPods 4',
    shortName: 'AirPods 4',
    brand: 'Apple',
    category: 'AirPods',
    defaultCondition: 'Brand New',
    price: 1550,
    batteryHealth: '100% Battery Health',
    defaultStorage: 'USB-C Charging Case',
    storageOptions: [
      { size: 'Standard USB-C Case', delta: 0 },
      { size: 'With Active Noise Cancellation', delta: 450 },
    ],
    colors: [{ name: 'Gloss White', hex: '#F9FAFB' }],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCdq6j6Uo7BD0uTBnnzhUZFF4hfD3QgMLvsKN79_KGE_LaOOw69yFQPGeIZgFMt5kDGUYwty_OSxNOoH5KHX98wy-2Z1jVRdiJZGnpaXcx9QDWSVbojQNVGiIcg7jIFGzCs0TRQnyhEbq8GrlVWIo81VIl_-ZqiIUvCSFGVh3QEghLZv_HJ7oS_0iK-ray8bXmJqFweWoEPVU377Cui9LjKsORznteLUTDiRR4gkw4',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdq6j6Uo7BD0uTBnnzhUZFF4hfD3QgMLvsKN79_KGE_LaOOw69yFQPGeIZgFMt5kDGUYwty_OSxNOoH5KHX98wy-2Z1jVRdiJZGnpaXcx9QDWSVbojQNVGiIcg7jIFGzCs0TRQnyhEbq8GrlVWIo81VIl_-ZqiIUvCSFGVh3QEghLZv_HJ7oS_0iK-ray8bXmJqFweWoEPVU377Cui9LjKsORznteLUTDiRR4gkw4',
      },
    ],
    conditionOptions: [
      {
        tier: 'Brand New',
        label: 'Brand New (Factory Sealed)',
        price: 1550,
        batteryHealth: '100% Battery Health',
        warranty: '1-Year Apple Warranty',
        summary: 'Redesigned contour fit with H2 chip and Voice Isolation.',
      },
    ],
    hubs: ['Accra Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    rating: 4.8,
    reviewCount: 19,
    badgeText: 'Brand New · Sealed',
    shortDescription:
      'Re-engineered open-ear fit for all-day comfort, Personalized Spatial Audio, and crisp H2 call clarity.',
    highlights: [
      'Apple H2 chip powers Voice Isolation for clear Accra traffic calls',
      'Ultra-compact USB-C charging case',
    ],
    specs: [
      { label: 'Chip', value: 'Apple H2' },
      { label: 'Water Resistance', value: 'IP54 Dust, Sweat & Water Resistant' },
    ],
  },
  {
    id: 'type-c-fast-charger-20w',
    sku: 'CANDO-ACC-20WUSBC',
    name: 'Apple 20W USB-C Fast Charger',
    shortName: '20W Fast Charger',
    brand: 'Apple',
    category: 'Accessories',
    defaultCondition: 'Brand New',
    price: 250,
    batteryHealth: 'Brand New Original',
    defaultStorage: 'UK 3-Pin / Type-C',
    storageOptions: [
      { size: 'Adapter Only', delta: 0 },
      { size: 'Adapter + Braided USB-C Cable', delta: 150 },
    ],
    colors: [{ name: 'White', hex: '#F9FAFB' }],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB_UHq7fXbLXEh5IpU7Nuw9SC5eTb7NYQEMLyhDXUXnQQd0nvv9OMQIQODzns_QGTuUwnOuUfwpho3D9Zkk-UDLtsswRDs86RbCQ5JNbv8cP2fvsu7BFmHoddibSk_0MeijbbzbXuFcb0-qO87STOnwbvztK1a5wOaiDXHOdPUunB34-SjR5W3-dcmi5FmODdkLsQ9jzK-_qP4yf1autnBpWa-Lad3Plir3ADTudvc',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_UHq7fXbLXEh5IpU7Nuw9SC5eTb7NYQEMLyhDXUXnQQd0nvv9OMQIQODzns_QGTuUwnOuUfwpho3D9Zkk-UDLtsswRDs86RbCQ5JNbv8cP2fvsu7BFmHoddibSk_0MeijbbzbXuFcb0-qO87STOnwbvztK1a5wOaiDXHOdPUunB34-SjR5W3-dcmi5FmODdkLsQ9jzK-_qP4yf1autnBpWa-Lad3Plir3ADTudvc',
      },
    ],
    conditionOptions: [
      {
        tier: 'Brand New',
        label: 'Brand New (Original Box)',
        price: 250,
        batteryHealth: 'Factory Sealed',
        warranty: '3 Months Replacement Warranty',
        summary: 'Genuine Apple UK 3-pin adapter protecting iPhone battery longevity.',
      },
    ],
    hubs: ['Accra Hub', 'Kumasi Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    rating: 4.9,
    reviewCount: 73,
    badgeText: 'Brand New · Genuine',
    shortDescription:
      'Official Apple 20W USB-C Power Adapter engineered for Ghana UK-style sockets—fast-charges iPhone 0–50% in 30 minutes.',
    highlights: [
      'Protects long-term battery health with regulated Power Delivery',
      'UK 3-Pin plug fits standard Ghanaian wall sockets cleanly without loose adapters',
    ],
    specs: [
      { label: 'Output', value: '20W USB-C Power Delivery' },
      { label: 'Plug Type', value: 'UK 3-Pin (Type G)' },
    ],
  },
  {
    id: 'mobile-mifi-4g-lte',
    sku: 'CANDO-IT-MIFI4G',
    name: 'Unlocked 4G LTE Mobile MiFi Router',
    shortName: '4G LTE Mobile MiFi',
    brand: 'IT Accessories',
    category: 'Other IT Brands',
    defaultCondition: 'Brand New',
    price: 450,
    batteryHealth: '100% Battery (3000mAh)',
    defaultStorage: 'Universal SIM Unlocked',
    storageOptions: [{ size: 'Universal SIM Unlocked', delta: 0 }],
    colors: [{ name: 'Matte Black', hex: '#1F2937' }],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB17nEA5iumBkORdM09_CmcsrP_LdrjSGJJLMLxlfo3o_AZQLfvvLTke-2DvBqS8ZtKGfRM_BxcJMjWFGIGvO6h8440novJsblKFck1K9mjti820rY4_JyaHRIwk6Xxi5Bj83dA02n_h8ojMsOszF620hil6y-6ZmRvx81D0tDujG3QAlRPXwx8xGR0bqSza2Oteui56ESd8FrCixwShjN6xU3OGg9L4i8VRdF9LRQ',
    gallery: [
      {
        label: 'Main View',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB17nEA5iumBkORdM09_CmcsrP_LdrjSGJJLMLxlfo3o_AZQLfvvLTke-2DvBqS8ZtKGfRM_BxcJMjWFGIGvO6h8440novJsblKFck1K9mjti820rY4_JyaHRIwk6Xxi5Bj83dA02n_h8ojMsOszF620hil6y-6ZmRvx81D0tDujG3QAlRPXwx8xGR0bqSza2Oteui56ESd8FrCixwShjN6xU3OGg9L4i8VRdF9LRQ',
      },
    ],
    conditionOptions: [
      {
        tier: 'Brand New',
        label: 'Brand New (Sealed)',
        price: 450,
        batteryHealth: '100% Battery Health',
        warranty: '6 Months CANDO Warranty',
        summary: 'Works on MTN TurboNet/4G, Telecel, and AT SIMs nationwide.',
      },
    ],
    hubs: ['Accra Hub', 'Kumasi Hub', 'Akwatia Hub', 'Asanko Hub', 'Nationwide Courier'],
    inStock: true,
    rating: 4.7,
    reviewCount: 28,
    badgeText: 'Brand New · Unlocked',
    shortDescription:
      'Pocket-sized unlocked 4G LTE Wi-Fi hotspot supporting up to 10 simultaneous phones and laptops anywhere in Ghana.',
    highlights: [
      'Unlocked for MTN Ghana, Telecel, and AT SIM cards',
      'Up to 10 hours continuous hotspot battery life',
    ],
    specs: [
      { label: 'Speed', value: 'Up to 150Mbps Download (4G LTE)' },
      { label: 'Connections', value: 'Up to 10 Wi-Fi Devices' },
    ],
  },
];

export const PRODUCT_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Kwame Boateng',
    city: 'East Legon, Accra',
    verified: true,
    rating: 5,
    date: '2 weeks ago',
    product: 'iPhone 15 Pro Max · 256GB UK Used',
    quote:
      'Picked up my Natural Titanium 15 Pro Max at the East Legon hub. Battery was genuinely 94% on 3uTools and Face ID + cameras worked flawlessly. Smooth WhatsApp enquiry process.',
  },
  {
    id: 'rev-2',
    author: 'Abena Osei-Mensah',
    city: 'Adum, Kumasi',
    verified: true,
    rating: 5,
    date: '1 month ago',
    product: 'MacBook Air M2 · UK Used',
    quote:
      'They sent me live battery cycle photos on WhatsApp before dispatching from Accra to Kumasi via VIP parcel. Arrived wrapped securely in the exact mint condition promised.',
  },
  {
    id: 'rev-3',
    author: 'Nii Armah',
    city: 'Circle, Accra',
    verified: true,
    rating: 5,
    date: '1 month ago',
    product: 'iPhone 13 Swap to iPhone 15 Pro',
    quote:
      'Swapped my Ghana-used iPhone 13 with CANDO after getting an instant valuation quote online. Took less than 25 minutes in person to verify and pay the top-up via MoMo.',
  },
];

export function getProductById(id?: string): Product {
  return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
}

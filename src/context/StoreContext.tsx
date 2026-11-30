import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ConditionTier, Product, PRODUCTS, getProductById } from '../data/catalog';

export type RoutePath =
  | '/'
  | '/shop'
  | '/iphones'
  | '/apple-products'
  | '/product'
  | '/swap-your-phone'
  | '/installment-plans'
  | '/cart'
  | '/checkout'
  | '/order-handoff'
  | '/wishlist'
  | '/about-us'
  | '/contact-us'
  | '/faqs';

export interface CartItem {
  key: string;
  productId: string;
  condition: ConditionTier;
  storage: string;
  color: string;
  unitPrice: number;
  quantity: number;
}

export interface PendingOrder {
  orderRef: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  fulfillmentMethod: 'delivery' | 'pickup';
  region: string;
  cityArea: string;
  streetAddress: string;
  landmark: string;
  deliveryNotes: string;
  pickupHub: string;
  paymentMethod: string;
  promoCode: string;
  promoDiscount: number;
  items: CartItem[];
  subtotal: number;
  estimatedTotal: number;
  whatsappMessage: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info' | 'warning';
}

interface StoreContextValue {
  route: RoutePath;
  selectedProductId: string;
  shopCategoryPreset: string;
  swapTargetModel: string;
  installmentTargetProduct: string;
  navigate: (path: RoutePath | string, options?: { productId?: string; category?: string; swapTarget?: string; installmentTarget?: string }) => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  promoCode: string;
  promoDiscount: number;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  clearPromoCode: () => void;
  addToCart: (product: Product, opts?: { condition?: ConditionTier; storage?: string; color?: string; unitPrice?: number; quantity?: number }) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  wishlist: string[];
  wishlistProducts: Product[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
  clearWishlist: () => void;
  moveAllWishlistToCart: () => void;
  pendingOrder: PendingOrder | null;
  setPendingOrder: (order: PendingOrder | null) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  pushToast: (title: string, description?: string, type?: 'success' | 'info' | 'warning') => void;
  dismissToast: (id: string) => void;
}

const CART_STORAGE_KEY = 'cando_cart_v1';
const WISHLIST_STORAGE_KEY = 'cando_wishlist_v1';
const ORDER_STORAGE_KEY = 'cando_pending_order_v1';

const DEFAULT_CART: CartItem[] = [
  {
    key: 'iphone-15-pro-max__UK Used__256GB__Natural Titanium',
    productId: 'iphone-15-pro-max',
    condition: 'UK Used',
    storage: '256GB',
    color: 'Natural Titanium',
    unitPrice: 8500,
    quantity: 1,
  },
  {
    key: 'airpods-pro-2__Brand New__MagSafe USB-C Case__Gloss White',
    productId: 'airpods-pro-2',
    condition: 'Brand New',
    storage: 'MagSafe USB-C Case',
    color: 'Gloss White',
    unitPrice: 2200,
    quantity: 1,
  },
];

const DEFAULT_WISHLIST: string[] = ['iphone-16-pro-max', 'macbook-air-m2', 'apple-watch-ultra-2'];

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/shop',
  '/iphones',
  '/apple-products',
  '/product',
  '/swap-your-phone',
  '/installment-plans',
  '/cart',
  '/checkout',
  '/order-handoff',
  '/wishlist',
  '/about-us',
  '/contact-us',
  '/faqs',
];

function parseHashRoute(): { route: RoutePath; productId: string } {
  if (typeof window === 'undefined') return { route: '/', productId: 'iphone-15-pro-max' };
  const rawHash = window.location.hash.replace(/^#/, '');
  if (!rawHash) return { route: '/', productId: 'iphone-15-pro-max' };
  const [pathPart, queryPart] = rawHash.split('?');
  if (pathPart.startsWith('/product/')) {
    const id = pathPart.replace('/product/', '').trim();
    return { route: '/product', productId: id || 'iphone-15-pro-max' };
  }
  const normalized = (pathPart.startsWith('/') ? pathPart : `/${pathPart}`) as RoutePath;
  const params = new URLSearchParams(queryPart || '');
  const productId = params.get('id') || 'iphone-15-pro-max';
  if (VALID_ROUTES.includes(normalized)) {
    return { route: normalized, productId };
  }
  return { route: '/', productId: 'iphone-15-pro-max' };
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => parseHashRoute(), []);
  const [route, setRoute] = useState<RoutePath>(initial.route);
  const [selectedProductId, setSelectedProductId] = useState<string>(initial.productId);
  const [shopCategoryPreset, setShopCategoryPreset] = useState<string>(() => {
    if (initial.route === '/iphones') return 'iPhones';
    if (initial.route === '/apple-products') return 'Apple Ecosystem';
    return 'All Products';
  });
  const [swapTargetModel, setSwapTargetModel] = useState<string>('iPhone 15 Pro Max');
  const [installmentTargetProduct, setInstallmentTargetProduct] = useState<string>('iPhone 15 Pro Max (UK Used) — GH₵ 8,500');

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return DEFAULT_CART;
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return DEFAULT_WISHLIST;
  });

  const [pendingOrder, setPendingOrderState] = useState<PendingOrder | null>(() => {
    try {
      const saved = localStorage.getItem(ORDER_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return null;
  });

  const [promoCode, setPromoCode] = useState<string>('');
  const [promoDiscount, setPromoDiscount] = useState<number>(0);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  const setPendingOrder = (order: PendingOrder | null) => {
    setPendingOrderState(order);
    try {
      if (order) {
        localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
      } else {
        localStorage.removeItem(ORDER_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setRoute(parsed.route);
      if (parsed.route === '/product') {
        setSelectedProductId(parsed.productId);
      } else if (parsed.route === '/iphones') {
        setShopCategoryPreset('iPhones');
      } else if (parsed.route === '/apple-products') {
        setShopCategoryPreset('Apple Ecosystem');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const pushToast = (title: string, description?: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, title, description, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const navigate = (
    path: RoutePath | string,
    options?: { productId?: string; category?: string; swapTarget?: string; installmentTarget?: string }
  ) => {
    let targetRoute = (path.startsWith('/') ? path : `/${path}`) as RoutePath;
    let nextProductId = options?.productId;

    if (targetRoute.startsWith('/product/')) {
      nextProductId = targetRoute.replace('/product/', '').trim();
      targetRoute = '/product';
    }

    if (options?.category) {
      setShopCategoryPreset(options.category);
    } else if (targetRoute === '/iphones') {
      setShopCategoryPreset('iPhones');
    } else if (targetRoute === '/apple-products') {
      setShopCategoryPreset('Apple Ecosystem');
    } else if (targetRoute === '/shop') {
      setShopCategoryPreset('All Products');
    }

    if (options?.swapTarget) {
      setSwapTargetModel(options.swapTarget);
    }
    if (options?.installmentTarget) {
      setInstallmentTargetProduct(options.installmentTarget);
    }
    if (nextProductId) {
      setSelectedProductId(nextProductId);
    }

    setRoute(targetRoute);
    setMobileMenuOpen(false);
    setSearchOpen(false);

    const nextHash =
      targetRoute === '/product' && (nextProductId || selectedProductId)
        ? `#/product/${nextProductId || selectedProductId}`
        : `#${targetRoute}`;

    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (
    product: Product,
    opts?: {
      condition?: ConditionTier;
      storage?: string;
      color?: string;
      unitPrice?: number;
      quantity?: number;
    }
  ) => {
    const condition = opts?.condition || product.defaultCondition;
    const storage = opts?.storage || product.defaultStorage;
    const color = opts?.color || product.colors[0]?.name || 'Standard';
    const condObj = product.conditionOptions.find((c) => c.tier === condition) || product.conditionOptions[0];
    const storageObj = product.storageOptions.find((s) => s.size === storage);
    const computedPrice = opts?.unitPrice ?? (condObj.price + (storageObj?.delta || 0));
    const qty = Math.max(1, opts?.quantity || 1);
    const key = `${product.id}__${condition}__${storage}__${color}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + qty } : i));
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          condition,
          storage,
          color,
          unitPrice: computedPrice,
          quantity: qty,
        },
      ];
    });

    pushToast('Added to Shopping Bag', `${product.shortName} (${storage} · ${condition})`, 'success');
  };

  const updateCartQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(key);
      return;
    }
    setCart((prev) => prev.map((item) => (item.key === key ? { ...item, quantity } : item)));
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode('');
    setPromoDiscount(0);
  };

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0), [cart]);

  const applyPromoCode = (code: string): { ok: boolean; message: string } => {
    const cleaned = code.trim().toUpperCase();
    if (!cleaned) {
      return { ok: false, message: 'Enter a promo code first (e.g. CANDOACCRA).' };
    }
    if (cleaned === 'CANDOACCRA' || cleaned === 'CANDO50') {
      setPromoCode(cleaned);
      setPromoDiscount(150);
      pushToast('Promo Code Applied', `${cleaned} saved GH₵ 150 on your enquiry`, 'success');
      return { ok: true, message: `Promo "${cleaned}" active: GH₵ 150 discount applied.` };
    }
    if (cleaned === 'FREEACCRA') {
      setPromoCode(cleaned);
      setPromoDiscount(80);
      pushToast('Delivery Credit Applied', 'GH₵ 80 Accra rider credit active', 'success');
      return { ok: true, message: 'Accra delivery waiver (GH₵ 80) applied.' };
    }
    return { ok: false, message: 'Unrecognized code. Try CANDOACCRA or FREEACCRA.' };
  };

  const clearPromoCode = () => {
    setPromoCode('');
    setPromoDiscount(0);
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const toggleWishlist = (productId: string) => {
    const prod = getProductById(productId);
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        pushToast('Removed from Wishlist', prod.shortName, 'info');
        return prev.filter((id) => id !== productId);
      }
      pushToast('Saved to Wishlist', prod.shortName, 'success');
      return [...prev, productId];
    });
  };

  const clearWishlist = () => {
    setWishlist([]);
    pushToast('Wishlist Cleared', 'All saved items removed', 'info');
  };

  const moveAllWishlistToCart = () => {
    if (wishlist.length === 0) return;
    wishlist.forEach((id) => {
      const prod = PRODUCTS.find((p) => p.id === id);
      if (prod) addToCart(prod);
    });
    pushToast('Moved to Shopping Bag', `${wishlist.length} saved items added`, 'success');
  };

  const wishlistProducts = useMemo(
    () => wishlist.map((id) => PRODUCTS.find((p) => p.id === id)).filter((p): p is Product => Boolean(p)),
    [wishlist]
  );

  return (
    <StoreContext.Provider
      value={{
        route,
        selectedProductId,
        shopCategoryPreset,
        swapTargetModel,
        installmentTargetProduct,
        navigate,
        cart,
        cartCount,
        cartSubtotal,
        promoCode,
        promoDiscount,
        applyPromoCode,
        clearPromoCode,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        wishlist,
        wishlistProducts,
        isWishlisted,
        toggleWishlist,
        clearWishlist,
        moveAllWishlistToCart,
        pendingOrder,
        setPendingOrder,
        searchOpen,
        setSearchOpen,
        mobileMenuOpen,
        setMobileMenuOpen,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}

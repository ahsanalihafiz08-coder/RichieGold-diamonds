import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEMO_PRODUCTS, MetalOption, Product } from '../data/products';
import { formatPriceFromAED } from '../config/siteConfig';
import {
  CurrencyCode,
  LOCALE_OPTIONS,
  LanguageCode,
  LocaleId,
  translateText,
} from '../i18n/translations';

export interface CartItem {
  key: string; // productId + metal + ringSize
  productId: string;
  metal: MetalOption;
  ringSize: string;
  quantity: number;
}

interface StoreContextValue {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  wishlistCount: number;
  cartSubtotalAED: number;
  localeId: LocaleId;
  language: LanguageCode;
  currency: CurrencyCode;
  setLocaleId: (localeId: LocaleId) => void;
  formatPrice: (amountAED: number) => string;
  tr: (text: string) => string;
  isCartOpen: boolean;
  isMenuOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  setCartOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  addToCart: (product: Product, metal: MetalOption, ringSize: string, quantity?: number) => void;
  removeFromCart: (key: string) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  getProductById: (productId: string) => Product | undefined;
}

const CART_STORAGE_KEY = 'rgd_cart_v1';
const WISHLIST_STORAGE_KEY = 'rgd_wishlist_v1';
const LOCALE_STORAGE_KEY = 'rgd_locale_v1';

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [localeId, setLocaleId] = useState<LocaleId>(() => {
    try {
      const saved = localStorage.getItem(LOCALE_STORAGE_KEY) as LocaleId | null;
      if (saved && LOCALE_OPTIONS.some((opt) => opt.id === saved)) {
        return saved;
      }
      return 'en-aed';
    } catch {
      return 'en-aed';
    }
  });

  const activeLocale = useMemo(
    () => LOCALE_OPTIONS.find((opt) => opt.id === localeId) ?? LOCALE_OPTIONS[0],
    [localeId]
  );

  const language = activeLocale.language;
  const currency = activeLocale.currency;

  const [isCartOpen, setCartOpen] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota failures
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage quota failures
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, localeId);
    } catch {
      // ignore storage quota failures
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
      document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    }
  }, [localeId, language]);

  const formatPrice = useCallback(
    (amountAED: number) => formatPriceFromAED(amountAED, currency),
    [currency]
  );

  const tr = useCallback(
    (text: string) => translateText(text, language),
    [language]
  );

  const getProductById = (productId: string) =>
    DEMO_PRODUCTS.find((p) => p.id === productId);

  const addToCart = (
    product: Product,
    metal: MetalOption,
    ringSize: string,
    quantity = 1
  ) => {
    const normalizedSize = product.isRing ? ringSize || product.availableRingSizes[0] || '5' : 'Standard';
    const key = `${product.id}__${metal}__${normalizedSize}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          metal,
          ringSize: normalizedSize,
          quantity,
        },
      ];
    });
    setCartOpen(true);
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const updateCartQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(key);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const wishlistCount = wishlist.length;

  const cartSubtotalAED = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = getProductById(item.productId);
      return sum + (product ? product.priceAED * item.quantity : 0);
    }, 0);
  }, [cart]);

  const value: StoreContextValue = {
    products: DEMO_PRODUCTS,
    cart,
    wishlist,
    cartCount,
    wishlistCount,
    cartSubtotalAED,
    localeId,
    language,
    currency,
    setLocaleId,
    formatPrice,
    tr,
    isCartOpen,
    isMenuOpen,
    isSearchOpen,
    quickViewProduct,
    setCartOpen,
    setMenuOpen,
    setSearchOpen,
    setQuickViewProduct,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    toggleWishlist,
    isWishlisted,
    getProductById,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}

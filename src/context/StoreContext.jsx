import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { PERFUMES } from '../data/perfumes';

const StoreContext = createContext(null);

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => safeRead('ihtisham_perfumes_cart_pkr_v3', []));
  const [wishlist, setWishlist] = useState(() => safeRead('ihtisham_perfumes_wish_v3', []));
  const [activeView, setActiveView] = useState('worlds'); // 'worlds' | 'collections' | 'about' | 'contact'
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try { localStorage.setItem('ihtisham_perfumes_cart_pkr_v3', JSON.stringify(cart)); } catch {}
  }, [cart]);

  useEffect(() => {
    try { localStorage.setItem('ihtisham_perfumes_wish_v3', JSON.stringify(wishlist)); } catch {}
  }, [wishlist]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const openView = (view, category = null) => {
    if (category !== null) setActiveCategory(category);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const showToast = (msg) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(msg);
    toastTimerRef.current = setTimeout(() => setToast(null), 3200);
  };

  const addToCart = (productId, sizeIdx = 1, qty = 1, openDrawer = true) => {
    const perfume = PERFUMES.find((p) => p.id === productId);
    if (!perfume) return;
    const sizeObj = perfume.sizes[sizeIdx] || perfume.sizes[1];
    const key = `${perfume.id}__${sizeObj.label}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { key, productId: perfume.id, sizeLabel: sizeObj.label, unitPricePKR: sizeObj.pricePKR, qty }];
    });
    if (openDrawer) {
      showToast(`Added ${perfume.name} (${sizeObj.label}) — Ready to order on WhatsApp`);
      setIsCartOpen(true);
    }
  };

  const updateCartQty = (key, delta) => {
    setCart((prev) =>
      prev.map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    );
  };

  const removeFromCart = (key) => setCart((prev) => prev.filter((i) => i.key !== key));
  const clearCart = () => setCart([]);

  const toggleWishlist = (productId) => {
    const perfume = PERFUMES.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (perfume) showToast(exists ? `Removed ${perfume.name} from wishlist` : `Saved ${perfume.name} to wishlist`);
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const subtotal = cart.reduce((sum, i) => sum + i.unitPricePKR * i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= 10000 ? 0 : 350;
  const total = subtotal + shipping;
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const hasOpenOverlay = Boolean(selectedProduct || isCartOpen || isWishlistOpen || isSearchOpen || isCheckoutOpen);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        activeView,
        setActiveView,
        openView,
        activeCategory,
        setActiveCategory,
        selectedProduct,
        setSelectedProduct,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isSearchOpen,
        setIsSearchOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        hasOpenOverlay,
        toast,
        showToast,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        subtotal,
        shipping,
        total,
        cartCount,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);

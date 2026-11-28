import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CATALOG_ITEMS } from '../data/catalogData';
import { INITIAL_CART_ITEMS } from '../data/checkoutData';
import { storeApi } from '../services/api';
import { CartItem, CatalogItem } from '../types/marketplace';
import { useAuth } from './AuthContext';

interface CompareSlot {
  id: string;
  title: string;
  specSummary: string;
  thumb: string;
}

interface StoreContextValue {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  updateCartQuantity: (id: string, delta: number) => void;
  removeCartItem: (id: string) => void;
  clearCart: () => void;
  wishlistIds: string[];
  toggleWishlist: (id: string, label?: string) => void;
  compareList: CompareSlot[];
  toggleCompare: (item: CompareSlot) => void;
  removeCompare: (id: string) => void;
  clearCompare: () => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const DEFAULT_COMPARE: CompareSlot[] = CATALOG_ITEMS.slice(0, 2).map((item: CatalogItem) => ({
  id: item.id,
  title: item.id === 'porsche-911-turbo-s' ? '911 Turbo S' : 'Ducati SP2',
  specSummary: item.compareSpecSummary,
  thumb: item.compareThumb,
}));

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);
  const [wishlistIds, setWishlistIds] = useState<string[]>([
    '911-gt3-rs',
    'porsche-911-turbo-s',
    'akrapovic-titanium-race-exhaust',
  ]);
  const [compareList, setCompareList] = useState<CompareSlot[]>(DEFAULT_COMPARE);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) return;
    storeApi
      .getState()
      .then((res) => {
        if (res.cart.length > 0) setCartItems(res.cart);
        if (res.wishlist.length > 0) setWishlistIds(res.wishlist);
        if (res.compareList.length > 0) setCompareList(res.compareList);
      })
      .catch(() => {
        // Keep local fallback if store sync fails
      });
  }, [isAuthenticated]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3200);
  }, []);

  const dismissToast = useCallback(() => setToastMessage(null), []);

  const syncCartRemote = useCallback(
    (nextCart: CartItem[]) => {
      if (isAuthenticated) {
        storeApi.syncCart(nextCart).catch(() => {});
      }
    },
    [isAuthenticated]
  );

  const addToCart = useCallback(
    (item: Omit<CartItem, 'quantity'>, quantity = 1) => {
      setCartItems((prev) => {
        const existing = prev.find((c) => c.id === item.id);
        const next = existing
          ? prev.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + quantity } : c))
          : [...prev, { ...item, quantity }];
        syncCartRemote(next);
        return next;
      });
      showToast(`${item.title} added to Commission Manifest.`);
    },
    [showToast, syncCartRemote]
  );

  const updateCartQuantity = useCallback(
    (id: string, delta: number) => {
      setCartItems((prev) => {
        const next = prev
          .map((c) => (c.id === id ? { ...c, quantity: Math.max(0, c.quantity + delta) } : c))
          .filter((c) => c.quantity > 0);
        syncCartRemote(next);
        return next;
      });
    },
    [syncCartRemote]
  );

  const removeCartItem = useCallback(
    (id: string) => {
      setCartItems((prev) => {
        const next = prev.filter((c) => c.id !== id);
        syncCartRemote(next);
        return next;
      });
      showToast('Payload item removed from manifest.');
    },
    [showToast, syncCartRemote]
  );

  const clearCart = useCallback(() => {
    setCartItems([]);
    syncCartRemote([]);
  }, [syncCartRemote]);

  const toggleWishlist = useCallback(
    (id: string, label?: string) => {
      if (isAuthenticated) {
        storeApi
          .toggleWishlist(id)
          .then((res) => {
            setWishlistIds(res.wishlist);
            showToast(
              res.added
                ? `${label ?? 'Item'} saved to Garage Wishlist.`
                : `${label ?? 'Item'} removed from Garage Wishlist.`
            );
          })
          .catch(() => {});
        return;
      }

      setWishlistIds((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
        showToast(
          exists
            ? `${label ?? 'Item'} removed from Garage Wishlist.`
            : `${label ?? 'Item'} saved to Garage Wishlist.`
        );
        return next;
      });
    },
    [isAuthenticated, showToast]
  );

  const toggleCompare = useCallback(
    (slot: CompareSlot) => {
      setCompareList((prev) => {
        let next = prev;
        if (prev.some((s) => s.id === slot.id)) {
          showToast(`${slot.title} removed from Telemetry Comparison.`);
          next = prev.filter((s) => s.id !== slot.id);
        } else if (prev.length >= 3) {
          showToast('Comparison deck holds a maximum of 3 units.');
          return prev;
        } else {
          showToast(`${slot.title} added to Telemetry Comparison.`);
          next = [...prev, slot];
        }
        if (isAuthenticated) storeApi.syncCompare(next).catch(() => {});
        return next;
      });
    },
    [isAuthenticated, showToast]
  );

  const removeCompare = useCallback(
    (id: string) => {
      setCompareList((prev) => {
        const next = prev.filter((s) => s.id !== id);
        if (isAuthenticated) storeApi.syncCompare(next).catch(() => {});
        return next;
      });
    },
    [isAuthenticated]
  );

  const clearCompare = useCallback(() => {
    setCompareList([]);
    if (isAuthenticated) storeApi.syncCompare([]).catch(() => {});
    showToast('Comparison slots cleared.');
  }, [isAuthenticated, showToast]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cartItems,
      cartCount,
      cartTotal,
      addToCart,
      updateCartQuantity,
      removeCartItem,
      clearCart,
      wishlistIds,
      toggleWishlist,
      compareList,
      toggleCompare,
      removeCompare,
      clearCompare,
      toastMessage,
      showToast,
      dismissToast,
    }),
    [
      cartItems,
      cartCount,
      cartTotal,
      addToCart,
      updateCartQuantity,
      removeCartItem,
      clearCart,
      wishlistIds,
      toggleWishlist,
      compareList,
      toggleCompare,
      removeCompare,
      clearCompare,
      toastMessage,
      showToast,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return ctx;
}

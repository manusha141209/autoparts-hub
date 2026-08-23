"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CartItem, Product, UserAccount } from "@/lib/types";

const CART_STORAGE_KEY = "autoparts-hub-cart";
const WISHLIST_STORAGE_KEY = "autoparts-hub-wishlist";
const USER_STORAGE_KEY = "autoparts-hub-user";

interface CartToast {
  productName: string;
  quantity: number;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  user: UserAccount | null;
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  loginUser: (user: UserAccount) => void;
  logoutUser: () => void;
  cartCount: number;
  wishlistCount: number;
  subtotal: number;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<UserAccount | null>(null);
  const [cartToast, setCartToast] = useState<CartToast | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (!cartToast) return;

    const timeout = window.setTimeout(() => setCartToast(null), 3000);
    return () => window.clearTimeout(timeout);
  }, [cartToast]);

  useEffect(() => {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);
    const storedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
    const storedUser = localStorage.getItem(USER_STORAGE_KEY);

    if (storedCart) {
      try {
        setCart(JSON.parse(storedCart));
      } catch {
        setCart([]);
      }
    }

    if (storedWishlist) {
      try {
        setWishlist(JSON.parse(storedWishlist));
      } catch {
        setWishlist([]);
      }
    }

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        setUser(null);
      }
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (hydrated) {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    }
  }, [user, hydrated]);

  const addToCart = (product: Product, quantity = 1) => {
    const addedQuantity = Math.min(quantity, product.stock);

    setCart((current) => {
      const item = current.find((entry) => entry.product.id === product.id);
      if (item) {
        return current.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: Math.min(entry.quantity + addedQuantity, product.stock) }
            : entry
        );
      }
      return [...current, { product, quantity: addedQuantity }];
    });
    setCartToast({ productName: product.name, quantity: addedQuantity });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart((current) =>
      current
        .map((entry) => {
          if (entry.product.id !== productId) return entry;
          const nextQuantity = Math.max(0, quantity);
          return nextQuantity === 0 ? null : { ...entry, quantity: nextQuantity };
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((current) => current.filter((entry) => entry.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const addToWishlist = (productId: string) => {
    setWishlist((current) => (current.includes(productId) ? current : [...current, productId]));
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist((current) => current.filter((id) => id !== productId));
  };

  const loginUser = (nextUser: UserAccount) => setUser(nextUser);
  const logoutUser = () => setUser(null);

  const cardCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      user,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      addToWishlist,
      removeFromWishlist,
      loginUser,
      logoutUser,
      cartCount: cardCount,
      wishlistCount,
      subtotal,
    }),
    [cart, wishlist, user, cardCount, wishlistCount, subtotal]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      {cartToast ? (
        <div className="fixed right-4 top-20 z-50 w-[min( calc(100vw-2rem), 24rem)] rounded-2xl border border-emerald-200 bg-white p-4 shadow-xl" role="status" aria-live="polite">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">✓</div>
            <div>
              <p className="font-semibold text-slate-900">Added to cart</p>
              <p className="mt-1 text-sm text-slate-600">{cartToast.quantity} × {cartToast.productName}</p>
            </div>
          </div>
        </div>
      ) : null}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return context;
}

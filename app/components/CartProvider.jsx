"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

const CartCtx = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [checkout, setCheckout] = useState(null); // null | array of {id,qty,...}
  const [toast, setToast] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("cart");
      if (saved) setItems(JSON.parse(saved));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items, hydrated]);

  const showToast = useCallback((msg) => {
    setToast({ msg, id: Math.random() });
    setTimeout(() => setToast(null), 2200);
  }, []);

  const addItem = useCallback(
    (product, qty = 1, toastMsg) => {
      setItems((prev) => {
        const idx = prev.findIndex((p) => p.id === product.id);
        if (idx > -1) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + qty };
          return next;
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            brand: product.brand,
            qty,
          },
        ];
      });
      if (toastMsg) showToast(toastMsg);
    },
    [showToast]
  );

  const removeItem = useCallback(
    (id) => setItems((prev) => prev.filter((p) => p.id !== id)),
    []
  );

  const setQty = useCallback((id, qty) => {
    setItems((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: Math.max(1, qty) } : p))
        .filter((p) => p.qty > 0)
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const count = useMemo(() => items.reduce((s, p) => s + p.qty, 0), [items]);
  const total = useMemo(
    () => items.reduce((s, p) => s + p.price * p.qty, 0),
    [items]
  );

  const startCheckout = useCallback(
    (list) => {
      setCheckout({ items: list || items, fromCart: !list });
      setDrawerOpen(false);
    },
    [items]
  );
  const closeCheckout = useCallback(() => setCheckout(null), []);

  const value = {
    items,
    addItem,
    removeItem,
    setQty,
    clear,
    count,
    total,
    drawerOpen,
    setDrawerOpen,
    checkout,
    startCheckout,
    closeCheckout,
    toast,
    showToast,
    hydrated,
  };

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

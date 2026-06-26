"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingCart, ArrowRight } from "lucide-react";
import { useCart } from "./CartProvider";
import { useApp } from "../providers";
import { formatPrice } from "@/lib/format";

export default function CartDrawer() {
  const { drawerOpen, setDrawerOpen, items, setQty, removeItem, total, count, startCheckout, clear } = useCart();
  const { t } = useApp();

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed right-0 top-0 z-[71] flex h-full w-full max-w-md flex-col bg-soft shadow-2xl"
          >
            <div className="flex items-center justify-between border-b px-5 py-4">
              <div className="flex items-center gap-2">
                <ShoppingCart size={20} className="text-brand-500" />
                <h3 className="text-lg font-black">{t("cart")}</h3>
                {count > 0 && (
                  <span className="rounded-full brand-gradient px-2 py-0.5 text-xs font-bold text-white">
                    {count}
                  </span>
                )}
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full border transition hover:border-red-400 hover:text-red-500"
              >
                <X size={18} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="grid h-24 w-24 place-items-center rounded-full bg-brand-500/10 text-5xl">🛒</div>
                <h4 className="mt-5 text-lg font-bold">{t("cart_empty")}</h4>
                <p className="mt-1 text-sm text-soft">{t("cart_empty_sub")}</p>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="mt-6 rounded-full border px-6 py-2.5 font-semibold transition hover:border-brand-400"
                >
                  {t("continue_shopping")}
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between px-5 pt-3">
                  <span className="text-xs text-soft">{count} ×</span>
                  <button
                    onClick={clear}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-soft transition hover:text-red-500"
                  >
                    <Trash2 size={13} /> {t("clear_cart")}
                  </button>
                </div>
                <div className="flex-1 space-y-3 overflow-y-auto p-5">
                  <AnimatePresence mode="popLayout">
                    {items.map((it) => (
                      <motion.div
                        key={it.id}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 60 }}
                        className="flex gap-3 rounded-2xl border p-3"
                      >
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-brand-50 to-accent-50">
                          {it.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={it.image} alt="" className="h-full w-full object-cover" />
                          ) : (
                            <div className="grid h-full place-items-center text-xl">📦</div>
                          )}
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="truncate text-sm font-bold leading-tight">{it.name}</div>
                              <div className="text-xs text-accent-500">{it.brand}</div>
                            </div>
                            <button
                              onClick={() => removeItem(it.id)}
                              className="shrink-0 text-soft transition hover:text-red-500"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between pt-1.5">
                            <div className="flex items-center gap-1.5">
                              <button onClick={() => setQty(it.id, it.qty - 1)} className="grid h-7 w-7 place-items-center rounded-lg border transition hover:border-brand-400">
                                <Minus size={13} />
                              </button>
                              <span className="w-5 text-center text-sm font-bold">{it.qty}</span>
                              <button onClick={() => setQty(it.id, it.qty + 1)} className="grid h-7 w-7 place-items-center rounded-lg border transition hover:border-brand-400">
                                <Plus size={13} />
                              </button>
                            </div>
                            <div className="text-sm font-extrabold">
                              {formatPrice(it.price * it.qty)}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                <div className="border-t p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-soft">{t("order_total")}</span>
                    <span className="text-2xl font-black gradient-text">
                      {formatPrice(total)} <span className="text-sm text-soft">{t("currency")}</span>
                    </span>
                  </div>
                  <button
                    onClick={() => startCheckout()}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full brand-gradient py-3.5 font-bold text-white shadow-xl shadow-brand-500/30 transition hover:scale-[1.02]"
                  >
                    {t("checkout")}
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

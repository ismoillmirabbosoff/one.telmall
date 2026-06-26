"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Loader2, CheckCircle2, User, Phone, MapPin, MessageSquare, ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";
import { useApp } from "../providers";
import { formatPrice } from "@/lib/format";

export default function OrderModal() {
  const { checkout, closeCheckout, clear } = useCart();
  const { t } = useApp();

  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "", address: "", comment: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errMsg, setErrMsg] = useState("");

  useEffect(() => {
    if (checkout) {
      setItems(checkout.items.map((i) => ({ ...i, qty: i.qty || 1 })));
      setStatus("idle");
      setErrMsg("");
    }
  }, [checkout]);

  if (!checkout) return null;

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const setItemQty = (id, d) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + d) } : i))
    );

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setErrMsg(t("required_err"));
      return;
    }
    setStatus("sending");
    setErrMsg("");
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({ id: i.id, qty: i.qty })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "error");
      setStatus("success");
      if (checkout.fromCart) clear();
    } catch (err) {
      setStatus("error");
      setErrMsg(t("order_error"));
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => status !== "sending" && closeCheckout()}
        className="fixed inset-0 z-[80] grid place-items-center bg-black/50 p-4 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.92, y: 24, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.92, y: 24, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
          className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border bg-soft shadow-2xl"
        >
          {status === "success" ? (
            <div className="p-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand-500/15"
              >
                <CheckCircle2 size={44} className="text-brand-500" />
              </motion.div>
              <h3 className="mt-5 text-xl font-black">{t("order_success_t")}</h3>
              <p className="mt-2 text-soft">{t("order_success_d")}</p>
              <button
                onClick={closeCheckout}
                className="mt-6 w-full rounded-full brand-gradient py-3 font-bold text-white shadow-lg transition hover:scale-[1.02]"
              >
                {t("continue_shopping")}
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="sticky top-0 flex items-center justify-between border-b bg-soft px-5 py-4">
                <div>
                  <h3 className="text-lg font-black">{t("order_title")}</h3>
                  <p className="text-xs text-soft">{t("order_sub")}</p>
                </div>
                <button
                  type="button"
                  onClick={closeCheckout}
                  className="grid h-8 w-8 place-items-center rounded-full border transition hover:border-red-400 hover:text-red-500"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-4 p-5">
                {/* Items */}
                <div className="space-y-2.5">
                  {items.map((it) => (
                    <div key={it.id} className="flex items-center gap-3 rounded-2xl border p-2.5">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-brand-50 to-accent-50">
                        {it.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={it.image} alt="" className="h-full w-full object-cover" />
                        ) : (
                          <div className="grid h-full place-items-center">📦</div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold">{it.name}</div>
                        <div className="text-xs text-soft">{formatPrice(it.price)} {t("currency")}</div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button type="button" onClick={() => setItemQty(it.id, -1)} className="grid h-7 w-7 place-items-center rounded-lg border transition hover:border-brand-400">
                          <Minus size={13} />
                        </button>
                        <span className="w-5 text-center text-sm font-bold">{it.qty}</span>
                        <button type="button" onClick={() => setItemQty(it.id, 1)} className="grid h-7 w-7 place-items-center rounded-lg border transition hover:border-brand-400">
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Form fields */}
                <FieldIcon icon={User}>
                  <input
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder={t("full_name_ph")}
                    className={inp}
                    required
                  />
                </FieldIcon>
                <FieldIcon icon={Phone}>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className={inp}
                    required
                  />
                </FieldIcon>
                <FieldIcon icon={MapPin}>
                  <input
                    value={form.address}
                    onChange={(e) => set("address", e.target.value)}
                    placeholder={t("address_ph")}
                    className={inp}
                  />
                </FieldIcon>
                <FieldIcon icon={MessageSquare} top>
                  <textarea
                    rows={2}
                    value={form.comment}
                    onChange={(e) => set("comment", e.target.value)}
                    placeholder={t("comment_ph")}
                    className={inp}
                  />
                </FieldIcon>

                {errMsg && (
                  <div className="rounded-xl bg-red-500/10 px-3 py-2 text-sm font-medium text-red-500">
                    {errMsg}
                  </div>
                )}
              </div>

              <div className="sticky bottom-0 border-t bg-soft p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-soft">{t("order_total")}</span>
                  <span className="text-xl font-black gradient-text">
                    {formatPrice(total)} <span className="text-sm text-soft">{t("currency")}</span>
                  </span>
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full brand-gradient py-3.5 font-bold text-white shadow-xl shadow-brand-500/30 transition hover:scale-[1.02] disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 size={18} className="animate-spin" /> {t("sending")}
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={18} /> {t("submit_order")}
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

const inp =
  "w-full bg-transparent text-sm outline-none placeholder:text-soft/60";

function FieldIcon({ icon: Icon, children, top }) {
  return (
    <div className={`flex gap-3 rounded-2xl border px-3.5 py-3 transition focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-400/20 ${top ? "items-start" : "items-center"}`}>
      <Icon size={17} className={`shrink-0 text-soft ${top ? "mt-0.5" : ""}`} />
      {children}
    </div>
  );
}

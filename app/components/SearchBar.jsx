"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, TrendingUp, Clock, ArrowUpRight } from "lucide-react";
import { useApp } from "../providers";
import { formatPrice } from "@/lib/format";
import { loc, locAll } from "@/lib/localize";
import SmartImage from "./SmartImage";

// Module-level cache so we only fetch the catalog once per session.
let CACHE = null;

export default function SearchBar({ compact = false }) {
  const { t, lang } = useApp();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [data, setData] = useState(CACHE);
  const [active, setActive] = useState(-1);
  const [recent, setRecent] = useState([]);
  const boxRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    try {
      setRecent(JSON.parse(localStorage.getItem("recentSearch") || "[]"));
    } catch {}
  }, []);

  const ensureData = useCallback(async () => {
    if (CACHE) {
      setData(CACHE);
      return;
    }
    const [products, categories] = await Promise.all([
      fetch("/api/products").then((r) => r.json()),
      fetch("/api/categories").then((r) => r.json()),
    ]);
    CACHE = { products, categories };
    setData(CACHE);
  }, []);

  useEffect(() => {
    function onClick(e) {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const ql = q.trim().toLowerCase();
  const products = data?.products || [];
  const categories = data?.categories || [];

  const matchedProducts = ql
    ? products
        .filter(
          (p) =>
            locAll(p.name).toLowerCase().includes(ql) ||
            (p.brand || "").toLowerCase().includes(ql)
        )
        .slice(0, 6)
    : [];
  const matchedCats = ql
    ? categories.filter((c) => locAll(c.name).toLowerCase().includes(ql)).slice(0, 4)
    : [];

  // Flattened list for keyboard navigation: [products..., "all"]
  const navItems = [
    ...matchedProducts.map((p) => ({ type: "product", item: p })),
    ...(ql ? [{ type: "all" }] : []),
  ];

  function saveRecent(term) {
    if (!term.trim()) return;
    const next = [term, ...recent.filter((r) => r !== term)].slice(0, 5);
    setRecent(next);
    localStorage.setItem("recentSearch", JSON.stringify(next));
  }

  function goSearch(term) {
    const value = (term ?? q).trim();
    if (!value) return;
    saveRecent(value);
    setOpen(false);
    inputRef.current?.blur();
    router.push(`/search?q=${encodeURIComponent(value)}`);
  }

  function goProduct(p) {
    saveRecent(loc(p.name, lang));
    setOpen(false);
    inputRef.current?.blur();
    router.push(`/product/${p.id}`);
  }

  function onKeyDown(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, navItems.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const sel = navItems[active];
      if (sel?.type === "product") goProduct(sel.item);
      else goSearch();
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div ref={boxRef} className="relative w-full">
      <div
        className={`flex items-center gap-2 rounded-2xl border-2 bg-soft px-3 transition ${
          open ? "border-brand-500 ring-4 ring-brand-500/10" : "border-transparent bg-black/5 dark:bg-white/5"
        } ${compact ? "h-10" : "h-12"}`}
      >
        <Search size={18} className="shrink-0 text-soft" />
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onFocus={() => {
            setOpen(true);
            ensureData();
          }}
          onKeyDown={onKeyDown}
          placeholder={t("search_big_ph")}
          className="h-full w-full bg-transparent text-sm outline-none placeholder:text-soft/70"
        />
        {q && (
          <button onClick={() => { setQ(""); inputRef.current?.focus(); }} className="text-soft transition hover:text-red-500">
            <X size={16} />
          </button>
        )}
        {!compact && (
          <button
            onClick={() => goSearch()}
            className="hidden h-8 items-center rounded-xl brand-gradient px-4 text-sm font-semibold text-white transition hover:scale-105 sm:flex"
          >
            <Search size={16} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-full z-[60] mt-2 max-h-[70vh] overflow-y-auto rounded-2xl border bg-soft p-2 shadow-2xl"
          >
            {!ql && (
              <div className="p-2">
                {recent.length > 0 && (
                  <>
                    <div className="mb-1.5 flex items-center gap-1.5 px-1 text-xs font-bold uppercase tracking-wide text-soft">
                      <Clock size={13} /> {t("recent_search")}
                    </div>
                    <div className="mb-3 flex flex-wrap gap-2">
                      {recent.map((r) => (
                        <button
                          key={r}
                          onClick={() => { setQ(r); goSearch(r); }}
                          className="rounded-full border px-3 py-1.5 text-sm transition hover:border-brand-400 hover:text-brand-500"
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </>
                )}
                <div className="mb-1.5 flex items-center gap-1.5 px-1 text-xs font-bold uppercase tracking-wide text-soft">
                  <TrendingUp size={13} /> {t("top_brands")}
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Apple", "Samsung", "Xiaomi", "Sony", "JBL"].map((b) => (
                    <button
                      key={b}
                      onClick={() => { setQ(b); goSearch(b); }}
                      className="rounded-full bg-brand-500/10 px-3 py-1.5 text-sm font-medium text-brand-600 transition hover:bg-brand-500 hover:text-white"
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {ql && matchedCats.length > 0 && (
              <div className="mb-1 px-1">
                <div className="px-1 py-1 text-xs font-bold uppercase tracking-wide text-soft">
                  {t("suggest_categories")}
                </div>
                <div className="flex flex-wrap gap-2 px-1 pb-2">
                  {matchedCats.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => { setOpen(false); router.push(`/search?cat=${c.id}`); }}
                      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition hover:border-brand-400 hover:text-brand-500"
                    >
                      <span>{c.icon}</span> {loc(c.name, lang)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {ql && matchedProducts.length > 0 && (
              <div>
                <div className="px-2 py-1 text-xs font-bold uppercase tracking-wide text-soft">
                  {t("suggest_products")}
                </div>
                {matchedProducts.map((p, i) => (
                  <button
                    key={p.id}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => goProduct(p)}
                    className={`flex w-full items-center gap-3 rounded-xl p-2 text-left transition ${
                      active === i ? "bg-brand-500/10" : "hover:bg-black/5 dark:hover:bg-white/5"
                    }`}
                  >
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-brand-50 to-accent-50">
                      <SmartImage src={p.image} alt="" sizes="44px" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold">{loc(p.name, lang)}</div>
                      <div className="text-xs text-accent-500">{p.brand}</div>
                    </div>
                    <div className="shrink-0 text-sm font-bold">
                      {formatPrice(p.price)} <span className="text-xs font-normal text-soft">{t("currency")}</span>
                    </div>
                  </button>
                ))}
                <button
                  onClick={() => goSearch()}
                  onMouseEnter={() => setActive(matchedProducts.length)}
                  className={`mt-1 flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-bold text-brand-600 transition ${
                    active === matchedProducts.length ? "bg-brand-500/10" : "hover:bg-brand-500/10"
                  }`}
                >
                  {t("show_all_results")} <ArrowUpRight size={15} />
                </button>
              </div>
            )}

            {ql && matchedProducts.length === 0 && matchedCats.length === 0 && (
              <div className="px-3 py-8 text-center">
                <div className="text-3xl">🔍</div>
                <p className="mt-2 text-sm text-soft">{t("empty")}</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

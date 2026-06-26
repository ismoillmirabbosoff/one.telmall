"use client";

import { useState, useMemo, useEffect } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useApp } from "../providers";
import { loc, locAll } from "@/lib/localize";
import ProductCard from "../components/ProductCard";

export default function SearchResults({ products, categories, initialQuery, initialCat }) {
  const { t, lang } = useApp();
  const [query, setQuery] = useState(initialQuery);
  const [cat, setCat] = useState(initialCat);
  const [sort, setSort] = useState("new");

  useEffect(() => setQuery(initialQuery), [initialQuery]);
  useEffect(() => setCat(initialCat), [initialCat]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const okCat = cat === "all" || p.categoryId === cat;
      const okQ =
        !query ||
        locAll(p.name).toLowerCase().includes(query.toLowerCase()) ||
        (p.brand || "").toLowerCase().includes(query.toLowerCase());
      return okCat && okQ;
    });
    if (sort === "cheap") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "expensive") list = [...list].sort((a, b) => b.price - a.price);
    else list = [...list].sort((a, b) => b.createdAt - a.createdAt);
    return list;
  }, [products, query, cat, sort]);

  return (
    <div className="mx-auto max-w-7xl px-6 pt-8">
      <div className="mb-6">
        <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
          {t("search_results")}
        </h1>
        <p className="mt-1 text-soft">
          {query && (
            <>
              <span className="font-semibold text-brand-600">“{query}”</span> ·{" "}
            </>
          )}
          {filtered.length} {t("products_found")}
        </p>
      </div>

      {/* Local search box */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-soft" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search_big_ph")}
            className="w-full rounded-2xl border-2 border-transparent bg-black/5 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-brand-500 focus:bg-soft dark:bg-white/5"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-2xl border bg-soft px-4 py-3 text-sm font-medium outline-none transition focus:border-brand-400"
        >
          <option value="new">{t("sort_new")}</option>
          <option value="cheap">{t("sort_cheap")}</option>
          <option value="expensive">{t("sort_expensive")}</option>
        </select>
      </div>

      {/* Category chips */}
      <div className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-1">
        <Chip active={cat === "all"} onClick={() => setCat("all")}>{t("all")}</Chip>
        {categories.map((c) => (
          <Chip key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>
            <span className="mr-1">{c.icon}</span>{loc(c.name, lang)}
          </Chip>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 pb-16 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <div className="text-5xl">🔍</div>
          <p className="mt-3 text-soft">{t("empty")}</p>
        </div>
      )}
    </div>
  );
}

function Chip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
        active
          ? "brand-gradient text-white shadow-lg shadow-brand-500/25"
          : "border bg-soft text-soft hover:border-brand-300 hover:text-brand-500"
      }`}
    >
      {children}
    </button>
  );
}

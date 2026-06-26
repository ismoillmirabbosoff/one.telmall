"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Truck,
  ShieldCheck,
  CreditCard,
  Headphones,
  ArrowRight,
  Flame,
  Percent,
  Sparkles,
  Tag,
} from "lucide-react";
import { useApp } from "../providers";
import { loc, locAll } from "@/lib/localize";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import BannerCarousel from "./BannerCarousel";

export default function HomeClient({ categories, products, banners = [] }) {
  const { t, lang } = useApp();
  const [activeCat, setActiveCat] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("new");

  const counts = useMemo(() => {
    const map = {};
    products.forEach((p) => {
      map[p.categoryId] = (map[p.categoryId] || 0) + 1;
    });
    return map;
  }, [products]);

  const popular = useMemo(
    () => [...products].sort((a, b) => b.rating - a.rating).slice(0, 10),
    [products]
  );

  const discounted = useMemo(
    () => products.filter((p) => p.oldPrice > p.price).slice(0, 5),
    [products]
  );

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const okCat = activeCat === "all" || p.categoryId === activeCat;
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
  }, [products, activeCat, query, sort]);

  const quickTiles = [
    { icon: Percent, label: t("discounts"), c: "from-accent-400 to-accent-600", href: "#catalog" },
    { icon: Sparkles, label: t("new_arrivals"), c: "from-brand-400 to-brand-600", href: "#popular" },
    { icon: Truck, label: t("free_delivery"), c: "from-emerald-400 to-emerald-600", href: "#catalog" },
    { icon: Tag, label: t("top_brands"), c: "from-orange-400 to-orange-600", href: "/search" },
  ];

  const features = [
    { icon: Truck, t: t("feat_1_t"), d: t("feat_1_d"), c: "brand" },
    { icon: ShieldCheck, t: t("feat_2_t"), d: t("feat_2_d"), c: "accent" },
    { icon: CreditCard, t: t("feat_3_t"), d: t("feat_3_d"), c: "brand" },
    { icon: Headphones, t: t("feat_4_t"), d: t("feat_4_d"), c: "accent" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6">
      {/* BANNER */}
      <BannerCarousel banners={banners} />

      {/* QUICK TILES */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {quickTiles.map((q, i) => (
          <motion.a
            key={i}
            href={q.href}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="group flex items-center gap-3 rounded-2xl border bg-soft p-3.5 transition hover:-translate-y-1 hover:card-glow"
          >
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${q.c} text-white transition-transform group-hover:scale-110`}>
              <q.icon size={20} />
            </span>
            <span className="text-sm font-bold leading-tight">{q.label}</span>
          </motion.a>
        ))}
      </div>

      {/* CATEGORY TILES */}
      <section id="categories" className="scroll-mt-28 py-10">
        <SectionHead title={t("cat_title")} sub={t("cat_sub")} />
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-5">
          {categories.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={`/search?cat=${c.id}`}
                className="group flex flex-col items-center gap-2.5 rounded-3xl border bg-soft p-4 text-center transition hover:-translate-y-1.5 hover:card-glow hover:border-brand-300"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-100 to-accent-100 text-3xl transition-transform group-hover:scale-110 group-hover:rotate-6 dark:from-brand-500/15 dark:to-accent-500/15">
                  {c.icon}
                </span>
                <div>
                  <div className="text-sm font-bold leading-tight">{loc(c.name, lang)}</div>
                  <div className="text-xs text-soft">{counts[c.id] || 0} ta</div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* POPULAR PRODUCTS — prominent */}
      <section id="popular" className="scroll-mt-28 py-4">
        <div className="mb-6 flex items-end justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-accent-400 to-accent-600 text-white shadow-lg">
              <Flame size={22} />
            </span>
            <div>
              <h2 className="text-2xl font-black tracking-tight sm:text-3xl">{t("popular")}</h2>
              <p className="text-sm text-soft">{t("popular_sub")}</p>
            </div>
          </div>
          <Link href="/search" className="hidden items-center gap-1 text-sm font-semibold text-brand-600 transition hover:gap-2 sm:flex">
            {t("view_all")} <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4 lg:grid-cols-5">
          {popular.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* DISCOUNT STRIP */}
      {discounted.length > 0 && (
        <section className="py-8">
          <div className="rounded-[2rem] border bg-gradient-to-br from-accent-50 to-brand-50 p-5 dark:from-accent-500/10 dark:to-brand-500/10 sm:p-7">
            <div className="mb-5 flex items-center gap-2">
              <Percent size={22} className="text-accent-500" />
              <h2 className="text-xl font-black sm:text-2xl">{t("discounts")} 🔥</h2>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
              {discounted.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FULL CATALOG with filters */}
      <section id="catalog" className="scroll-mt-28 py-8">
        <SectionHead title={t("products_title")} sub={t("products_sub")} />

        <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            <Chip active={activeCat === "all"} onClick={() => setActiveCat("all")}>
              {t("all")}
            </Chip>
            {categories.map((c) => (
              <Chip key={c.id} active={activeCat === c.id} onClick={() => setActiveCat(c.id)}>
                <span className="mr-1">{c.icon}</span>
                {loc(c.name, lang)}
              </Chip>
            ))}
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1 lg:w-64">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-soft" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("search_ph")}
                className="w-full rounded-full border bg-soft py-2.5 pl-9 pr-4 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20"
              />
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border bg-soft px-4 py-2.5 text-sm outline-none transition focus:border-brand-400"
            >
              <option value="new">{t("sort_new")}</option>
              <option value="cheap">{t("sort_cheap")}</option>
              <option value="expensive">{t("sort_expensive")}</option>
            </select>
          </div>
        </div>

        <motion.div layout className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <div className="text-5xl">🔍</div>
            <p className="mt-3 text-soft">{t("empty")}</p>
          </div>
        )}
      </section>

      {/* FEATURES */}
      <section className="py-12">
        <SectionHead title={t("feat_title")} sub="" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={i} delay={i * 0.07}>
              <div className="group h-full rounded-3xl border bg-soft p-6 transition hover:-translate-y-1.5 hover:card-glow">
                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl text-white transition-transform group-hover:scale-110 ${
                    f.c === "brand" ? "brand-gradient" : "bg-gradient-to-br from-accent-400 to-accent-600"
                  }`}
                >
                  <f.icon size={22} />
                </span>
                <h3 className="mt-4 font-bold">{f.t}</h3>
                <p className="mt-1.5 text-sm text-soft">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] brand-gradient p-10 text-center text-white sm:p-16">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/15 blur-2xl" />
            <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-white/15 blur-2xl" />
            <h2 className="relative text-3xl font-black sm:text-4xl">{t("cta_title")}</h2>
            <p className="relative mx-auto mt-3 max-w-xl text-white/90">{t("cta_sub")}</p>
            <a
              href="#catalog"
              className="relative mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-bold text-brand-700 shadow-xl transition hover:scale-105"
            >
              {t("cta_btn")} <ArrowRight size={18} />
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function SectionHead({ title, sub }) {
  return (
    <div className="mb-7">
      <h2 className="text-2xl font-black tracking-tight sm:text-3xl">{title}</h2>
      {sub && <p className="mt-1.5 text-soft">{sub}</p>}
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

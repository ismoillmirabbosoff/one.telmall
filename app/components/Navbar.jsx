"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "../providers";
import { loc } from "@/lib/localize";
import { useCart } from "./CartProvider";
import { ThemeToggle, LangSwitch } from "./ThemeLang";
import SearchBar from "./SearchBar";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  ShoppingCart,
  Menu,
  X,
  Sparkles,
  LayoutGrid,
  MapPin,
  ChevronDown,
  Heart,
} from "lucide-react";

export default function Navbar() {
  const { t, lang } = useApp();
  const { count, setDrawerOpen } = useCart();
  const pathname = usePathname();
  const [categories, setCategories] = useState([]);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const catalogRef = useRef(null);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then(setCategories)
      .catch(() => {});
  }, []);

  // Hide the header when scrolling down; reveal it as soon as the user
  // scrolls back up (or reaches the top).
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      if (y < 80) setHidden(false);
      else if (y > last + 6) setHidden(true);
      else if (y < last - 6) setHidden(false);
      last = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setCatalogOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onClick(e) {
      if (catalogRef.current && !catalogRef.current.contains(e.target))
        setCatalogOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const isHidden = hidden && !catalogOpen && !mobileOpen;

  return (
    <header className="relative z-50">
      {/* Sticky sliding main header (search row) */}
      <div
        className="sticky top-0 z-50 glass border-b shadow-sm transition-transform duration-300 ease-out will-change-transform"
        style={{ transform: isHidden ? "translateY(-100%)" : "translateY(0)" }}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="group flex shrink-0 items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl brand-gradient text-white shadow-lg transition-transform group-hover:rotate-12">
              <ShoppingBag size={18} />
            </span>
            <span className="hidden text-lg font-extrabold tracking-tight sm:block">
              Tel<span className="gradient-text">Mall</span>
            </span>
          </Link>

          {/* Catalog button + mega menu */}
          <div ref={catalogRef} className="relative hidden md:block">
            <button
              onClick={() => setCatalogOpen((o) => !o)}
              className="inline-flex items-center gap-2 rounded-xl brand-gradient px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:scale-[1.03]"
            >
              <LayoutGrid size={17} /> {t("catalog_btn")}
              <ChevronDown size={15} className={`transition-transform ${catalogOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {catalogOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full z-[60] mt-2 w-72 rounded-2xl border bg-soft p-2 shadow-2xl"
                >
                  <div className="px-2 py-1.5 text-xs font-bold uppercase tracking-wide text-soft">
                    {t("all_categories")}
                  </div>
                  {categories.map((c) => (
                    <Link
                      key={c.id}
                      href={`/search?cat=${c.id}`}
                      className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition hover:bg-brand-500/10"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-100 to-accent-100 text-lg dark:from-brand-500/15 dark:to-accent-500/15">
                        {c.icon}
                      </span>
                      <span className="font-semibold">{loc(c.name, lang)}</span>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Search */}
          <div className="flex-1">
            <SearchBar />
          </div>

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-1.5">
            <div className="hidden lg:block">
              <LangSwitch />
            </div>
            <ThemeToggle />
            <Link
              href="/search"
              className="hidden h-9 w-9 place-items-center rounded-full border bg-soft transition hover:scale-110 hover:border-brand-400 sm:grid"
              aria-label={t("saved")}
            >
              <Heart size={17} />
            </Link>
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label={t("cart")}
              className="relative grid h-9 w-9 place-items-center rounded-full border bg-soft transition hover:scale-110 hover:border-brand-400"
            >
              <ShoppingCart size={17} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-1.5 -top-1.5 grid h-5 min-w-[1.25rem] place-items-center rounded-full brand-gradient px-1 text-[10px] font-bold text-white shadow"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="grid h-9 w-9 place-items-center rounded-full border bg-soft md:hidden"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu (drops from the sticky header) */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t glass md:hidden"
            >
              <div className="space-y-1 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <LangSwitch />
                  <span className="inline-flex items-center gap-1 text-xs text-soft">
                    <MapPin size={13} className="text-brand-500" /> {t("location")}
                  </span>
                </div>
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    href={`/search?cat=${c.id}`}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-brand-500/10"
                  >
                    <span className="text-lg">{c.icon}</span>
                    <span className="font-medium">{loc(c.name, lang)}</span>
                  </Link>
                ))}
                <Link
                  href="/admin"
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl brand-gradient py-3 font-semibold text-white"
                >
                  <Sparkles size={15} /> {t("nav_admin")}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Category strip — not sticky: scrolls away naturally and only
          reappears when the page is back at the very top (no flicker). */}
      <div className="glass border-b">
        <div className="no-scrollbar mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2 sm:px-6">
          <Link
            href="/"
            className="shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold text-soft transition hover:bg-brand-500/10 hover:text-brand-600"
          >
            🏠 {t("nav_home")}
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/search?cat=${c.id}`}
              className="shrink-0 rounded-full px-3 py-1.5 text-sm font-medium text-soft transition hover:bg-brand-500/10 hover:text-brand-600"
            >
              <span className="mr-1">{c.icon}</span>
              {loc(c.name, lang)}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

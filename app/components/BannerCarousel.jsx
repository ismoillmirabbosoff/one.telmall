"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useApp } from "../providers";
import { loc, gradientClass } from "@/lib/localize";
import SmartImage from "./SmartImage";

export default function BannerCarousel({ banners }) {
  const { t, lang } = useApp();
  const [i, setI] = useState(0);
  const n = banners.length;

  const next = useCallback(() => setI((p) => (p + 1) % n), [n]);
  const prev = () => setI((p) => (p - 1 + n) % n);

  useEffect(() => {
    if (n < 2) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next, n]);

  if (n === 0) return null;
  const b = banners[Math.min(i, n - 1)];

  return (
    <div className="relative overflow-hidden rounded-[2rem] shadow-xl">
      <div className={`relative ${gradientClass(b.gradient)}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="grid items-center gap-4 px-7 py-10 sm:px-12 sm:py-14 md:grid-cols-2"
          >
            <div className="relative z-10 text-white">
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur"
              >
                {loc(b.tag, lang)}
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mt-4 text-3xl font-black leading-tight sm:text-5xl"
              >
                {loc(b.title, lang)}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-3 max-w-sm text-sm text-white/90 sm:text-lg"
              >
                {loc(b.subtitle, lang)}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                <Link
                  href={b.href}
                  className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-gray-900 shadow-lg transition hover:scale-105"
                >
                  {t("hero_cta")}
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>

            <div className="relative hidden h-full items-center justify-center md:flex">
              {b.image && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85, x: 30 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-56 w-56 overflow-hidden rounded-3xl shadow-2xl"
                >
                  <SmartImage src={b.image} alt="" sizes="280px" priority={i === 0} />
                </motion.div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/15 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 h-56 w-56 rounded-full bg-black/10 blur-2xl" />
      </div>

      {/* Controls */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/30 text-white backdrop-blur transition hover:bg-white/50"
        aria-label="prev"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/30 text-white backdrop-blur transition hover:bg-white/50"
        aria-label="next"
      >
        <ChevronRight size={18} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {banners.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === i ? "w-7 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

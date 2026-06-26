"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Star,
  ShoppingCart,
  ChevronLeft,
  ShieldCheck,
  Truck,
  RefreshCw,
  Check,
} from "lucide-react";
import { useApp } from "../../providers";
import { useCart } from "../../components/CartProvider";
import { formatPrice } from "@/lib/format";
import { loc } from "@/lib/localize";
import ProductCard from "../../components/ProductCard";
import Reveal from "../../components/Reveal";
import SmartImage from "../../components/SmartImage";

export default function ProductView({ product, related, category }) {
  const { t, lang } = useApp();
  const { addItem, startCheckout } = useCart();
  const name = loc(product.name, lang);
  const description = loc(product.description, lang);
  const cartItem = {
    id: product.id,
    name,
    price: product.price,
    image: product.image,
    brand: product.brand,
    qty: 1,
  };
  const single = [cartItem];
  const discount =
    product.oldPrice > product.price
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-7xl px-6 pt-8">
      <Link
        href="/#products"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-soft transition hover:text-brand-500"
      >
        <ChevronLeft size={16} /> {t("back")}
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2.5rem] border bg-gradient-to-br from-brand-50 to-accent-50 p-6 dark:from-white/5 dark:to-white/0"
        >
          <div className="absolute inset-0 -z-0 m-auto h-2/3 w-2/3 rounded-full brand-gradient opacity-20 blur-3xl" />
          <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-3xl shadow-xl">
            <SmartImage src={product.image} alt={name} sizes="(max-width:1024px) 100vw, 50vw" priority />
          </div>
          {discount > 0 && (
            <span className="absolute right-8 top-8 rounded-full brand-gradient px-3 py-1.5 text-sm font-bold text-white shadow-lg">
              -{discount}%
            </span>
          )}
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col"
        >
          <div className="flex items-center gap-2">
            {category && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-600">
                {category.icon} {loc(category.name, lang)}
              </span>
            )}
            {product.brand && (
              <span className="text-xs font-bold uppercase tracking-wide text-accent-500">
                {product.brand}
              </span>
            )}
          </div>

          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            {name}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={16}
                  className={
                    s <= Math.round(product.rating)
                      ? "fill-accent-400 text-accent-400"
                      : "text-soft/40"
                  }
                />
              ))}
              <span className="ml-1 text-sm font-semibold">{product.rating}</span>
            </div>
            <span className="text-sm text-soft">·</span>
            <span
              className={`text-sm font-semibold ${
                product.stock > 0 ? "text-brand-500" : "text-red-400"
              }`}
            >
              {product.stock > 0 ? `${product.stock} ${t("in_stock")}` : t("out_stock")}
            </span>
          </div>

          <div className="mt-6 flex items-end gap-3">
            <span className="text-4xl font-black gradient-text">
              {formatPrice(product.price)}
            </span>
            <span className="mb-1 text-lg font-semibold text-soft">{t("currency")}</span>
            {product.oldPrice > product.price && (
              <span className="mb-1.5 text-lg text-soft line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          {description && (
            <div className="mt-6">
              <h3 className="text-sm font-bold uppercase tracking-wide text-soft">
                {t("desc")}
              </h3>
              <p className="mt-2 leading-relaxed text-soft">{description}</p>
            </div>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={() => startCheckout(single)}
              disabled={product.stock === 0}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full brand-gradient px-6 py-3.5 font-bold text-white shadow-xl shadow-brand-500/30 transition hover:scale-[1.02] active:scale-95 disabled:opacity-50"
            >
              <ShoppingCart size={19} /> {t("order")}
            </button>
            <button
              onClick={() => addItem(cartItem, 1, t("add_success"))}
              disabled={product.stock === 0}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-brand-500 px-6 py-3.5 font-bold text-brand-600 transition hover:bg-brand-500 hover:text-white disabled:opacity-50"
            >
              {t("add_cart")}
            </button>
          </div>

          <div className="mt-7 grid grid-cols-3 gap-3 border-t pt-6">
            <Perk icon={Truck} text={t("feat_1_t")} />
            <Perk icon={ShieldCheck} text={t("feat_2_t")} />
            <Perk icon={RefreshCw} text={t("feat_4_t")} />
          </div>
        </motion.div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-16">
          <Reveal>
            <h2 className="mb-7 text-2xl font-black tracking-tight">{t("related")}</h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Perk({ icon: Icon, text }) {
  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-500/10 text-brand-500">
        <Icon size={18} />
      </span>
      <span className="text-xs font-medium text-soft">{text}</span>
    </div>
  );
}

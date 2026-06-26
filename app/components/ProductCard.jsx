"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ShoppingCart, Plus } from "lucide-react";
import { useApp } from "../providers";
import { useCart } from "./CartProvider";
import { formatPrice } from "@/lib/format";
import { loc } from "@/lib/localize";
import SmartImage from "./SmartImage";

export default function ProductCard({ product, index = 0 }) {
  const { t, lang } = useApp();
  const { addItem, startCheckout } = useCart();
  const out = product.stock <= 0;
  const name = loc(product.name, lang);
  const cartItem = {
    id: product.id,
    name,
    price: product.price,
    image: product.image,
    brand: product.brand,
    qty: 1,
  };
  const discount =
    product.oldPrice > product.price
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: (index % 8) * 0.05 }}
      whileHover={{ y: -8 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border bg-soft transition-shadow duration-300 hover:card-glow"
    >
      <Link href={`/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-gradient-to-br from-brand-50 to-accent-50 dark:from-white/5 dark:to-white/0">
        <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110">
          <SmartImage src={product.image} alt={name} sizes="(max-width:768px) 50vw, 20vw" />
        </div>

        <div className="absolute left-3 top-3 z-10 flex flex-col gap-1.5">
          {product.badge && (
            <span className="rounded-full bg-black/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="rounded-full brand-gradient px-2.5 py-1 text-[11px] font-bold text-white">
              -{discount}%
            </span>
          )}
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {product.brand && (
          <span className="text-[11px] font-semibold uppercase tracking-wide text-accent-500">
            {product.brand}
          </span>
        )}
        <Link href={`/product/${product.id}`}>
          <h3 className="mt-0.5 line-clamp-2 font-bold leading-snug transition group-hover:text-brand-500">
            {name}
          </h3>
        </Link>

        <div className="mt-1 flex items-center gap-1 text-xs text-soft">
          <Star size={13} className="fill-accent-400 text-accent-400" />
          <span className="font-semibold text-accent-500">{product.rating}</span>
          <span>·</span>
          <span className={product.stock > 0 ? "text-brand-500" : "text-red-400"}>
            {product.stock > 0 ? `${product.stock} ${t("in_stock")}` : t("out_stock")}
          </span>
        </div>

        <div className="mt-auto pt-3">
          <div className="flex items-end justify-between">
            <div>
              {product.oldPrice > product.price && (
                <div className="text-xs text-soft line-through">
                  {formatPrice(product.oldPrice)}
                </div>
              )}
              <div className="text-lg font-extrabold">
                {formatPrice(product.price)}{" "}
                <span className="text-xs font-medium text-soft">{t("currency")}</span>
              </div>
            </div>
            <button
              onClick={() => addItem(cartItem, 1, t("add_success"))}
              disabled={out}
              className="grid h-10 w-10 place-items-center rounded-2xl border-2 border-brand-500 text-brand-600 transition hover:scale-110 hover:bg-brand-500 hover:text-white active:scale-95 disabled:opacity-40"
              aria-label={t("add_cart")}
            >
              <Plus size={18} />
            </button>
          </div>
          <button
            onClick={() => startCheckout([cartItem])}
            disabled={out}
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-2xl brand-gradient py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition hover:scale-[1.02] active:scale-95 disabled:opacity-40"
          >
            <ShoppingCart size={15} /> {out ? t("out_stock") : t("order")}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

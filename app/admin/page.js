"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  LayoutGrid,
  Package,
  Image as ImageIcon,
  ExternalLink,
  Loader2,
  Search,
  Eye,
  EyeOff,
} from "lucide-react";
import { useApp } from "../providers";
import { formatPrice } from "@/lib/format";
import { loc, BANNER_GRADIENTS, gradientClass } from "@/lib/localize";
import ImageUploader from "../components/ImageUploader";
import LocalizedInput from "../components/LocalizedInput";

const L0 = { uz: "", ru: "", en: "" };
const emptyCat = { name: { ...L0 }, icon: "🛍️" };
const emptyProd = {
  name: { ...L0 },
  description: { ...L0 },
  categoryId: "",
  price: "",
  oldPrice: "",
  brand: "",
  image: "",
  rating: 4.5,
  stock: 1,
  badge: "",
};
const emptyBanner = {
  title: { ...L0 },
  subtitle: { ...L0 },
  tag: { ...L0 },
  image: "",
  gradient: "green",
  href: "#catalog",
  active: true,
};

export default function AdminPage() {
  const { t, lang } = useApp();
  const [tab, setTab] = useState("products");
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [saving, setSaving] = useState(false);
  const [query, setQuery] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const [c, p, b] = await Promise.all([
      fetch("/api/categories").then((r) => r.json()),
      fetch("/api/products").then((r) => r.json()),
      fetch("/api/banners").then((r) => r.json()),
    ]);
    setCategories(c);
    setProducts(p);
    setBanners(b);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const catName = (id) => loc(categories.find((c) => c.id === id)?.name, lang) || "—";

  const baseOf = (type) =>
    type === "cat" ? "categories" : type === "banner" ? "banners" : "products";

  async function saveItem() {
    setSaving(true);
    const { type, data } = modal;
    const base = baseOf(type);
    const isEdit = Boolean(data.id);
    const url = isEdit ? `/api/${base}/${data.id}` : `/api/${base}`;
    await fetch(url, {
      method: isEdit ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setSaving(false);
    setModal(null);
    load();
  }

  async function remove(base, id) {
    if (!confirm(t("confirm_del"))) return;
    await fetch(`/api/${base}/${id}`, { method: "DELETE" });
    load();
  }

  async function toggleBanner(b) {
    await fetch(`/api/banners/${b.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !b.active }),
    });
    load();
  }

  const shownProducts = products.filter(
    (p) =>
      !query ||
      loc(p.name, lang).toLowerCase().includes(query.toLowerCase()) ||
      (p.brand || "").toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-6 pt-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight">
            {t("admin_title")} <span className="gradient-text">·</span>
          </h1>
          <p className="mt-1 text-soft">{t("admin_sub")}</p>
        </div>
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-2 rounded-full border bg-soft px-4 py-2 text-sm font-semibold transition hover:border-brand-400"
        >
          <ExternalLink size={15} /> {t("view_site")}
        </Link>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatTile label={t("admin_prods")} value={products.length} icon={Package} />
        <StatTile label={t("admin_cats")} value={categories.length} icon={LayoutGrid} />
        <StatTile label={t("admin_banners")} value={banners.length} icon={ImageIcon} accent />
        <StatTile
          label="Ombor"
          value={products.reduce((s, p) => s + (p.stock || 0), 0)}
          icon={Package}
          accent
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <TabBtn active={tab === "products"} onClick={() => setTab("products")} icon={Package}>
          {t("admin_prods")}
        </TabBtn>
        <TabBtn active={tab === "categories"} onClick={() => setTab("categories")} icon={LayoutGrid}>
          {t("admin_cats")}
        </TabBtn>
        <TabBtn active={tab === "banners"} onClick={() => setTab("banners")} icon={ImageIcon}>
          {t("admin_banners")}
        </TabBtn>
      </div>

      {loading ? (
        <div className="grid place-items-center py-32">
          <Loader2 className="animate-spin text-brand-500" size={32} />
        </div>
      ) : (
        <div className="mt-6 pb-20">
          <AnimatePresence mode="wait">
            {tab === "products" && (
              <motion.div key="products" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative w-full sm:w-72">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-soft" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={t("search_ph")}
                      className="w-full rounded-full border bg-soft py-2.5 pl-9 pr-4 text-sm outline-none focus:border-brand-400"
                    />
                  </div>
                  <button
                    onClick={() => setModal({ type: "prod", data: { ...emptyProd, name: { ...L0 }, description: { ...L0 }, categoryId: categories[0]?.id || "" } })}
                    className="inline-flex items-center justify-center gap-2 rounded-full brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:scale-105"
                  >
                    <Plus size={16} /> {t("new_prod")}
                  </button>
                </div>

                <div className="overflow-hidden rounded-3xl border bg-soft">
                  {shownProducts.map((p) => (
                    <div key={p.id} className="grid grid-cols-12 items-center gap-3 border-b px-5 py-3 transition last:border-0 hover:bg-brand-500/5">
                      <div className="col-span-12 flex items-center gap-3 md:col-span-5">
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border bg-gradient-to-br from-brand-50 to-accent-50">
                          {p.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={p.image} alt="" className="h-full w-full object-cover" />
                          ) : (
                            <div className="grid h-full place-items-center text-lg">📦</div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate font-semibold">{loc(p.name, lang)}</div>
                          <div className="text-xs text-soft">{p.brand}</div>
                        </div>
                      </div>
                      <div className="col-span-6 text-sm text-soft md:col-span-2">{catName(p.categoryId)}</div>
                      <div className="col-span-6 text-sm font-bold md:col-span-2">
                        {formatPrice(p.price)} <span className="text-xs font-normal text-soft">{t("currency")}</span>
                      </div>
                      <div className="col-span-6 md:col-span-1">
                        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${p.stock > 0 ? "bg-brand-500/10 text-brand-600" : "bg-red-500/10 text-red-500"}`}>
                          {p.stock}
                        </span>
                      </div>
                      <div className="col-span-6 flex justify-end gap-2 md:col-span-2">
                        <IconBtn onClick={() => setModal({ type: "prod", data: structuredClone(p) })}><Pencil size={15} /></IconBtn>
                        <IconBtn danger onClick={() => remove("products", p.id)}><Trash2 size={15} /></IconBtn>
                      </div>
                    </div>
                  ))}
                  {shownProducts.length === 0 && <div className="py-16 text-center text-soft">{t("empty")}</div>}
                </div>
              </motion.div>
            )}

            {tab === "categories" && (
              <motion.div key="categories" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                <div className="mb-4 flex justify-end">
                  <button
                    onClick={() => setModal({ type: "cat", data: { ...emptyCat, name: { ...L0 } } })}
                    className="inline-flex items-center gap-2 rounded-full brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:scale-105"
                  >
                    <Plus size={16} /> {t("new_cat")}
                  </button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {categories.map((c) => (
                    <div key={c.id} className="flex items-center justify-between rounded-3xl border bg-soft p-5 transition hover:card-glow">
                      <div className="flex items-center gap-3">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-100 to-accent-100 text-2xl dark:from-brand-500/15 dark:to-accent-500/15">{c.icon}</span>
                        <div>
                          <div className="font-bold">{loc(c.name, lang)}</div>
                          <div className="text-xs text-soft">{products.filter((p) => p.categoryId === c.id).length} {t("admin_prods").toLowerCase()}</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <IconBtn onClick={() => setModal({ type: "cat", data: structuredClone(c) })}><Pencil size={15} /></IconBtn>
                        <IconBtn danger onClick={() => remove("categories", c.id)}><Trash2 size={15} /></IconBtn>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {tab === "banners" && (
              <motion.div key="banners" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                <div className="mb-4 flex justify-end">
                  <button
                    onClick={() => setModal({ type: "banner", data: { ...emptyBanner, title: { ...L0 }, subtitle: { ...L0 }, tag: { ...L0 } } })}
                    className="inline-flex items-center gap-2 rounded-full brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:scale-105"
                  >
                    <Plus size={16} /> {t("new_banner")}
                  </button>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                  {banners.map((b) => (
                    <div key={b.id} className="overflow-hidden rounded-3xl border bg-soft">
                      <div className={`relative flex items-center gap-4 p-5 text-white ${gradientClass(b.gradient)} ${b.active ? "" : "opacity-60"}`}>
                        <div className="min-w-0 flex-1">
                          <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold">{loc(b.tag, lang)}</span>
                          <div className="mt-1.5 truncate text-lg font-black">{loc(b.title, lang)}</div>
                          <div className="truncate text-xs text-white/85">{loc(b.subtitle, lang)}</div>
                        </div>
                        {b.image && (
                          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 border-white/30">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={b.image} alt="" className="h-full w-full object-cover" />
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-between px-4 py-2.5">
                        <button
                          onClick={() => toggleBanner(b)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${b.active ? "bg-brand-500/10 text-brand-600" : "bg-black/5 text-soft dark:bg-white/10"}`}
                        >
                          {b.active ? <Eye size={13} /> : <EyeOff size={13} />}
                          {b.active ? t("b_active") : t("inactive")}
                        </button>
                        <div className="flex gap-2">
                          <IconBtn onClick={() => setModal({ type: "banner", data: structuredClone(b) })}><Pencil size={15} /></IconBtn>
                          <IconBtn danger onClick={() => remove("banners", b.id)}><Trash2 size={15} /></IconBtn>
                        </div>
                      </div>
                    </div>
                  ))}
                  {banners.length === 0 && <div className="col-span-2 py-16 text-center text-soft">{t("empty")}</div>}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {modal && (
          <Modal
            modal={modal}
            setModal={setModal}
            categories={categories}
            onSave={saveItem}
            saving={saving}
            t={t}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function Modal({ modal, setModal, categories, onSave, saving, t }) {
  const { type, data: d } = modal;
  const set = (k, v) => setModal({ ...modal, data: { ...d, [k]: v } });
  const title = d.id
    ? t("edit")
    : type === "cat"
    ? t("new_cat")
    : type === "banner"
    ? t("new_banner")
    : t("new_prod");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => !saving && setModal(null)}
      className="fixed inset-0 z-[60] grid place-items-center bg-black/50 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.92, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, y: 20, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-3xl border bg-soft p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black">{title}</h3>
          <button onClick={() => setModal(null)} className="grid h-8 w-8 place-items-center rounded-full border transition hover:border-red-400 hover:text-red-500">
            <X size={16} />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {type === "cat" && (
            <>
              <Field label={t("name")}><LocalizedInput value={d.name} onChange={(v) => set("name", v)} placeholder={t("name")} /></Field>
              <Field label={t("icon")}><input className={inp} value={d.icon} onChange={(e) => set("icon", e.target.value)} placeholder="📱" /></Field>
            </>
          )}

          {type === "prod" && (
            <>
              <Field label={t("name")}><LocalizedInput value={d.name} onChange={(v) => set("name", v)} placeholder={t("name")} /></Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label={t("category")}>
                  <select className={inp} value={d.categoryId} onChange={(e) => set("categoryId", e.target.value)}>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.icon} {loc(c.name, "uz")}</option>
                    ))}
                  </select>
                </Field>
                <Field label={t("brand")}><input className={inp} value={d.brand} onChange={(e) => set("brand", e.target.value)} /></Field>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label={t("price")}><input type="number" className={inp} value={d.price} onChange={(e) => set("price", e.target.value)} /></Field>
                <Field label={t("old_price")}><input type="number" className={inp} value={d.oldPrice} onChange={(e) => set("oldPrice", e.target.value)} /></Field>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <Field label={t("rating")}><input type="number" step="0.1" max="5" className={inp} value={d.rating} onChange={(e) => set("rating", e.target.value)} /></Field>
                <Field label={t("stock")}><input type="number" className={inp} value={d.stock} onChange={(e) => set("stock", e.target.value)} /></Field>
                <Field label={t("badge")}><input className={inp} value={d.badge} onChange={(e) => set("badge", e.target.value)} placeholder="Hit" /></Field>
              </div>
              <Field label={t("image_label")}><ImageUploader value={d.image} onChange={(v) => set("image", v)} /></Field>
              <Field label={t("description")}><LocalizedInput value={d.description} onChange={(v) => set("description", v)} textarea placeholder={t("description")} /></Field>
            </>
          )}

          {type === "banner" && (
            <>
              <Field label={t("b_tag")}><LocalizedInput value={d.tag} onChange={(v) => set("tag", v)} placeholder={t("b_tag")} /></Field>
              <Field label={t("b_title")}><LocalizedInput value={d.title} onChange={(v) => set("title", v)} placeholder={t("b_title")} /></Field>
              <Field label={t("b_subtitle")}><LocalizedInput value={d.subtitle} onChange={(v) => set("subtitle", v)} textarea placeholder={t("b_subtitle")} /></Field>
              <Field label={t("b_gradient")}>
                <div className="flex flex-wrap gap-2">
                  {BANNER_GRADIENTS.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => set("gradient", g.id)}
                      className={`h-10 w-14 rounded-xl ${g.className} ring-offset-2 ring-offset-[var(--bg-soft)] transition ${d.gradient === g.id ? "ring-2 ring-brand-500 scale-105" : "opacity-80 hover:opacity-100"}`}
                      title={g.label}
                    />
                  ))}
                </div>
              </Field>
              <Field label={t("image_label")}><ImageUploader value={d.image} onChange={(v) => set("image", v)} /></Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label={t("b_link")}><input className={inp} value={d.href} onChange={(e) => set("href", e.target.value)} placeholder="#catalog" /></Field>
                <Field label={t("b_active")}>
                  <button
                    type="button"
                    onClick={() => set("active", !d.active)}
                    className={`flex h-[42px] w-full items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition ${d.active ? "border-brand-400 bg-brand-500/10 text-brand-600" : "text-soft"}`}
                  >
                    {d.active ? <Eye size={15} /> : <EyeOff size={15} />}
                    {d.active ? t("b_active") : t("inactive")}
                  </button>
                </Field>
              </div>
            </>
          )}
        </div>

        <div className="mt-6 flex gap-3">
          <button onClick={() => setModal(null)} disabled={saving} className="flex-1 rounded-full border py-3 font-semibold transition hover:bg-black/5 dark:hover:bg-white/5">
            {t("cancel")}
          </button>
          <button onClick={onSave} disabled={saving} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full brand-gradient py-3 font-bold text-white shadow-lg transition hover:scale-[1.02] disabled:opacity-60">
            {saving && <Loader2 size={16} className="animate-spin" />}
            {t("save")}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

const inp =
  "w-full rounded-xl border bg-transparent px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-soft">{label}</span>
      {children}
    </label>
  );
}

function TabBtn({ active, onClick, icon: Icon, children }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${active ? "brand-gradient text-white shadow-lg shadow-brand-500/25" : "border bg-soft text-soft hover:border-brand-300"}`}
    >
      <Icon size={16} /> {children}
    </button>
  );
}

function IconBtn({ children, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      className={`grid h-9 w-9 place-items-center rounded-xl border bg-soft transition hover:scale-105 ${danger ? "hover:border-red-400 hover:text-red-500" : "hover:border-brand-400 hover:text-brand-500"}`}
    >
      {children}
    </button>
  );
}

function StatTile({ label, value, icon: Icon, accent }) {
  return (
    <div className="rounded-3xl border bg-soft p-5">
      <span className={`grid h-10 w-10 place-items-center rounded-2xl text-white ${accent ? "bg-gradient-to-br from-accent-400 to-accent-600" : "brand-gradient"}`}>
        <Icon size={18} />
      </span>
      <div className="mt-3 text-2xl font-black">{value}</div>
      <div className="text-xs text-soft">{label}</div>
    </div>
  );
}

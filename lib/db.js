import { promises as fs } from "fs";
import path from "path";
import { toLocalized } from "./localize";

const DB_PATH = path.join(process.cwd(), "data", "db.json");

async function readDB() {
  const raw = await fs.readFile(DB_PATH, "utf-8");
  const db = JSON.parse(raw);
  db.banners = db.banners || [];
  return db;
}

async function writeDB(data) {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

function uid(prefix) {
  return prefix + Math.random().toString(36).slice(2, 9);
}

/* ---------- Categories ---------- */

export async function getCategories() {
  const db = await readDB();
  return db.categories.sort((a, b) => a.createdAt - b.createdAt);
}

export async function addCategory(payload) {
  const db = await readDB();
  const cat = {
    id: uid("c"),
    name: toLocalized(payload.name),
    icon: payload.icon || "🛍️",
    createdAt: Date.now(),
  };
  db.categories.push(cat);
  await writeDB(db);
  return cat;
}

export async function updateCategory(id, payload) {
  const db = await readDB();
  const idx = db.categories.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  const next = { ...db.categories[idx], ...payload, id };
  if (payload.name !== undefined) next.name = toLocalized(payload.name);
  db.categories[idx] = next;
  await writeDB(db);
  return db.categories[idx];
}

export async function deleteCategory(id) {
  const db = await readDB();
  db.categories = db.categories.filter((c) => c.id !== id);
  db.products = db.products.filter((p) => p.categoryId !== id);
  await writeDB(db);
  return true;
}

/* ---------- Products ---------- */

export async function getProducts() {
  const db = await readDB();
  return db.products.sort((a, b) => b.createdAt - a.createdAt);
}

export async function getProduct(id) {
  const db = await readDB();
  return db.products.find((p) => p.id === id) || null;
}

export async function addProduct(payload) {
  const db = await readDB();
  const prod = {
    id: uid("p"),
    name: toLocalized(payload.name),
    description: toLocalized(payload.description),
    categoryId: payload.categoryId || (db.categories[0] && db.categories[0].id) || "",
    price: Number(payload.price) || 0,
    oldPrice: Number(payload.oldPrice) || 0,
    brand: payload.brand || "",
    image: payload.image || "",
    rating: Number(payload.rating) || 4.5,
    stock: Number(payload.stock) || 0,
    badge: payload.badge || "",
    createdAt: Date.now(),
  };
  db.products.push(prod);
  await writeDB(db);
  return prod;
}

export async function updateProduct(id, payload) {
  const db = await readDB();
  const idx = db.products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const merged = { ...db.products[idx], ...payload, id };
  if (payload.name !== undefined) merged.name = toLocalized(payload.name);
  if (payload.description !== undefined) merged.description = toLocalized(payload.description);
  ["price", "oldPrice", "rating", "stock"].forEach((k) => {
    merged[k] = Number(merged[k]) || 0;
  });
  db.products[idx] = merged;
  await writeDB(db);
  return merged;
}

export async function deleteProduct(id) {
  const db = await readDB();
  db.products = db.products.filter((p) => p.id !== id);
  await writeDB(db);
  return true;
}

/* ---------- Banners ---------- */

export async function getBanners() {
  const db = await readDB();
  return db.banners.sort((a, b) => a.createdAt - b.createdAt);
}

export async function getActiveBanners() {
  const db = await readDB();
  return db.banners
    .filter((b) => b.active !== false)
    .sort((a, b) => a.createdAt - b.createdAt);
}

export async function addBanner(payload) {
  const db = await readDB();
  const banner = {
    id: uid("b"),
    title: toLocalized(payload.title),
    subtitle: toLocalized(payload.subtitle),
    tag: toLocalized(payload.tag),
    image: payload.image || "",
    gradient: payload.gradient || "green",
    href: payload.href || "#catalog",
    active: payload.active !== false,
    createdAt: Date.now(),
  };
  db.banners.push(banner);
  await writeDB(db);
  return banner;
}

export async function updateBanner(id, payload) {
  const db = await readDB();
  const idx = db.banners.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  const next = { ...db.banners[idx], ...payload, id };
  ["title", "subtitle", "tag"].forEach((k) => {
    if (payload[k] !== undefined) next[k] = toLocalized(payload[k]);
  });
  db.banners[idx] = next;
  await writeDB(db);
  return next;
}

export async function deleteBanner(id) {
  const db = await readDB();
  db.banners = db.banners.filter((b) => b.id !== id);
  await writeDB(db);
  return true;
}

// Resolve a possibly-localized field { uz, ru, en } (or a plain string)
// to the active language, with graceful fallback.
export function loc(val, lang = "uz") {
  if (val == null) return "";
  if (typeof val === "string") return val;
  return val[lang] || val.uz || val.ru || val.en || "";
}

// Flatten all language variants into one searchable string.
export function locAll(val) {
  if (!val) return "";
  if (typeof val === "string") return val;
  return [val.uz, val.ru, val.en].filter(Boolean).join(" ");
}

// Ensure a value is stored as a { uz, ru, en } object.
export function toLocalized(val) {
  if (val && typeof val === "object") {
    return { uz: val.uz || "", ru: val.ru || "", en: val.en || "" };
  }
  const s = val || "";
  return { uz: s, ru: s, en: s };
}

// Gradient presets that banners can pick from in the admin panel.
export const BANNER_GRADIENTS = [
  { id: "green", label: "Yashil", className: "bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700" },
  { id: "orange", label: "Orange", className: "bg-gradient-to-br from-accent-400 via-accent-500 to-accent-600" },
  { id: "emerald", label: "Emerald", className: "bg-gradient-to-br from-brand-600 via-emerald-600 to-accent-500" },
  { id: "dark", label: "Qora", className: "bg-gradient-to-br from-gray-800 via-gray-900 to-black" },
  { id: "sunset", label: "Sunset", className: "bg-gradient-to-br from-orange-500 via-rose-500 to-brand-600" },
  { id: "ocean", label: "Ocean", className: "bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-700" },
];

export function gradientClass(id) {
  return (BANNER_GRADIENTS.find((g) => g.id === id) || BANNER_GRADIENTS[0]).className;
}

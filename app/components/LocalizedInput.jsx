"use client";

import { useState } from "react";

const TABS = [
  ["uz", "🇺🇿 O'z"],
  ["ru", "🇷🇺 Ру"],
  ["en", "🇬🇧 En"],
];

export default function LocalizedInput({ value, onChange, textarea = false, placeholder = "" }) {
  const [tab, setTab] = useState("uz");
  const v = value && typeof value === "object" ? value : { uz: value || "", ru: "", en: "" };
  const set = (s) => onChange({ ...v, [tab]: s });

  const inputCls =
    "w-full rounded-xl border bg-transparent px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-400/20";

  return (
    <div>
      <div className="mb-1.5 flex gap-1">
        {TABS.map(([code, label]) => (
          <button
            key={code}
            type="button"
            onClick={() => setTab(code)}
            className={`relative rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              tab === code
                ? "brand-gradient text-white"
                : "border text-soft hover:text-brand-500"
            }`}
          >
            {label}
            {v[code]?.trim() ? (
              <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-current opacity-60" />
            ) : null}
          </button>
        ))}
      </div>
      {textarea ? (
        <textarea
          rows={3}
          value={v[tab] || ""}
          onChange={(e) => set(e.target.value)}
          placeholder={`${placeholder} (${tab})`}
          className={inputCls}
        />
      ) : (
        <input
          value={v[tab] || ""}
          onChange={(e) => set(e.target.value)}
          placeholder={`${placeholder} (${tab})`}
          className={inputCls}
        />
      )}
    </div>
  );
}

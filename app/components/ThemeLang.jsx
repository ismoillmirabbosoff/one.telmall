"use client";

import { useApp } from "../providers";
import { LANGS } from "@/lib/i18n";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useApp();
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="relative grid h-9 w-9 place-items-center rounded-full border bg-soft transition hover:scale-110 hover:border-brand-400"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mounted ? theme : "init"}
          initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.25 }}
        >
          {theme === "dark" ? (
            <Sun size={17} className="text-accent-400" />
          ) : (
            <Moon size={17} className="text-brand-600" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export function LangSwitch() {
  const { lang, setLang } = useApp();
  return (
    <div className="flex items-center gap-0.5 rounded-full border bg-soft p-0.5">
      {LANGS.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          className={`relative rounded-full px-2.5 py-1 text-xs font-semibold transition ${
            lang === l.code ? "text-white" : "text-soft hover:text-brand-500"
          }`}
        >
          {lang === l.code && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 -z-0 rounded-full brand-gradient"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">{l.label}</span>
        </button>
      ))}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useApp } from "../providers";
import { ShoppingBag, Phone, Mail, MapPin, Send, Camera } from "lucide-react";

export default function Footer() {
  const { t } = useApp();
  return (
    <footer className="relative mt-24 border-t bg-soft">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl brand-gradient text-white">
              <ShoppingBag size={18} />
            </span>
            <span className="text-lg font-extrabold">
              Tel<span className="gradient-text">Mall</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-soft">{t("footer_about")}</p>
        </div>

        <div>
          <h4 className="mb-4 font-bold">{t("footer_links")}</h4>
          <ul className="space-y-2 text-sm text-soft">
            <li><Link href="/" className="transition hover:text-brand-500">{t("nav_home")}</Link></li>
            <li><Link href="/#categories" className="transition hover:text-brand-500">{t("nav_categories")}</Link></li>
            <li><Link href="/#products" className="transition hover:text-brand-500">{t("nav_catalog")}</Link></li>
            <li><Link href="/admin" className="transition hover:text-brand-500">{t("nav_admin")}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold">{t("footer_contact")}</h4>
          <ul className="space-y-3 text-sm text-soft">
            <li className="flex items-center gap-2"><Phone size={15} className="text-brand-500" /> +998 90 123 45 67</li>
            <li className="flex items-center gap-2"><Mail size={15} className="text-brand-500" /> info@telmall.uz</li>
            <li className="flex items-center gap-2"><MapPin size={15} className="text-brand-500" /> Toshkent, O'zbekiston</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold">Social</h4>
          <div className="flex gap-3">
            <a href="#" className="grid h-10 w-10 place-items-center rounded-xl border bg-soft transition hover:scale-110 hover:border-brand-400 hover:text-brand-500"><Send size={18} /></a>
            <a href="#" className="grid h-10 w-10 place-items-center rounded-xl border bg-soft transition hover:scale-110 hover:border-accent-400 hover:text-accent-500"><Camera size={18} /></a>
            <a href="#" className="grid h-10 w-10 place-items-center rounded-xl border bg-soft transition hover:scale-110 hover:border-brand-400 hover:text-brand-500"><Phone size={18} /></a>
          </div>
        </div>
      </div>
      <div className="border-t py-5 text-center text-xs text-soft">
        © 2026 TelMall. {t("footer_rights")}
      </div>
    </footer>
  );
}

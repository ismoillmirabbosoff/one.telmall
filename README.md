# TelMall — telefon do'koni e-commerce

Zamonaviy, chiroyli va responsive elektron tijorat sayti. Next.js 14 + Tailwind CSS + Framer Motion.

## Imkoniyatlar

- 🛍️ **Storefront** — hero, kategoriyalar, mahsulot katalogi (qidiruv, filtr, saralash), mahsulot sahifasi
- 🛠️ **Admin panel** (`/admin`) — kategoriya va mahsulotlarni qo'shish / tahrirlash / o'chirish (CRUD)
- 🌗 **Light / Dark** mavzu (oq va qora fon), brauzerda saqlanadi
- 🌍 **3 til**: O'zbek / Русский / English
- 📱 **Responsive** — mobil, planshet, desktop
- ✨ Animatsiyalar: scroll-reveal, hover, gradient, floating bloblar
- 🎨 Brend ranglar: oq fon · yashil (#16c172) · orange (#f97316)

## Ishga tushirish

```bash
npm install
npm run dev      # http://localhost:3000
```

Production:

```bash
npm run build && npm start
```

## Tuzilma

| Yo'l | Vazifa |
|------|--------|
| `app/page.js` | Bosh sahifa (storefront) |
| `app/product/[id]` | Mahsulot sahifasi |
| `app/admin` | Boshqaruv paneli |
| `app/api/categories`, `app/api/products` | CRUD API (REST) |
| `data/db.json` | Ma'lumotlar (JSON fayl) |
| `lib/db.js` | Ma'lumotlar bilan ishlash |
| `lib/i18n.js` | Tarjimalar (uz/ru/en) |

> Ma'lumotlar `data/db.json` faylida saqlanadi — keyinchalik PostgreSQL/MongoDB'ga oson ko'chirsa bo'ladi.

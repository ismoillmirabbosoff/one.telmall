import { NextResponse } from "next/server";
import { getProducts } from "@/lib/db";
import { loc } from "@/lib/localize";

export const dynamic = "force-dynamic";

function esc(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function fmt(n) {
  return new Intl.NumberFormat("ru-RU").format(Math.round(Number(n) || 0));
}

export async function POST(req) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }

  const { name, phone, address, comment, items } = body;

  if (!name || !phone || !Array.isArray(items) || items.length === 0) {
    return NextResponse.json(
      { error: "Ism, telefon va mahsulot majburiy" },
      { status: 422 }
    );
  }

  // Re-price server-side from the real DB so totals can't be tampered with.
  const products = await getProducts();
  const lines = [];
  let total = 0;
  items.forEach((it, i) => {
    const p = products.find((x) => x.id === it.id);
    if (!p) return;
    const qty = Math.max(1, Number(it.qty) || 1);
    const sum = p.price * qty;
    total += sum;
    const pname = it.name || loc(p.name, "uz");
    lines.push(
      `${i + 1}. <b>${esc(pname)}</b>\n   ${qty} × ${fmt(p.price)} = <b>${fmt(sum)}</b> so'm`
    );
  });

  if (lines.length === 0) {
    return NextResponse.json({ error: "Mahsulot topilmadi" }, { status: 422 });
  }

  const text =
    `🛒 <b>YANGI BUYURTMA</b>\n` +
    `━━━━━━━━━━━━━━━\n\n` +
    `👤 <b>Mijoz:</b> ${esc(name)}\n` +
    `📞 <b>Telefon:</b> ${esc(phone)}\n` +
    (address ? `📍 <b>Manzil:</b> ${esc(address)}\n` : "") +
    (comment ? `💬 <b>Izoh:</b> ${esc(comment)}\n` : "") +
    `\n📦 <b>Buyurtma:</b>\n${lines.join("\n")}\n\n` +
    `━━━━━━━━━━━━━━━\n` +
    `💰 <b>Jami:</b> ${fmt(total)} so'm\n` +
    `🌐 <b>Manba:</b> TelMall website`;

  if (!token || !chatId) {
    console.error("Telegram credentials missing");
    return NextResponse.json(
      { error: "Server sozlanmagan" },
      { status: 500 }
    );
  }

  try {
    const tgRes = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      }
    );
    const data = await tgRes.json();
    if (!data.ok) {
      console.error("Telegram error", data);
      return NextResponse.json(
        { error: "Telegramga yuborilmadi", detail: data.description },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true, total });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Tarmoq xatosi" }, { status: 500 });
  }
}

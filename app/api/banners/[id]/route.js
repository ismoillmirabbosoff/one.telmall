import { NextResponse } from "next/server";
import { updateBanner, deleteBanner } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function PUT(req, { params }) {
  const body = await req.json();
  const banner = await updateBanner(params.id, body);
  if (!banner) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json(banner);
}

export async function DELETE(_req, { params }) {
  await deleteBanner(params.id);
  return NextResponse.json({ ok: true });
}

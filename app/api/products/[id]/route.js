import { NextResponse } from "next/server";
import { updateProduct, deleteProduct } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function PUT(req, { params }) {
  const body = await req.json();
  const prod = await updateProduct(params.id, body);
  if (!prod) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json(prod);
}

export async function DELETE(_req, { params }) {
  await deleteProduct(params.id);
  return NextResponse.json({ ok: true });
}

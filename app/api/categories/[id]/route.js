import { NextResponse } from "next/server";
import { updateCategory, deleteCategory } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function PUT(req, { params }) {
  const body = await req.json();
  const cat = await updateCategory(params.id, body);
  if (!cat) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json(cat);
}

export async function DELETE(_req, { params }) {
  await deleteCategory(params.id);
  return NextResponse.json({ ok: true });
}

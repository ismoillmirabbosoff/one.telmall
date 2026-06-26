import { NextResponse } from "next/server";
import { getCategories, addCategory } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const categories = await getCategories();
  return NextResponse.json(categories);
}

export async function POST(req) {
  const body = await req.json();
  const cat = await addCategory(body);
  return NextResponse.json(cat, { status: 201 });
}

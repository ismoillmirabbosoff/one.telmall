import { NextResponse } from "next/server";
import { getProducts, addProduct } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const products = await getProducts();
  return NextResponse.json(products);
}

export async function POST(req) {
  const body = await req.json();
  const prod = await addProduct(body);
  return NextResponse.json(prod, { status: 201 });
}

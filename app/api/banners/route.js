import { NextResponse } from "next/server";
import { getBanners, addBanner } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const banners = await getBanners();
  return NextResponse.json(banners);
}

export async function POST(req) {
  const body = await req.json();
  const banner = await addBanner(body);
  return NextResponse.json(banner, { status: 201 });
}

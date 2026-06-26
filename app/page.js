import { getCategories, getProducts, getActiveBanners } from "@/lib/db";
import HomeClient from "./components/HomeClient";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [categories, products, banners] = await Promise.all([
    getCategories(),
    getProducts(),
    getActiveBanners(),
  ]);
  return <HomeClient categories={categories} products={products} banners={banners} />;
}

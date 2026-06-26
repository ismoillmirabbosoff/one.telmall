import { getProduct, getProducts, getCategories } from "@/lib/db";
import { notFound } from "next/navigation";
import ProductView from "./ProductView";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }) {
  const product = await getProduct(params.id);
  if (!product) notFound();
  const [all, categories] = await Promise.all([getProducts(), getCategories()]);
  const related = all
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);
  const category = categories.find((c) => c.id === product.categoryId) || null;
  return <ProductView product={product} related={related} category={category} />;
}

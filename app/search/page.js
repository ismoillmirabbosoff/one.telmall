import { getProducts, getCategories } from "@/lib/db";
import SearchResults from "./SearchResults";

export const dynamic = "force-dynamic";

export default async function SearchPage({ searchParams }) {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);
  return (
    <SearchResults
      products={products}
      categories={categories}
      initialQuery={searchParams?.q || ""}
      initialCat={searchParams?.cat || "all"}
    />
  );
}

import { createClient } from "@/lib/supabase/server";
import { ProductGrid } from "@/components/shop/product-grid";
import { CategoryFilter } from "@/components/shop/category-filter";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const { category, search } = await searchParams;
  const supabase = await createClient();

  // Build the query
  let query = supabase
    .from("products")
    .select("*")
    .eq("in_stock", true)
    .order("category")
    .order("name");

  // Apply category filter
  if (category && category !== "all") {
    query = query.eq("category", category);
  }

  // Apply search filter
  if (search) {
    query = query.ilike("name", `%${search}%`);
  }

  const { data: products } = await query;

  // Get unique categories for filter
  const { data: allProducts } = await supabase
    .from("products")
    .select("category")
    .eq("in_stock", true);

  const categories = [
    "all",
    ...new Set(allProducts?.map((p) => p.category) || []),
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Shop Products</h1>
        <p className="text-muted-foreground mt-1">
          Browse our selection of wholesale food supplies
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <CategoryFilter
            categories={categories}
            currentCategory={category || "all"}
          />
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          <ProductGrid products={products || []} />
        </div>
      </div>
    </div>
  );
}

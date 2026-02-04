import { createClient } from "@/lib/supabase/server";
import { ProductsTable } from "@/components/admin/products-table";
import { AddProductDialog } from "@/components/admin/add-product-dialog";

export default async function ProductsPage() {
  const supabase = await createClient();

  const { data: products } = await supabase
    .from("products")
    .select("*")
    .order("category", { ascending: true })
    .order("name", { ascending: true });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Products</h1>
          <p className="text-muted-foreground">
            Manage your product inventory
          </p>
        </div>
        <AddProductDialog />
      </div>

      <ProductsTable products={products || []} />
    </div>
  );
}

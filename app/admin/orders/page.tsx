import { createClient } from "@/lib/supabase/server";
import { OrdersTable } from "@/components/admin/orders-table";

export default async function OrdersPage() {
  const supabase = await createClient();

  const { data: orders } = await supabase
    .from("orders")
    .select(
      `
      *,
      profiles:user_id (business_name, phone, delivery_location, google_plus_code),
      order_items (
        id,
        quantity,
        unit_price,
        total_price,
        products:product_id (name, unit)
      )
    `
    )
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Orders</h1>
        <p className="text-muted-foreground">
          Manage and track customer orders
        </p>
      </div>

      <OrdersTable orders={orders || []} />
    </div>
  );
}

import { createClient } from "@/lib/supabase/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Package, ClipboardList, Users, DollarSign } from "lucide-react";

export default async function AdminDashboard() {
  const supabase = await createClient();

  // Fetch dashboard stats
  const [
    { count: productsCount },
    { count: ordersCount },
    { count: customersCount },
    { data: recentOrders },
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("role", "customer"),
    supabase
      .from("orders")
      .select(
        `
        *,
        profiles:user_id (business_name, phone),
        order_items (quantity, total_price, products:product_id (name))
      `
      )
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  // Calculate total revenue
  const { data: allOrders } = await supabase
    .from("orders")
    .select("total_amount")
    .eq("status", "delivered");
  const totalRevenue =
    allOrders?.reduce((sum, order) => sum + Number(order.total_amount), 0) || 0;

  const stats = [
    {
      label: "Total Products",
      value: productsCount || 0,
      icon: Package,
      color: "text-primary",
    },
    {
      label: "Total Orders",
      value: ordersCount || 0,
      icon: ClipboardList,
      color: "text-secondary",
    },
    {
      label: "Customers",
      value: customersCount || 0,
      icon: Users,
      color: "text-primary",
    },
    {
      label: "Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: "text-secondary",
    },
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: "bg-yellow-100 text-yellow-800",
      confirmed: "bg-blue-100 text-blue-800",
      processing: "bg-purple-100 text-purple-800",
      out_for_delivery: "bg-orange-100 text-orange-800",
      delivered: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your admin dashboard
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle className="text-foreground">Recent Orders</CardTitle>
          <CardDescription>Latest orders from your customers</CardDescription>
        </CardHeader>
        <CardContent>
          {recentOrders && recentOrders.length > 0 ? (
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="space-y-1">
                    <p className="font-medium text-foreground">
                      {(order.profiles as { business_name: string | null })
                        ?.business_name || "Unknown Customer"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {(order.order_items as { quantity: number }[])?.length ||
                        0}{" "}
                      items
                    </p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="font-medium text-foreground">
                      ${Number(order.total_amount).toFixed(2)}
                    </p>
                    <span
                      className={`inline-block px-2 py-1 text-xs rounded-full ${getStatusColor(order.status)}`}
                    >
                      {order.status.replace("_", " ")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">
              No orders yet
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

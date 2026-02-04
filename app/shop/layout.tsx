import React from "react"
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ShopHeader } from "@/components/shop/shop-header";
import { CartProvider } from "@/components/shop/cart-context";

export default async function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-background">
        <ShopHeader user={user} profile={profile} />
        <main className="flex-1">{children}</main>
      </div>
    </CartProvider>
  );
}

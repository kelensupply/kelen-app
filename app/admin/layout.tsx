import React from "react"
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export default async function AdminLayout({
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
    .select("role, business_name")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") {
    redirect("/shop");
  }

  return (
    <div className="min-h-screen flex bg-background">
      <AdminSidebar user={user} profile={profile} />
      <main className="flex-1 p-6 overflow-auto">{children}</main>
    </div>
  );
}

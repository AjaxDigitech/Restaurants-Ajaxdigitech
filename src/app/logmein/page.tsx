import type { Metadata } from "next";
import { AdminDashboard } from "@/components/AdminDashboard";
import { getAdminSession } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Login — Ajax Digitech",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function LogMeInPage() {
  const isAuthenticated = await getAdminSession();
  return <AdminDashboard initialAuthenticated={isAuthenticated} />;
}

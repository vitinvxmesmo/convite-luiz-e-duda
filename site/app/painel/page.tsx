import AdminPanel from "@/components/admin/AdminPanel";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/firebase/auth";

export const metadata = {
  title: "Painel de presentes",
  robots: { index: false, follow: false },
};

export const runtime = "nodejs";

export default async function Page() {
  try { await requireAdmin(); } catch { redirect("/painel/login"); }
  return <AdminPanel />;
}

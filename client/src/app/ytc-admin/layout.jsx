import { Suspense } from "react";
import AdminShell from "./components/AdminShell";
import { Loader2 } from "lucide-react";

export const instant = false;

export const metadata = {
  title: "YTC Admin Hub - Management Portal",
  description: "Administrative portal for YouGo Travel Company",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center text-slate-800">
          <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        </div>
      }
    >
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}

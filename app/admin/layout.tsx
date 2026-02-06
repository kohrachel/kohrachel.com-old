"use client";

import { createClient } from "@/utils/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="flex items-center justify-between px-6 py-3 border-b border-accent-light/20">
        <div className="flex items-center gap-6">
          <Link href="/admin" className="font-semibold text-lg font-serif">
            Admin
          </Link>
          <Link
            href="/admin/new"
            className="text-sm text-accent-light/70 hover:text-accent-light"
          >
            New post
          </Link>
          <Link
            href="/"
            className="text-sm text-accent-light/70 hover:text-accent-light"
          >
            View site
          </Link>
        </div>
        <button
          onClick={handleLogout}
          className="text-sm text-accent-light/70 hover:text-accent-light"
        >
          Log out
        </button>
      </nav>
      <div className="flex-grow p-6">{children}</div>
    </div>
  );
}

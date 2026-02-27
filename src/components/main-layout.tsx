"use client";

import { usePathname } from "next/navigation";
import { AppSidebar } from "@/components/app-sidebar";
import { AuthGuard } from "@/components/auth-guard";

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Login page: no sidebar, no auth guard
  if (pathname === "/login") {
    return <>{children}</>;
  }

  // All other pages: sidebar + auth guard
  return (
    <AuthGuard>
      <div className="flex min-h-screen">
        <AppSidebar />
        <main className="flex-1 pt-14 md:pt-0 md:ml-64 p-4 md:p-8">
          {children}
        </main>
      </div>
    </AuthGuard>
  );
}

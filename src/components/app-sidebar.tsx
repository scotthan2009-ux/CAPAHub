"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  BookOpen,
  FlaskConical,
  Bot,
  Package,
  GraduationCap,
  Zap,
  Menu,
  X,
  BarChart3,
  Users,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { label: "首页", href: "/", icon: LayoutDashboard },
  { label: "理论学院", href: "/academy", icon: BookOpen },
  { label: "案例对比", href: "/lab", icon: FlaskConical },
  { label: "AI 实战", href: "/sandbox/new", icon: Bot },
  { label: "资源库", href: "/resources", icon: Package },
];

const adminNavItems = [
  { label: "数据总览", href: "/admin", icon: BarChart3 },
  { label: "用户管理", href: "/admin/users", icon: Users },
];

function SidebarContent({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  const { user, isAdmin, switchRole, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <>
      {/* Logo / Brand */}
      <div className="flex items-center gap-2 border-b px-6 py-5">
        <GraduationCap className="h-6 w-6 text-primary" />
        <span className="text-lg font-bold tracking-tight">CAPA Hub</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}

        {/* Admin Section */}
        {isAdmin && (
          <>
            <div className="my-2 border-t" />
            <p className="px-3 py-1 text-xs font-medium text-muted-foreground">
              管理后台
            </p>
            {adminNavItems.map(({ label, href, icon: Icon }) => {
              const isActive =
                href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(href);

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </>
        )}
      </nav>

      {/* Emergency Channel */}
      <div className="border-t px-3 py-4">
        <Link
          href="/sandbox/new"
          onClick={onNavigate}
          className="flex items-center justify-center gap-2 rounded-md bg-destructive px-3 py-2 text-sm font-medium text-destructive-foreground transition-colors hover:bg-destructive/90"
        >
          <Zap className="h-4 w-4" />
          紧急通道
        </Link>
      </div>

      {/* User Info */}
      {user && (
        <div className="border-t px-3 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
              {user.avatar ?? user.name.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{user.name}</p>
              <Badge
                variant={user.role === "admin" ? "default" : "secondary"}
                className="mt-0.5 text-[10px] px-1.5 py-0"
              >
                {user.role === "admin" ? "管理员" : "普通用户"}
              </Badge>
            </div>
          </div>
          <button
            type="button"
            onClick={switchRole}
            className="mt-3 w-full rounded-md border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            切换角色
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-2 w-full flex items-center justify-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <LogOut className="h-3.5 w-3.5" />
            退出登录
          </button>
        </div>
      )}
    </>
  );
}

export function AppSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Auto-close mobile sidebar on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Mobile top bar */}
      <div className="fixed left-0 right-0 top-0 z-40 flex h-14 items-center gap-3 border-b bg-card px-4 md:hidden">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
          aria-label="打开菜单"
        >
          <Menu className="h-5 w-5" />
        </button>
        <GraduationCap className="h-5 w-5 text-primary" />
        <span className="text-base font-bold tracking-tight">CAPA Hub</span>
      </div>

      {/* Desktop sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col border-r bg-card md:flex">
        <SidebarContent pathname={pathname} />
      </aside>

      {/* Mobile sidebar overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsOpen(false)}
          />
          {/* Slide-in panel */}
          <aside className="absolute left-0 top-0 flex h-full w-64 flex-col bg-card shadow-lg animate-in slide-in-from-left duration-200">
            {/* Close button */}
            <div className="absolute right-2 top-3">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                aria-label="关闭菜单"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <SidebarContent
              pathname={pathname}
              onNavigate={() => setIsOpen(false)}
            />
          </aside>
        </div>
      )}
    </>
  );
}

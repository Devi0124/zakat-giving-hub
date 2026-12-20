import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { ArrowLeft, LayoutDashboard, ReceiptText, Users } from "lucide-react";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ name: "robots", content: "noindex" }] }),
  component: AdminLayout,
});

const MENU = [
  { to: "/admin", label: "Ringkasan", ikon: LayoutDashboard, exact: true },
  { to: "/admin/transaksi", label: "Transaksi", ikon: ReceiptText, exact: false },
  { to: "/admin/muzakki", label: "Muzakki", ikon: Users, exact: false },
] as const;

function AdminLayout() {
  return (
    <div className="min-h-screen bg-background md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="bg-sidebar text-sidebar-foreground md:sticky md:top-0 md:h-screen">
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 md:flex-col md:items-stretch md:gap-6 md:p-5">
          <div>
            <Logo />
            <p className="mt-1 text-xs tracking-widest text-sidebar-foreground/60 uppercase">Panel Admin</p>
          </div>
          <nav className="flex flex-wrap gap-1 md:flex-col" aria-label="Menu admin">
            {MENU.map((m) => (
              <Link
                key={m.to}
                to={m.to}
                activeOptions={{ exact: m.exact }}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground/80 hover:bg-sidebar-accent"
                activeProps={{
                  className:
                    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold bg-sidebar-primary text-sidebar-primary-foreground",
                }}
              >
                <m.ikon className="size-4" />
                {m.label}
              </Link>
            ))}
            <Link
              to="/"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground/80 hover:bg-sidebar-accent md:mt-4"
            >
              <ArrowLeft className="size-4" />
              Ke situs pembayar
            </Link>
          </nav>
        </div>
      </aside>
      <main className="min-w-0 p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}

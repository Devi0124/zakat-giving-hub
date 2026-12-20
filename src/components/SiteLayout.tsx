import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Logo } from "./Logo";

const navKelas =
  "rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";
const navAktif = { className: "rounded-full px-3 py-2 text-sm font-semibold bg-accent text-accent-foreground" };

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
          <Link to="/" aria-label="ZakatKu, ke beranda">
            <Logo />
          </Link>
          <nav className="flex items-center gap-1" aria-label="Menu utama">
            <Link to="/" className={navKelas} activeProps={navAktif} activeOptions={{ exact: true }}>
              Beranda
            </Link>
            <Link to="/bayar" className={navKelas} activeProps={navAktif}>
              Bayar Zakat
            </Link>
            <Link to="/riwayat" className={navKelas} activeProps={navAktif}>
              Riwayat
            </Link>
            <Link
              to="/admin"
              className="ml-1 rounded-full border px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              Halaman Admin
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t bg-secondary">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-muted-foreground">
          <Logo className="text-base text-foreground" />
          <p>Menyalurkan amanah zakat Anda kepada yang berhak.</p>
        </div>
      </footer>
    </div>
  );
}

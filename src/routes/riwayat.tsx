import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { PENGGUNA_AKTIF_ID } from "@/lib/mock-data";
import { useZakat } from "@/lib/zakat-store";
import { formatRupiah, formatTanggal, namaJenis } from "@/lib/zakat";

export const Route = createFileRoute("/riwayat")({
  head: () => ({
    meta: [
      { title: "Riwayat Zakat Saya — ZakatKu" },
      { name: "description", content: "Lihat daftar pembayaran zakat Anda beserta status verifikasinya." },
      { property: "og:title", content: "Riwayat Zakat Saya — ZakatKu" },
      { property: "og:description", content: "Daftar pembayaran zakat dan status verifikasinya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Riwayat,
});

function Riwayat() {
  const { transaksi, muzakki } = useZakat();
  const saya = muzakki.find((m) => m.id === PENGGUNA_AKTIF_ID);
  const milikSaya = transaksi.filter((t) => t.muzakkiId === PENGGUNA_AKTIF_ID).reverse();
  const total = milikSaya.filter((t) => t.status === "terverifikasi").reduce((a, t) => a + t.nominal, 0);

  return (
    <SiteLayout>
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl font-semibold">Riwayat Zakat Saya</h1>
            <p className="mt-2 text-muted-foreground">Akun: {saya?.nama}</p>
          </div>
          <Button asChild>
            <Link to="/bayar">Bayar zakat</Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-primary-deep p-6 text-primary-foreground">
            <p className="text-sm text-primary-foreground/70">Total zakat terverifikasi</p>
            <p className="mt-1 font-display text-3xl font-semibold text-gold">{formatRupiah(total)}</p>
          </div>
          <div className="rounded-2xl border bg-card p-6">
            <p className="text-sm text-muted-foreground">Jumlah pembayaran</p>
            <p className="mt-1 font-display text-3xl font-semibold">{milikSaya.length} kali</p>
          </div>
        </div>

        <ul className="mt-8 grid gap-3">
          {milikSaya.map((t) => (
            <li key={t.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border bg-card p-5">
              <div className="min-w-0">
                <p className="truncate font-bold">{namaJenis(t.jenis)}</p>
                <p className="text-sm text-muted-foreground">
                  {t.id} · {formatTanggal(t.tanggal)} · {t.metode}
                </p>
              </div>
              <div className="grid justify-items-end gap-1">
                <p className="font-bold">{formatRupiah(t.nominal)}</p>
                <StatusBadge status={t.status} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </SiteLayout>
  );
}

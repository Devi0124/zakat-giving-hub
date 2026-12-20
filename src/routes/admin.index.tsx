import { createFileRoute, Link } from "@tanstack/react-router";
import { StatusBadge } from "@/components/StatusBadge";
import { useZakat } from "@/lib/zakat-store";
import { JENIS_ZAKAT, formatRupiah, formatTanggal, namaBulan, namaJenis } from "@/lib/zakat";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Ringkasan Admin — ZakatKu" },
      { name: "description", content: "Ringkasan penerimaan zakat, pembayaran yang menunggu verifikasi, dan transaksi terbaru." },
      { property: "og:title", content: "Ringkasan Admin — ZakatKu" },
      { property: "og:description", content: "Ringkasan penerimaan zakat ZakatKu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RingkasanAdmin,
});

function RingkasanAdmin() {
  const { transaksi, muzakki } = useZakat();
  const sah = transaksi.filter((t) => t.status === "terverifikasi");
  const total = sah.reduce((a, t) => a + t.nominal, 0);
  const menunggu = transaksi.filter((t) => t.status === "menunggu");

  const perJenis = JENIS_ZAKAT.map((j) => ({
    nama: j.nama,
    jumlah: sah.filter((t) => t.jenis === j.id).reduce((a, t) => a + t.nominal, 0),
  }));
  const perBulan = [6, 7, 8, 9, 10, 11].map((b) => ({
    bulan: namaBulan(b),
    jumlah: sah.filter((t) => Number(t.tanggal.slice(5, 7)) - 1 === b).reduce((a, t) => a + t.nominal, 0),
  }));
  const maksBulan = Math.max(1, ...perBulan.map((b) => b.jumlah));

  const kartu = [
    { label: "Zakat terkumpul", nilai: formatRupiah(total) },
    { label: "Menunggu verifikasi", nilai: `${menunggu.length} pembayaran` },
    { label: "Muzakki terdaftar", nilai: `${muzakki.length} orang` },
    { label: "Total transaksi", nilai: `${transaksi.length} transaksi` },
  ];

  return (
    <div className="grid gap-6">
      <h1 className="font-display text-3xl font-semibold">Ringkasan</h1>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kartu.map((k) => (
          <div key={k.label} className="rounded-2xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">{k.label}</p>
            <p className="mt-1 font-display text-2xl font-semibold">{k.nilai}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-2xl border bg-card p-6">
          <h2 className="font-bold">Penerimaan 6 bulan terakhir</h2>
          <div className="mt-6 flex h-48 items-end gap-3">
            {perBulan.map((b) => (
              <div key={b.bulan} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-xs text-muted-foreground">{(b.jumlah / 1_000_000).toFixed(1)} jt</span>
                <div
                  className="w-full rounded-t-lg bg-primary"
                  style={{ height: `${Math.max(4, (b.jumlah / maksBulan) * 75)}%` }}
                />
                <span className="text-sm font-semibold">{b.bulan}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border bg-card p-6">
          <h2 className="font-bold">Menurut jenis zakat</h2>
          <ul className="mt-6 grid gap-5">
            {perJenis.map((j) => (
              <li key={j.nama}>
                <div className="flex justify-between gap-3 text-sm">
                  <span className="font-semibold">{j.nama}</span>
                  <span className="text-muted-foreground">{formatRupiah(j.jumlah)}</span>
                </div>
                <div className="mt-2 h-2.5 rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-gold" style={{ width: `${total ? (j.jumlah / total) * 100 : 0}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-2xl border bg-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-bold">Transaksi terbaru</h2>
          <Link to="/admin/transaksi" className="text-sm font-semibold text-primary hover:underline">
            Lihat semua
          </Link>
        </div>
        <ul className="mt-4 divide-y">
          {transaksi
            .slice(-5)
            .reverse()
            .map((t) => (
              <li key={t.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{t.nama}</p>
                  <p className="text-sm text-muted-foreground">
                    {namaJenis(t.jenis)} · {formatTanggal(t.tanggal)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold">{formatRupiah(t.nominal)}</span>
                  <StatusBadge status={t.status} />
                </div>
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
}

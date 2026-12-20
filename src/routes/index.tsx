import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calculator, HandCoins, ShieldCheck } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { useZakat } from "@/lib/zakat-store";
import { JENIS_ZAKAT, formatRupiah } from "@/lib/zakat";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ZakatKu — Bayar Zakat Online dengan Mudah" },
      { name: "description", content: "Hitung dan tunaikan zakat fitrah, zakat mal, dan zakat penghasilan secara online lewat ZakatKu." },
      { property: "og:title", content: "ZakatKu — Bayar Zakat Online dengan Mudah" },
      { property: "og:description", content: "Hitung dan tunaikan zakat fitrah, zakat mal, dan zakat penghasilan secara online." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Beranda,
});

const LANGKAH = [
  { ikon: Calculator, judul: "Hitung zakat", isi: "Masukkan jumlah jiwa, harta, atau penghasilan. Kewajiban zakat langsung terhitung." },
  { ikon: HandCoins, judul: "Pilih cara bayar", isi: "Transfer bank, QRIS, atau dompet digital sesuai yang Anda punya." },
  { ikon: ShieldCheck, judul: "Diverifikasi amil", isi: "Pembayaran dicek oleh amil dan statusnya terlihat di riwayat Anda." },
];

function Beranda() {
  const { transaksi, muzakki } = useZakat();
  const terverifikasi = transaksi.filter((t) => t.status === "terverifikasi");
  const total = terverifikasi.reduce((a, t) => a + t.nominal, 0);

  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-primary-deep text-primary-foreground">
        <div className="pola-titik absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.2fr_1fr] md:items-center md:py-24">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-gold px-3 py-1 text-xs font-bold tracking-wide text-gold-foreground uppercase">
              Lembaga Amil Zakat
            </p>
            <h1 className="font-display text-4xl leading-tight font-semibold text-balance md:text-6xl">
              Tunaikan zakat, tenangkan hati.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-primary-foreground/80">
              Hitung kewajiban zakat Anda dalam hitungan detik dan bayar dari mana saja. Setiap rupiah
              dicatat dan diverifikasi.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/bayar"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-gold-foreground transition-transform hover:-translate-y-0.5"
              >
                Bayar zakat sekarang <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/riwayat"
                className="inline-flex items-center rounded-full border border-primary-foreground/30 px-6 py-3 font-semibold transition-colors hover:bg-primary-foreground/10"
              >
                Lihat riwayat saya
              </Link>
            </div>
          </div>
          <dl className="grid gap-4 rounded-3xl border border-primary-foreground/15 bg-primary-foreground/5 p-6 backdrop-blur-sm">
            <div>
              <dt className="text-sm text-primary-foreground/70">Zakat terkumpul</dt>
              <dd className="font-display text-4xl font-semibold text-gold">{formatRupiah(total)}</dd>
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-primary-foreground/15 pt-4">
              <div>
                <dt className="text-sm text-primary-foreground/70">Muzakki</dt>
                <dd className="text-2xl font-bold">{muzakki.length} orang</dd>
              </div>
              <div>
                <dt className="text-sm text-primary-foreground/70">Pembayaran</dt>
                <dd className="text-2xl font-bold">{terverifikasi.length} kali</dd>
              </div>
            </div>
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl font-semibold">Pilih zakat yang ingin ditunaikan</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {JENIS_ZAKAT.map((j) => (
            <Link
              key={j.id}
              to="/bayar"
              search={{ jenis: j.id }}
              className="group flex flex-col rounded-2xl border bg-card p-6 shadow-soft transition-transform hover:-translate-y-1"
            >
              <h3 className="font-display text-2xl font-semibold">{j.nama}</h3>
              <p className="mt-2 flex-1 text-muted-foreground">{j.ringkas}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">
                Hitung &amp; bayar
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="font-display text-3xl font-semibold">Cara kerjanya</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {LANGKAH.map((l, i) => (
              <li key={l.judul} className="rounded-2xl bg-card p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-accent text-accent-foreground">
                    <l.ikon className="size-5" />
                  </span>
                  <span className="text-sm font-bold text-muted-foreground">Langkah {i + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold">{l.judul}</h3>
                <p className="mt-1 text-muted-foreground">{l.isi}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </SiteLayout>
  );
}

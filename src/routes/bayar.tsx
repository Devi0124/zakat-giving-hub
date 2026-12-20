import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { MetodeBayar, Transaksi } from "@/lib/mock-data";
import { useZakat } from "@/lib/zakat-store";
import {
  FITRAH_PER_JIWA,
  JENIS_ZAKAT,
  NISAB_BULANAN,
  NISAB_TAHUNAN,
  formatRupiah,
  hitungFitrah,
  hitungMal,
  hitungPenghasilan,
  namaJenis,
  type JenisZakat,
} from "@/lib/zakat";

export const Route = createFileRoute("/bayar")({
  validateSearch: z.object({ jenis: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Bayar Zakat — ZakatKu" },
      { name: "description", content: "Hitung zakat fitrah, zakat mal, atau zakat penghasilan lalu bayar secara online." },
      { property: "og:title", content: "Bayar Zakat — ZakatKu" },
      { property: "og:description", content: "Kalkulator dan pembayaran zakat fitrah, mal, dan penghasilan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: BayarZakat,
});

const METODE: MetodeBayar[] = ["Transfer Bank", "QRIS", "E-Wallet"];

const pembayarSchema = z.object({
  nama: z.string().trim().min(1, "Nama wajib diisi").max(100, "Nama maksimal 100 huruf"),
  hp: z.string().trim().regex(/^0\d{8,13}$/, "Nomor HP tidak valid, contoh 081234567890"),
});

const angka = (s: string) => Number(s.replace(/\D/g, "")) || 0;

function BayarZakat() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { tambahTransaksi } = useZakat();
  const jenis: JenisZakat = JENIS_ZAKAT.find((j) => j.id === search.jenis)?.id ?? "fitrah";

  const [jiwa, setJiwa] = useState("1");
  const [harta, setHarta] = useState("");
  const [hutang, setHutang] = useState("");
  const [gaji, setGaji] = useState("");
  const [lain, setLain] = useState("");
  const [nama, setNama] = useState("Ahmad Fauzi");
  const [hp, setHp] = useState("081234567801");
  const [metode, setMetode] = useState<MetodeBayar>("QRIS");
  const [galat, setGalat] = useState<string | null>(null);
  const [berhasil, setBerhasil] = useState<Transaksi | null>(null);

  let nominal = 0;
  let catatan = `${formatRupiah(FITRAH_PER_JIWA)} per jiwa`;
  if (jenis === "fitrah") {
    nominal = hitungFitrah(angka(jiwa));
  } else {
    const hasil = jenis === "mal" ? hitungMal(angka(harta), angka(hutang)) : hitungPenghasilan(angka(gaji), angka(lain));
    const nisab = jenis === "mal" ? NISAB_TAHUNAN : NISAB_BULANAN;
    nominal = hasil.zakat;
    catatan = hasil.wajib
      ? `2,5% dari ${formatRupiah(hasil.dasar)}`
      : `Belum mencapai nisab ${formatRupiah(nisab)}, jadi belum wajib zakat.`;
  }

  function kirim(e: FormEvent) {
    e.preventDefault();
    const cek = pembayarSchema.safeParse({ nama, hp });
    if (!cek.success) {
      setGalat(cek.error.issues[0]?.message ?? "Data belum lengkap");
      return;
    }
    if (nominal <= 0) {
      setGalat("Nominal zakat masih nol.");
      return;
    }
    setGalat(null);
    setBerhasil(tambahTransaksi({ nama: cek.data.nama, jenis, nominal, metode }));
  }

  if (berhasil) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-xl px-4 py-16">
          <div className="rounded-3xl border bg-card p-8 text-center shadow-soft">
            <CheckCircle2 className="mx-auto size-14 text-primary" />
            <h1 className="mt-4 font-display text-3xl font-semibold">Pembayaran diterima</h1>
            <p className="mt-2 text-muted-foreground">
              Jazakumullahu khairan. Pembayaran Anda sedang menunggu verifikasi amil.
            </p>
            <dl className="mt-6 grid gap-3 rounded-2xl bg-secondary p-5 text-left text-sm">
              {[
                ["Kode transaksi", berhasil.id],
                ["Atas nama", berhasil.nama],
                ["Jenis", namaJenis(berhasil.jenis)],
                ["Metode", berhasil.metode],
                ["Nominal", formatRupiah(berhasil.nominal)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild>
                <Link to="/riwayat">Lihat riwayat</Link>
              </Button>
              <Button variant="outline" onClick={() => setBerhasil(null)}>
                Bayar zakat lain
              </Button>
            </div>
          </div>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="font-display text-4xl font-semibold">Bayar Zakat</h1>
        <p className="mt-2 text-muted-foreground">Pilih jenis zakat, hitung, lalu selesaikan pembayaran.</p>

        <form onSubmit={kirim} className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <div className="grid gap-6">
            <fieldset className="rounded-2xl border bg-card p-6">
              <legend className="px-1 text-sm font-bold">1. Jenis zakat</legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {JENIS_ZAKAT.map((j) => (
                  <button
                    key={j.id}
                    type="button"
                    aria-pressed={jenis === j.id}
                    onClick={() => navigate({ to: ".", search: { jenis: j.id }, replace: true })}
                    className={`rounded-xl border p-4 text-left font-semibold transition-colors ${
                      jenis === j.id ? "border-primary bg-accent text-accent-foreground" : "hover:bg-secondary"
                    }`}
                  >
                    {j.nama}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="grid gap-4 rounded-2xl border bg-card p-6">
              <legend className="px-1 text-sm font-bold">2. Hitung zakat</legend>
              {jenis === "fitrah" && (
                <Kolom id="jiwa" label="Jumlah jiwa" value={jiwa} onChange={setJiwa} />
              )}
              {jenis === "mal" && (
                <>
                  <Kolom id="harta" label="Total harta (Rp)" value={harta} onChange={setHarta} placeholder="Tabungan, emas, investasi" />
                  <Kolom id="hutang" label="Hutang jatuh tempo (Rp)" value={hutang} onChange={setHutang} placeholder="0" />
                </>
              )}
              {jenis === "penghasilan" && (
                <>
                  <Kolom id="gaji" label="Gaji per bulan (Rp)" value={gaji} onChange={setGaji} placeholder="0" />
                  <Kolom id="lain" label="Penghasilan lain per bulan (Rp)" value={lain} onChange={setLain} placeholder="0" />
                </>
              )}
            </fieldset>

            <fieldset className="grid gap-4 rounded-2xl border bg-card p-6">
              <legend className="px-1 text-sm font-bold">3. Data pembayar</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="nama">Nama lengkap</Label>
                  <Input id="nama" value={nama} maxLength={100} onChange={(e) => setNama(e.target.value)} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="hp">Nomor HP</Label>
                  <Input id="hp" inputMode="tel" value={hp} maxLength={14} onChange={(e) => setHp(e.target.value)} />
                </div>
              </div>
              <div className="grid gap-2">
                <Label>Cara bayar</Label>
                <RadioGroup
                  value={metode}
                  onValueChange={(v) => setMetode(METODE.find((m) => m === v) ?? "QRIS")}
                  className="grid gap-3 sm:grid-cols-3"
                >
                  {METODE.map((m) => (
                    <Label
                      key={m}
                      htmlFor={`metode-${m}`}
                      className="flex cursor-pointer items-center gap-3 rounded-xl border p-4 has-data-[state=checked]:border-primary has-data-[state=checked]:bg-accent"
                    >
                      <RadioGroupItem id={`metode-${m}`} value={m} />
                      {m}
                    </Label>
                  ))}
                </RadioGroup>
              </div>
            </fieldset>
          </div>

          <aside className="rounded-3xl bg-primary-deep p-6 text-primary-foreground shadow-soft lg:sticky lg:top-24">
            <p className="text-sm text-primary-foreground/70">{namaJenis(jenis)} yang dibayar</p>
            <p className="mt-1 font-display text-4xl font-semibold text-gold" data-testid="nominal">
              {formatRupiah(nominal)}
            </p>
            <p className="mt-2 text-sm text-primary-foreground/80">{catatan}</p>
            {galat && (
              <p role="alert" className="mt-4 rounded-lg bg-destructive px-3 py-2 text-sm text-destructive-foreground">
                {galat}
              </p>
            )}
            <button
              type="submit"
              disabled={nominal <= 0}
              className="mt-6 w-full rounded-full bg-gold px-6 py-3 font-semibold text-gold-foreground transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
            >
              Bayar zakat
            </button>
          </aside>
        </form>
      </div>
    </SiteLayout>
  );
}

function Kolom(props: { id: string; label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  const tampil = props.value === "" ? "" : angka(props.value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (
    <div className="grid gap-2">
      <Label htmlFor={props.id}>{props.label}</Label>
      <Input
        id={props.id}
        inputMode="numeric"
        value={tampil}
        maxLength={18}
        {...(props.placeholder ? { placeholder: props.placeholder } : {})}
        onChange={(e) => props.onChange(e.target.value.replace(/\D/g, ""))}
      />
    </div>
  );
}

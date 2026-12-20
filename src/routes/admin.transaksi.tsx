import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { z } from "zod";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useZakat } from "@/lib/zakat-store";
import { formatRupiah, formatTanggal, namaJenis } from "@/lib/zakat";

export const Route = createFileRoute("/admin/transaksi")({
  validateSearch: z.object({ status: z.string().optional(), q: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Kelola Transaksi — ZakatKu" },
      { name: "description", content: "Cari, saring, dan verifikasi pembayaran zakat yang masuk." },
      { property: "og:title", content: "Kelola Transaksi — ZakatKu" },
      { property: "og:description", content: "Verifikasi pembayaran zakat yang masuk." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: KelolaTransaksi,
});

const SARINGAN = [
  { id: "semua", label: "Semua" },
  { id: "menunggu", label: "Menunggu" },
  { id: "terverifikasi", label: "Terverifikasi" },
  { id: "ditolak", label: "Ditolak" },
];

function KelolaTransaksi() {
  const { transaksi, ubahStatus } = useZakat();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const status = SARINGAN.find((s) => s.id === search.status)?.id ?? "semua";
  const q = (search.q ?? "").slice(0, 60);
  const kata = q.trim().toLowerCase();

  const daftar = transaksi
    .filter((t) => status === "semua" || t.status === status)
    .filter((t) => !kata || t.nama.toLowerCase().includes(kata) || t.id.toLowerCase().includes(kata))
    .reverse();

  return (
    <div className="grid gap-6">
      <h1 className="font-display text-3xl font-semibold">Transaksi</h1>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-1 rounded-full bg-secondary p-1" role="group" aria-label="Saring status">
          {SARINGAN.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={status === s.id}
              onClick={() =>
                navigate({
                  to: ".",
                  replace: true,
                  search: (prev) => {
                    const { status: _lama, ...sisa } = prev;
                    return s.id === "semua" ? sisa : { ...sisa, status: s.id };
                  },
                })
              }
              className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                status === s.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <Input
          aria-label="Cari nama atau kode"
          placeholder="Cari nama atau kode…"
          className="max-w-xs bg-card"
          value={q}
          maxLength={60}
          onChange={(e) =>
            navigate({
              to: ".",
              replace: true,
              search: (prev) => {
                const { q: _lama, ...sisa } = prev;
                return e.target.value ? { ...sisa, q: e.target.value } : sisa;
              },
            })
          }
        />
      </div>

      <div className="overflow-x-auto rounded-2xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Kode</TableHead>
              <TableHead>Muzakki</TableHead>
              <TableHead>Jenis</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Metode</TableHead>
              <TableHead className="text-right">Nominal</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Tindakan</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {daftar.map((t) => (
              <TableRow key={t.id}>
                <TableCell className="font-mono text-xs">{t.id}</TableCell>
                <TableCell className="font-semibold">{t.nama}</TableCell>
                <TableCell>{namaJenis(t.jenis)}</TableCell>
                <TableCell className="whitespace-nowrap">{formatTanggal(t.tanggal)}</TableCell>
                <TableCell className="whitespace-nowrap">{t.metode}</TableCell>
                <TableCell className="text-right font-semibold">{formatRupiah(t.nominal)}</TableCell>
                <TableCell>
                  <StatusBadge status={t.status} />
                </TableCell>
                <TableCell className="text-right">
                  {t.status === "menunggu" ? (
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        aria-label={`Verifikasi ${t.id}`}
                        onClick={() => {
                          ubahStatus(t.id, "terverifikasi");
                          toast.success(`${t.id} terverifikasi`);
                        }}
                      >
                        Verifikasi
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        aria-label={`Tolak ${t.id}`}
                        onClick={() => {
                          ubahStatus(t.id, "ditolak");
                          toast(`${t.id} ditolak`);
                        }}
                      >
                        Tolak
                      </Button>
                    </div>
                  ) : (
                    <span className="text-sm text-muted-foreground">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {daftar.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="py-10 text-center text-muted-foreground">
                  Tidak ada transaksi yang cocok.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

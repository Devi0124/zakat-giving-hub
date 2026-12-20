import { createFileRoute } from "@tanstack/react-router";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useZakat } from "@/lib/zakat-store";
import { formatRupiah } from "@/lib/zakat";

export const Route = createFileRoute("/admin/muzakki")({
  head: () => ({
    meta: [
      { title: "Data Muzakki — ZakatKu" },
      { name: "description", content: "Daftar muzakki beserta jumlah pembayaran dan total zakat yang sudah terverifikasi." },
      { property: "og:title", content: "Data Muzakki — ZakatKu" },
      { property: "og:description", content: "Daftar muzakki dan total zakat mereka." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DataMuzakki,
});

function DataMuzakki() {
  const { muzakki, transaksi } = useZakat();

  return (
    <div className="grid gap-6">
      <h1 className="font-display text-3xl font-semibold">Muzakki</h1>
      <div className="overflow-x-auto rounded-2xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama</TableHead>
              <TableHead>Nomor HP</TableHead>
              <TableHead>Kota</TableHead>
              <TableHead className="text-right">Pembayaran</TableHead>
              <TableHead className="text-right">Total terverifikasi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {muzakki.map((m) => {
              const milik = transaksi.filter((t) => t.muzakkiId === m.id);
              const total = milik.filter((t) => t.status === "terverifikasi").reduce((a, t) => a + t.nominal, 0);
              return (
                <TableRow key={m.id}>
                  <TableCell className="font-semibold">{m.nama}</TableCell>
                  <TableCell>{m.hp}</TableCell>
                  <TableCell>{m.kota}</TableCell>
                  <TableCell className="text-right">{milik.length} kali</TableCell>
                  <TableCell className="text-right font-semibold">{formatRupiah(total)}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

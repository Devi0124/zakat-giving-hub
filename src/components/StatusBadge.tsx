import type { StatusTransaksi } from "@/lib/mock-data";

const GAYA: Record<StatusTransaksi, { label: string; kelas: string }> = {
  menunggu: { label: "Menunggu", kelas: "bg-warning text-warning-foreground" },
  terverifikasi: { label: "Terverifikasi", kelas: "bg-success text-success-foreground" },
  ditolak: { label: "Ditolak", kelas: "bg-destructive/10 text-destructive" },
};

export function StatusBadge({ status }: { status: StatusTransaksi }) {
  const g = GAYA[status];
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${g.kelas}`}>
      {g.label}
    </span>
  );
}

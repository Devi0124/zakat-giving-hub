// Aturan perhitungan zakat. Nilai harga emas dan zakat fitrah adalah nilai contoh.
export const HARGA_EMAS_PER_GRAM = 1_500_000;
export const NISAB_EMAS_GRAM = 85;
export const NISAB_TAHUNAN = NISAB_EMAS_GRAM * HARGA_EMAS_PER_GRAM;
export const NISAB_BULANAN = NISAB_TAHUNAN / 12;
export const FITRAH_PER_JIWA = 47_000;
export const TARIF_ZAKAT = 0.025;

export type JenisZakat = "fitrah" | "mal" | "penghasilan";

export const JENIS_ZAKAT: { id: JenisZakat; nama: string; ringkas: string }[] = [
  { id: "fitrah", nama: "Zakat Fitrah", ringkas: "Ditunaikan per jiwa menjelang Idulfitri." },
  { id: "mal", nama: "Zakat Mal", ringkas: "2,5% dari harta yang mencapai nisab selama setahun." },
  { id: "penghasilan", nama: "Zakat Penghasilan", ringkas: "2,5% dari penghasilan bulanan yang mencapai nisab." },
];

export function namaJenis(id: JenisZakat): string {
  return JENIS_ZAKAT.find((j) => j.id === id)?.nama ?? id;
}

export function hitungFitrah(jumlahJiwa: number): number {
  return Math.max(0, Math.floor(jumlahJiwa)) * FITRAH_PER_JIWA;
}

export type HasilZakat = { dasar: number; wajib: boolean; zakat: number };

function hitungDenganNisab(dasar: number, nisab: number): HasilZakat {
  const bersih = Math.max(0, dasar);
  const wajib = bersih >= nisab;
  return { dasar: bersih, wajib, zakat: wajib ? Math.round(bersih * TARIF_ZAKAT) : 0 };
}

export function hitungMal(totalHarta: number, hutang = 0): HasilZakat {
  return hitungDenganNisab(totalHarta - hutang, NISAB_TAHUNAN);
}

export function hitungPenghasilan(gajiBulanan: number, penghasilanLain = 0): HasilZakat {
  return hitungDenganNisab(gajiBulanan + penghasilanLain, NISAB_BULANAN);
}

export function formatRupiah(n: number): string {
  return "Rp" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export function namaBulan(indeks: number): string {
  return BULAN[indeks] ?? "";
}

/** Menerima tanggal "YYYY-MM-DD". */
export function formatTanggal(tanggal: string): string {
  const [y, m, d] = tanggal.split("-");
  return `${Number(d)} ${namaBulan(Number(m) - 1)} ${y ?? ""}`;
}

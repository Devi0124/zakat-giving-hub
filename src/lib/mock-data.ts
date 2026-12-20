import type { JenisZakat } from "./zakat";

export type StatusTransaksi = "menunggu" | "terverifikasi" | "ditolak";
export type MetodeBayar = "Transfer Bank" | "QRIS" | "E-Wallet";

export type Muzakki = { id: string; nama: string; hp: string; kota: string };

export type Transaksi = {
  id: string;
  muzakkiId: string;
  nama: string;
  jenis: JenisZakat;
  nominal: number;
  metode: MetodeBayar;
  tanggal: string;
  status: StatusTransaksi;
};

/** Muzakki yang sedang memakai halaman pembayar (data contoh). */
export const PENGGUNA_AKTIF_ID = "m1";

export const MUZAKKI_AWAL: Muzakki[] = [
  { id: "m1", nama: "Ahmad Fauzi", hp: "081234567801", kota: "Bandung" },
  { id: "m2", nama: "Siti Nurhaliza", hp: "081234567802", kota: "Jakarta" },
  { id: "m3", nama: "Budi Santoso", hp: "081234567803", kota: "Surabaya" },
  { id: "m4", nama: "Rina Kartika", hp: "081234567804", kota: "Yogyakarta" },
  { id: "m5", nama: "Hendra Wijaya", hp: "081234567805", kota: "Medan" },
  { id: "m6", nama: "Dewi Lestari", hp: "081234567806", kota: "Makassar" },
  { id: "m7", nama: "Muhammad Rizki", hp: "081234567807", kota: "Semarang" },
  { id: "m8", nama: "Fatimah Azzahra", hp: "081234567808", kota: "Palembang" },
];

export const TRANSAKSI_AWAL: Transaksi[] = [
  { id: "ZK-0001", muzakkiId: "m1", nama: "Ahmad Fauzi", jenis: "penghasilan", nominal: 300_000, metode: "Transfer Bank", tanggal: "2026-07-05", status: "terverifikasi" },
  { id: "ZK-0002", muzakkiId: "m2", nama: "Siti Nurhaliza", jenis: "mal", nominal: 4_250_000, metode: "Transfer Bank", tanggal: "2026-07-19", status: "terverifikasi" },
  { id: "ZK-0003", muzakkiId: "m3", nama: "Budi Santoso", jenis: "penghasilan", nominal: 375_000, metode: "QRIS", tanggal: "2026-08-02", status: "terverifikasi" },
  { id: "ZK-0004", muzakkiId: "m1", nama: "Ahmad Fauzi", jenis: "penghasilan", nominal: 300_000, metode: "QRIS", tanggal: "2026-08-05", status: "terverifikasi" },
  { id: "ZK-0005", muzakkiId: "m4", nama: "Rina Kartika", jenis: "mal", nominal: 3_500_000, metode: "E-Wallet", tanggal: "2026-08-21", status: "terverifikasi" },
  { id: "ZK-0006", muzakkiId: "m5", nama: "Hendra Wijaya", jenis: "penghasilan", nominal: 500_000, metode: "Transfer Bank", tanggal: "2026-09-03", status: "terverifikasi" },
  { id: "ZK-0007", muzakkiId: "m6", nama: "Dewi Lestari", jenis: "mal", nominal: 5_000_000, metode: "Transfer Bank", tanggal: "2026-09-17", status: "ditolak" },
  { id: "ZK-0008", muzakkiId: "m1", nama: "Ahmad Fauzi", jenis: "penghasilan", nominal: 300_000, metode: "QRIS", tanggal: "2026-10-05", status: "terverifikasi" },
  { id: "ZK-0009", muzakkiId: "m7", nama: "Muhammad Rizki", jenis: "penghasilan", nominal: 450_000, metode: "E-Wallet", tanggal: "2026-10-12", status: "terverifikasi" },
  { id: "ZK-0010", muzakkiId: "m8", nama: "Fatimah Azzahra", jenis: "mal", nominal: 6_750_000, metode: "Transfer Bank", tanggal: "2026-11-08", status: "terverifikasi" },
  { id: "ZK-0011", muzakkiId: "m2", nama: "Siti Nurhaliza", jenis: "penghasilan", nominal: 625_000, metode: "QRIS", tanggal: "2026-11-25", status: "terverifikasi" },
  { id: "ZK-0012", muzakkiId: "m3", nama: "Budi Santoso", jenis: "fitrah", nominal: 188_000, metode: "QRIS", tanggal: "2026-12-10", status: "terverifikasi" },
  { id: "ZK-0013", muzakkiId: "m1", nama: "Ahmad Fauzi", jenis: "penghasilan", nominal: 300_000, metode: "QRIS", tanggal: "2026-12-14", status: "menunggu" },
  { id: "ZK-0014", muzakkiId: "m5", nama: "Hendra Wijaya", jenis: "mal", nominal: 3_200_000, metode: "Transfer Bank", tanggal: "2026-12-18", status: "menunggu" },
];

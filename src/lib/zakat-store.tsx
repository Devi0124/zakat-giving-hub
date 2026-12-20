import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import {
  MUZAKKI_AWAL,
  PENGGUNA_AKTIF_ID,
  TRANSAKSI_AWAL,
  type MetodeBayar,
  type Muzakki,
  type StatusTransaksi,
  type Transaksi,
} from "./mock-data";
import type { JenisZakat } from "./zakat";

type TransaksiBaru = { nama: string; jenis: JenisZakat; nominal: number; metode: MetodeBayar };

type ZakatStore = {
  transaksi: Transaksi[];
  muzakki: Muzakki[];
  tambahTransaksi: (baru: TransaksiBaru) => Transaksi;
  ubahStatus: (id: string, status: StatusTransaksi) => void;
};

const ZakatContext = createContext<ZakatStore | null>(null);

export function ZakatProvider({ children }: { children: ReactNode }) {
  const [transaksi, setTransaksi] = useState<Transaksi[]>(TRANSAKSI_AWAL);

  const tambahTransaksi = useCallback(
    (baru: TransaksiBaru) => {
      const t: Transaksi = {
        ...baru,
        id: `ZK-${String(transaksi.length + 1).padStart(4, "0")}`,
        muzakkiId: PENGGUNA_AKTIF_ID,
        tanggal: new Date().toISOString().slice(0, 10),
        status: "menunggu",
      };
      setTransaksi((lama) => [...lama, t]);
      return t;
    },
    [transaksi.length],
  );

  const ubahStatus = useCallback((id: string, status: StatusTransaksi) => {
    setTransaksi((lama) => lama.map((t) => (t.id === id ? { ...t, status } : t)));
  }, []);

  const value = useMemo(
    () => ({ transaksi, muzakki: MUZAKKI_AWAL, tambahTransaksi, ubahStatus }),
    [transaksi, tambahTransaksi, ubahStatus],
  );

  return <ZakatContext.Provider value={value}>{children}</ZakatContext.Provider>;
}

export function useZakat(): ZakatStore {
  const ctx = useContext(ZakatContext);
  if (!ctx) throw new Error("useZakat harus dipakai di dalam ZakatProvider");
  return ctx;
}

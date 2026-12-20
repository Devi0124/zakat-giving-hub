import { describe, expect, it } from "vitest";
import {
  FITRAH_PER_JIWA,
  NISAB_BULANAN,
  NISAB_TAHUNAN,
  hitungFitrah,
  hitungMal,
  hitungPenghasilan,
} from "@/lib/zakat";

describe("perhitungan zakat", () => {
  it("zakat fitrah dihitung per jiwa", () => {
    expect(hitungFitrah(4)).toBe(4 * FITRAH_PER_JIWA);
    expect(hitungFitrah(0)).toBe(0);
  });

  it("zakat mal 2,5% dari harta bersih yang mencapai nisab 85 gram emas", () => {
    expect(hitungMal(200_000_000, 0)).toEqual({ dasar: 200_000_000, wajib: true, zakat: 5_000_000 });
    expect(hitungMal(NISAB_TAHUNAN).wajib).toBe(true);
  });

  it("zakat mal tidak wajib bila harta bersih di bawah nisab", () => {
    expect(hitungMal(NISAB_TAHUNAN - 1).zakat).toBe(0);
    expect(hitungMal(200_000_000, 100_000_000)).toEqual({ dasar: 100_000_000, wajib: false, zakat: 0 });
  });

  it("zakat penghasilan 2,5% dari penghasilan bulanan yang mencapai nisab", () => {
    expect(hitungPenghasilan(12_000_000, 0).zakat).toBe(300_000);
    expect(hitungPenghasilan(8_000_000, 4_000_000).zakat).toBe(300_000);
    expect(hitungPenghasilan(NISAB_BULANAN - 1).zakat).toBe(0);
  });
});

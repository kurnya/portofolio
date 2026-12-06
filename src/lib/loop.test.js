import { describe, expect, it } from "vitest";
import { loopDist, nextIndex } from "./loop";

describe("loopDist", () => {
  it("sertifikat terakhir bersebelahan dengan yang pertama", () => {
    expect(loopDist(6, 0, 7)).toBe(-1);
    expect(loopDist(0, 6, 7)).toBe(1);
  });
  it("jarak biasa tetap", () => {
    expect(loopDist(3, 1, 7)).toBe(2);
  });
  it("dua item tidak dilingkarkan", () => {
    expect(loopDist(1, 0, 2)).toBe(1);
  });
});

describe("nextIndex (baris yang diseret)", () => {
  it("seretan panjang ke kiri pindah satu kartu ke kanan", () => {
    expect(nextIndex([0, 300, 600], 0, -120)).toBe(1);
  });
  it("seretan pendek kembali ke kartu semula", () => {
    expect(nextIndex([0, 300, 600], 300, -30)).toBe(1);
  });
  it("tidak melewati ujung", () => {
    expect(nextIndex([0, 300, 600], 600, -200)).toBe(2);
    expect(nextIndex([0, 300, 600], 0, 200)).toBe(0);
  });
});

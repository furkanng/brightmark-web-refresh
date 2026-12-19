import { describe, expect, it } from "vitest";
import {
  csvCell,
  getSection,
  initialRecords,
  transitionRecord,
  validateValues,
} from "@/lib/workspace-data";
describe("Örnek çalışma alanı", () => {
  it("bitiş başlangıçtan önce olduğunda kayıt kabul etmez", () => {
    const tab = getSection("izinler").tabs[0]!;
    expect(
      validateValues(tab, {
        name: "Ayşe Yılmaz",
        type: "Yıllık izin",
        start: "2026-12-18",
        end: "2026-12-17",
        note: "Örnek talep",
      }),
    ).toBe("Bitiş tarihi başlangıçtan önce olamaz.");
  });
  it("geçerli örnek izin talebini kabul eder", () => {
    const tab = getSection("izinler").tabs[0]!;
    expect(
      validateValues(tab, {
        name: "Ayşe Yılmaz",
        type: "Yıllık izin",
        start: "2026-12-17",
        end: "2026-12-18",
        note: "Örnek talep",
      }),
    ).toBeNull();
  });
  it("eksi süreyi kabul etmez", () => {
    expect(
      validateValues(getSection("mesailer").tabs[0]!, {
        name: "Ayşe Yılmaz",
        date: "2026-12-17",
        minutes: "-30",
        note: "Örnek",
      }),
    ).toBe("Süre (dakika) sıfır veya daha büyük olmalı.");
  });
  it("kupon indiriminin yüzde yüzü aşmasını kabul etmez", () => {
    expect(
      validateValues(getSection("admin-faturalama").tabs[0]!, {
        code: "ORNEK",
        discount: "101",
        expiry: "2027-01-31",
        note: "Örnek",
      }),
    ).toBe("İndirim yüzde 100'ü aşamaz.");
  });
  it("onay kararını kaydeder ve önceki kaydı değiştirmez", () => {
    const record = initialRecords().find((r) => r.section === "izinler")!;
    const updated = transitionRecord(record, "Onaylandı", "Örnek onay");
    expect(updated.state).toBe("Onaylandı");
    expect(updated.history.at(-1)).toBe("Onaylandı · Örnek onay");
    expect(record.state).toBe("Bekliyor");
  });
  it("CSV formül girdilerini metne çevirir ve tırnakları kaçırır", () => {
    expect(csvCell("=1+1")).toBe('"\'=1+1"');
    expect(csvCell('Ayşe "Örnek"')).toBe('"Ayşe ""Örnek"""');
  });
});

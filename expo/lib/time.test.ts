import { expect, test } from "bun:test";

import { daySpan, duration, isLate, netMinutes, workedMinutes } from "./time";

test("five minutes after the shift start is not late, six is", () => {
  expect(isLate(8 * 60 + 5, 8 * 60)).toBe(false);
  expect(isLate(8 * 60 + 6, 8 * 60)).toBe(true);
});

test("a full day loses the 30 minute break", () => {
  expect(netMinutes(8 * 60, 17 * 60)).toBe(8 * 60 + 30);
  expect(netMinutes(8 * 60, 8 * 60 + 20)).toBe(20);
});

test("time inside counts closed pairs and the open entry up to now", () => {
  const t = (h: number, m = 0) => new Date(2026, 11, 21, h, m).getTime();
  const punches = [
    { kind: "giris" as const, at: t(8), point: "Ana Giriş" },
    { kind: "cikis" as const, at: t(12), point: "Ana Giriş" },
    { kind: "giris" as const, at: t(13), point: "Ana Giriş" },
  ];
  expect(workedMinutes(punches, t(14, 30))).toBe(330);
  expect(duration(330)).toBe("5 sa 30 dk");
});

test("a leave from the 22nd to the 24th is three days", () => {
  expect(daySpan(new Date(2026, 11, 22), new Date(2026, 11, 24))).toBe(3);
});

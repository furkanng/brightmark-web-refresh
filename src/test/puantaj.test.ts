import { describe, expect, it } from "vitest";

import { formatDuration, lateMinutes, netMinutes } from "@/lib/puantaj";

describe("puantaj", () => {
  it("counts lateness against the shift start, forgiving the first 5 minutes", () => {
    expect(lateMinutes("S", "08:05")).toBe(0);
    expect(lateMinutes("S", "08:27")).toBe(27);
    expect(lateMinutes("S", null)).toBe(0);
  });

  it("subtracts breaks from worked time and measures an open day up to now", () => {
    expect(netMinutes("07:45", "14:05", 30, "14:20")).toBe(350);
    expect(netMinutes("08:00", null, 30, "14:20")).toBe(350);
    expect(netMinutes(null, null, 0, "14:20")).toBeNull();
    expect(formatDuration(350)).toBe("5 sa 50 dk");
  });
});

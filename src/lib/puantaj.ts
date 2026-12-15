// Pure time helpers for the attendance (puantaj) views. Times are "HH:MM" strings.

export type ShiftCode = "S" | "A" | "G" | "I" | "T";

export const SHIFTS: Record<
  ShiftCode,
  { label: string; hours: string | null; start: string | null }
> = {
  S: { label: "Sabah", hours: "08:00 – 16:00", start: "08:00" },
  A: { label: "Akşam", hours: "16:00 – 00:00", start: "16:00" },
  G: { label: "Gece", hours: "00:00 – 08:00", start: "00:00" },
  I: { label: "İzin", hours: null, start: null },
  T: { label: "Tatil", hours: null, start: null },
};

/** Minutes a late arrival is forgiven before it counts as "geç kaldı". */
export const LATE_TOLERANCE_MIN = 5;

export function toMinutes(time: string): number {
  const [h, m] = time.split(":");
  return Number(h ?? 0) * 60 + Number(m ?? 0);
}

/** Minutes late against the shift start; 0 inside the tolerance or without a shift start. */
export function lateMinutes(shift: ShiftCode, checkIn: string | null): number {
  const start = SHIFTS[shift].start;
  if (!start || !checkIn) return 0;
  const diff = toMinutes(checkIn) - toMinutes(start);
  return diff > LATE_TOLERANCE_MIN ? diff : 0;
}

/** Worked minutes minus breaks; an open day is measured up to `now`. */
export function netMinutes(
  checkIn: string | null,
  checkOut: string | null,
  breakMin: number,
  now: string,
): number | null {
  if (!checkIn) return null;
  const end = toMinutes(checkOut ?? now);
  return Math.max(0, end - toMinutes(checkIn) - breakMin);
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} dk`;
  if (m === 0) return `${h} sa`;
  return `${h} sa ${m} dk`;
}

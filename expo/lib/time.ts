// Time and attendance maths for the phone, kept free of react-native so `bun test` can run it.

/** Minutes a person may arrive after the shift starts before it counts as late (same rule as the web panel). */
export const LATE_TOLERANCE_MIN = 5;
/** Unpaid break taken off a full day. */
export const BREAK_MIN = 30;

export const DAYS_LONG = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"] as const;
export const DAYS_SHORT = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"] as const;
export const MONTHS = [
  "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
  "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
] as const;

const two = (n: number) => String(n).padStart(2, "0");

/** "08:02" from minutes since midnight. */
export function clock(minutes: number): string {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440;
  return `${two(Math.floor(m / 60))}:${two(m % 60)}`;
}

/** "08:02" from a timestamp. */
export function clockOf(at: number): string {
  const d = new Date(at);
  return `${two(d.getHours())}:${two(d.getMinutes())}`;
}

/** "5 sa 26 dk", "40 dk", "8 sa". */
export function duration(minutes: number): string {
  const m = Math.max(0, Math.round(minutes));
  const h = Math.floor(m / 60);
  const rest = m % 60;
  if (h === 0) return `${rest} dk`;
  if (rest === 0) return `${h} sa`;
  return `${h} sa ${rest} dk`;
}

export function isLate(checkInMin: number, shiftStartMin: number): boolean {
  return checkInMin > shiftStartMin + LATE_TOLERANCE_MIN;
}

/** Paid minutes of a finished day: the break comes off only when the day is longer than the break. */
export function netMinutes(inMin: number, outMin: number): number {
  const gross = Math.max(0, outMin - inMin);
  return gross > BREAK_MIN ? gross - BREAK_MIN : gross;
}

export interface Punch {
  kind: "giris" | "cikis";
  at: number;
  point: string;
}

/** Minutes inside so far today: closed pairs, plus the open one up to `now`. */
export function workedMinutes(punches: readonly Punch[], now: number): number {
  let total = 0;
  let open: number | null = null;
  for (const p of punches) {
    if (p.kind === "giris") open = p.at;
    else if (open !== null) {
      total += p.at - open;
      open = null;
    }
  }
  if (open !== null) total += Math.max(0, now - open);
  return Math.floor(total / 60000);
}

export function isInside(punches: readonly Punch[]): boolean {
  return punches[punches.length - 1]?.kind === "giris";
}

export function dayKey(d: Date): string {
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

export function addDays(d: Date, n: number): Date {
  const next = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  next.setDate(next.getDate() + n);
  return next;
}

/** "20 Aralık Pazar" */
export function longDate(d: Date): string {
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${DAYS_LONG[d.getDay()]}`;
}

/** "20 Ara" */
export function shortDate(d: Date): string {
  return `${d.getDate()} ${(MONTHS[d.getMonth()] ?? "").slice(0, 3)}`;
}

/** Days from `from` to `to`, both counted. */
export function daySpan(from: Date, to: Date): number {
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate()).getTime();
  const b = new Date(to.getFullYear(), to.getMonth(), to.getDate()).getTime();
  return Math.round((b - a) / 86400000) + 1;
}

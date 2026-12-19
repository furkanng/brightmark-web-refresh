// Sample content for the phone design. Replace with the real API when it is wired up.
import { addDays, dayKey, type Punch } from "./time";

export const COMPANY = { name: "Atlas Ambalaj", plan: "Standart", point: "Ana Giriş" };

export const SHIFT = { name: "Sabah vardiyası", start: 8 * 60, end: 17 * 60 };

export const ME = {
  id: "e1",
  name: "Ayşe Yılmaz",
  first: "Ayşe",
  title: "Hat Sorumlusu",
  department: "Üretim",
  phone: "+90 532 418 22 07",
};

export const ADMIN = { name: "Furkan Güzelgörür", first: "Furkan", title: "Firma yöneticisi" };

export type Presence = "iceride" | "molada" | "cikti" | "gelmedi" | "izinli" | "planli";

export interface Employee {
  id: string;
  name: string;
  department: string;
  title: string;
  presence: Presence;
  checkIn: string | null;
  checkOut: string | null;
  late: boolean;
  point: string | null;
  phone: string;
  since: string;
}

const emp = (
  id: string,
  name: string,
  department: string,
  title: string,
  presence: Presence,
  checkIn: string | null,
  checkOut: string | null,
  point: string | null,
  phone: string,
  since: string,
  late = false,
): Employee => ({ id, name, department, title, presence, checkIn, checkOut, late, point, phone, since });

export const EMPLOYEES: Employee[] = [
  emp("e1", "Ayşe Yılmaz", "Üretim", "Hat Sorumlusu", "iceride", "07:54", null, "Ana Giriş", "+90 532 418 22 07", "Mart 2019"),
  emp("e2", "Mehmet Demir", "Üretim", "Operatör", "iceride", "08:02", null, "Ana Giriş", "+90 535 760 14 93", "Haziran 2021"),
  emp("e3", "Zeynep Kaya", "Üretim", "Operatör", "molada", "07:58", null, "Ana Giriş", "+90 541 229 80 15", "Ocak 2023"),
  emp("e4", "Ali Çelik", "Depo", "Depo Görevlisi", "iceride", "08:27", null, "Depo Kapısı", "+90 506 317 45 62", "Eylül 2022", true),
  emp("e5", "Elif Şahin", "Ofis", "Muhasebe Uzmanı", "iceride", "08:00", null, "Ana Giriş", "+90 533 904 61 28", "Kasım 2020"),
  emp("e6", "Burak Aydın", "Depo", "Forklift Operatörü", "gelmedi", null, null, null, "+90 544 652 39 71", "Şubat 2024"),
  emp("e7", "Fatma Öztürk", "Satış", "Satış Temsilcisi", "izinli", null, null, null, "+90 537 185 70 44", "Mayıs 2018"),
  emp("e8", "Emre Arslan", "Üretim", "Operatör", "iceride", "08:11", null, "Ana Giriş", "+90 552 473 08 36", "Ağustos 2025", true),
  emp("e9", "Selin Doğan", "Ofis", "İK Uzmanı", "iceride", "07:49", null, "Ana Giriş", "+90 530 826 53 19", "Nisan 2022"),
  emp("e10", "Hakan Koç", "Üretim", "Bakım Teknisyeni", "cikti", "07:45", "14:05", "Ana Giriş", "+90 538 391 26 80", "Ekim 2017"),
  emp("e11", "Merve Güneş", "Satış", "Satış Temsilcisi", "iceride", "08:05", null, "Ana Giriş", "+90 543 508 97 12", "Temmuz 2023"),
  emp("e12", "Oğuz Polat", "Depo", "Sevkiyat Sorumlusu", "planli", null, null, null, "+90 505 742 16 58", "Aralık 2021"),
  emp("e13", "Derya Aksoy", "Üretim", "Operatör", "planli", null, null, null, "+90 546 263 84 05", "Mart 2024"),
  emp("e14", "Can Yıldız", "Üretim", "Operatör", "iceride", "07:59", null, "Ana Giriş", "+90 531 679 42 33", "Haziran 2025"),
];

export const PRESENCE_LABEL: Record<Presence, string> = {
  iceride: "İçeride",
  molada: "Molada",
  cikti: "Çıktı",
  gelmedi: "Gelmedi",
  izinli: "İzinli",
  planli: "Vardiyası başlamadı",
};

export function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export interface DayRecord {
  key: string;
  date: Date;
  inMin: number | null;
  outMin: number | null;
  note: "izin" | null;
}

const INS = [474, 482, 478, 507, 480, 476, 489, 473, 481, 479];
const OUTS = [1022, 1035, 1020, 1026, 1058, 1021, 1030, 1024, 1019, 1041];

/** The person's past working days, newest first; weekends are skipped and one day is a leave. */
export function buildHistory(today: Date, days = 28): DayRecord[] {
  const out: DayRecord[] = [];
  for (let i = 1; i <= days; i++) {
    const date = addDays(today, -i);
    const weekday = date.getDay();
    if (weekday === 0 || weekday === 6) continue;
    if (i === 9 || i === 10) {
      out.push({ key: dayKey(date), date, inMin: null, outMin: null, note: "izin" });
      continue;
    }
    out.push({ key: dayKey(date), date, inMin: INS[i % 10] ?? 480, outMin: OUTS[i % 10] ?? 1020, note: null });
  }
  return out;
}

/** Today starts part-way through: the person came in a few hours ago. */
export function seedPunches(now: number): Punch[] {
  return [{ kind: "giris", at: now - (3 * 60 + 26) * 60000, point: COMPANY.point }];
}

export type LeaveStatus = "bekliyor" | "onaylandi" | "reddedildi";
export type LeaveType = "yillik" | "mazeret" | "rapor";

export const LEAVE_LABEL: Record<LeaveType, string> = { yillik: "Yıllık izin", mazeret: "Mazeret izni", rapor: "Rapor" };
export const ANNUAL_LEAVE_DAYS = 14;

export interface Leave {
  id: string;
  type: LeaveType;
  from: number;
  to: number;
  note: string;
  status: LeaveStatus;
}

export function seedLeaves(today: Date): Leave[] {
  return [
    { id: "l2", type: "mazeret", from: addDays(today, 6).getTime(), to: addDays(today, 6).getTime(), note: "Veli toplantısı", status: "bekliyor" },
    { id: "l1", type: "yillik", from: addDays(today, -10).getTime(), to: addDays(today, -9).getTime(), note: "", status: "onaylandi" },
    { id: "l0", type: "yillik", from: addDays(today, -74).getTime(), to: addDays(today, -72).getTime(), note: "", status: "onaylandi" },
  ];
}

export interface Approval {
  id: string;
  who: string;
  kind: string;
  detail: string;
  status: LeaveStatus;
  leaveId?: string;
}

export function seedApprovals(): Approval[] {
  return [
    { id: "a1", who: "Ayşe Yılmaz", kind: "Mazeret izni", detail: "1 gün · Veli toplantısı", status: "bekliyor", leaveId: "l2" },
    { id: "a2", who: "Burak Aydın", kind: "Giriş düzeltme", detail: "Dün 08:05 girişi kaydedilmemiş", status: "bekliyor" },
    { id: "a3", who: "Emre Arslan", kind: "Yeni telefon", detail: "Telefonunu değiştirdi, eşleştirme istiyor", status: "bekliyor" },
    { id: "a4", who: "Zeynep Kaya", kind: "Fazla mesai", detail: "Cumartesi 4 saat", status: "bekliyor" },
    { id: "a5", who: "Fatma Öztürk", kind: "Yıllık izin", detail: "3 gün", status: "onaylandi" },
  ];
}

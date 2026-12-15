// Sample content for the panel design. Replace with the real API once it is wired up.
import type { ShiftCode } from "./puantaj";

export const COMPANY = {
  name: "Atlas Ambalaj",
  code: "ATL4K9",
  adminName: "Furkan",
  adminInitials: "FG",
  today: "16 Aralık 2026, Çarşamba",
  now: "14:20",
  plan: "Standart",
  planPrice: "599 ₺ / ay",
  employeeLimit: 30,
  trialDaysLeft: 9,
};

export type Presence = "iceride" | "molada" | "cikti" | "gelmedi" | "izinli" | "planli";

export interface Employee {
  id: string;
  name: string;
  phone: string;
  department: string;
  title: string;
  shift: ShiftCode;
  presence: Presence;
  checkIn: string | null;
  checkOut: string | null;
  breakMin: number;
  point: string | null;
  active: boolean;
  startDate: string;
  weeklyHours: number;
  deviceBound: boolean;
  corrected: boolean;
}

export const DEPARTMENTS = ["Üretim", "Depo", "Satış", "Ofis"] as const;

function emp(
  id: string,
  name: string,
  department: string,
  title: string,
  shift: ShiftCode,
  presence: Presence,
  checkIn: string | null,
  checkOut: string | null,
  breakMin: number,
  point: string | null,
  phone: string,
  startDate: string,
): Employee {
  return {
    id,
    name,
    phone,
    department,
    title,
    shift,
    presence,
    checkIn,
    checkOut,
    breakMin,
    point,
    active: true,
    startDate,
    weeklyHours: 45,
    deviceBound: true,
    corrected: false,
  };
}

export const EMPLOYEES: Employee[] = [
  emp("e1", "Ayşe Yılmaz", "Üretim", "Hat Sorumlusu", "S", "iceride", "07:54", null, 30, "Ana Giriş", "+90 532 418 22 07", "Mart 2019"),
  emp("e2", "Mehmet Demir", "Üretim", "Operatör", "S", "iceride", "08:02", null, 30, "Ana Giriş", "+90 535 760 14 93", "Haziran 2021"),
  emp("e3", "Zeynep Kaya", "Üretim", "Operatör", "S", "molada", "07:58", null, 45, "Ana Giriş", "+90 541 229 80 15", "Ocak 2023"),
  emp("e4", "Ali Çelik", "Depo", "Depo Görevlisi", "S", "iceride", "08:27", null, 30, "Depo Kapısı", "+90 506 317 45 62", "Eylül 2022"),
  emp("e5", "Elif Şahin", "Ofis", "Muhasebe Uzmanı", "S", "iceride", "08:00", null, 30, "Ana Giriş", "+90 533 904 61 28", "Kasım 2020"),
  emp("e6", "Burak Aydın", "Depo", "Forklift Operatörü", "S", "gelmedi", null, null, 0, null, "+90 544 652 39 71", "Şubat 2024"),
  emp("e7", "Fatma Öztürk", "Satış", "Satış Temsilcisi", "S", "izinli", null, null, 0, null, "+90 537 185 70 44", "Mayıs 2018"),
  emp("e8", "Emre Arslan", "Üretim", "Operatör", "S", "iceride", "08:11", null, 30, "Ana Giriş", "+90 552 473 08 36", "Ağustos 2025"),
  emp("e9", "Selin Doğan", "Ofis", "İK Uzmanı", "S", "iceride", "07:49", null, 30, "Ana Giriş", "+90 530 826 53 19", "Nisan 2022"),
  emp("e10", "Hakan Koç", "Üretim", "Bakım Teknisyeni", "S", "cikti", "07:45", "14:05", 30, "Ana Giriş", "+90 538 391 26 80", "Ekim 2017"),
  emp("e11", "Merve Güneş", "Satış", "Satış Temsilcisi", "S", "iceride", "08:05", null, 30, "Ana Giriş", "+90 543 508 97 12", "Temmuz 2023"),
  emp("e12", "Oğuz Polat", "Depo", "Sevkiyat Sorumlusu", "A", "planli", null, null, 0, null, "+90 505 742 16 58", "Aralık 2021"),
  emp("e13", "Derya Aksoy", "Üretim", "Operatör", "A", "planli", null, null, 0, null, "+90 546 263 84 05", "Mart 2024"),
  emp("e14", "Can Yıldız", "Üretim", "Operatör", "S", "iceride", "07:59", null, 30, "Ana Giriş", "+90 531 679 42 33", "Haziran 2025"),
];

export type ApprovalType = "izin" | "mesai" | "supheli" | "kayit" | "belge";

export interface Approval {
  id: string;
  type: ApprovalType;
  person: string;
  title: string;
  detail: string;
  when: string;
}

export const APPROVALS: Approval[] = [
  { id: "a1", type: "supheli", person: "Emre Arslan", title: "Saat uyuşmazlığı", detail: "Bugün 08:11 girişinde telefon saati ile sistem saati arasında 14 dakika fark var.", when: "Bugün 08:11" },
  { id: "a2", type: "izin", person: "Merve Güneş", title: "Yıllık izin · 5 gün", detail: "22 – 26 Aralık. Kalan hakkı 9 gün. Not: Aile ziyareti.", when: "Bugün 09:40" },
  { id: "a3", type: "mesai", person: "Hakan Koç", title: "Fazla mesai · 2 sa 30 dk", detail: "15 Aralık Salı, 16:00 – 18:30. Not: Hat arızası giderildi.", when: "Dün 18:42" },
  { id: "a4", type: "kayit", person: "Kerem Tunç", title: "Yeni çalışan kaydı", detail: "Firma koduyla kayıt oldu. Telefon: +90 539 274 60 18.", when: "Dün 20:15" },
  { id: "a5", type: "izin", person: "Can Yıldız", title: "Mazeret izni · 1 gün", detail: "18 Aralık Cuma. Not: Resmi daire işlemi.", when: "Dün 16:03" },
  { id: "a6", type: "belge", person: "Zeynep Kaya", title: "Sağlık raporu yüklendi", detail: "Yıllık periyodik muayene raporu, 2 sayfa.", when: "14 Aralık" },
  { id: "a7", type: "supheli", person: "Ali Çelik", title: "Konum şüphesi", detail: "Dün 17:02 çıkışında sahte konum uygulaması izi görüldü. Nokta: Depo Kapısı.", when: "Dün 17:02" },
];

export interface FeedItem {
  time: string;
  person: string;
  text: string;
  kind: "in" | "out" | "break" | "alert";
}

export const FEED: FeedItem[] = [
  { time: "14:12", person: "Zeynep Kaya", text: "molaya çıktı", kind: "break" },
  { time: "14:05", person: "Hakan Koç", text: "çıkış yaptı · Ana Giriş", kind: "out" },
  { time: "13:48", person: "Yemekhane ekranı", text: "bağlantısı koptu", kind: "alert" },
  { time: "13:31", person: "Mehmet Demir", text: "moladan döndü", kind: "break" },
  { time: "08:27", person: "Ali Çelik", text: "27 dk geç giriş yaptı · Depo Kapısı", kind: "in" },
  { time: "08:11", person: "Emre Arslan", text: "11 dk geç giriş yaptı · Ana Giriş", kind: "in" },
];

export type QrMode = "static" | "dynamic" | "hybrid";

export interface QrPoint {
  id: string;
  name: string;
  mode: QrMode;
  radius: number;
  scansToday: number;
  screen: "online" | "offline" | "none";
  screenNote: string;
  codeRenewed: string;
}

export const QR_MODES: Record<QrMode, { label: string; description: string }> = {
  static: {
    label: "Sabit",
    description: "Yazdırıp duvara asarsınız. Ekran gerekmez, hemen başlarsınız.",
  },
  dynamic: {
    label: "Yenilenen",
    description: "Bir tablet ya da TV'de 30 saniyede bir değişir. Fotoğrafı işe yaramaz.",
  },
  hybrid: {
    label: "Karma",
    description: "Ekrandaki kod kullanılır; ekran arızalanırsa basılı yedek devreye girer.",
  },
};

export const QR_POINTS: QrPoint[] = [
  { id: "q1", name: "Ana Giriş", mode: "dynamic", radius: 100, scansToday: 19, screen: "online", screenNote: "Ekran çalışıyor", codeRenewed: "30 saniyede bir" },
  { id: "q2", name: "Depo Kapısı", mode: "static", radius: 75, scansToday: 4, screen: "none", screenNote: "Basılı kod", codeRenewed: "3 Aralık" },
  { id: "q3", name: "Yemekhane", mode: "hybrid", radius: 50, scansToday: 11, screen: "offline", screenNote: "Ekran 32 dakikadır kapalı, basılı yedek kullanılıyor", codeRenewed: "30 saniyede bir" },
];

export interface Module {
  key: string;
  name: string;
  description: string;
  price: string;
  state: "on" | "off" | "soon";
}

export const MODULES: Module[] = [
  { key: "mola", name: "Mola Yönetimi", description: "Mola haklarını tanımlayın, aşımları görün.", price: "Ücretsiz", state: "on" },
  { key: "izin", name: "İzin Yönetimi", description: "Çalışan telefondan talep eder, siz onaylarsınız.", price: "Planınıza dahil", state: "on" },
  { key: "belge", name: "Belge Yönetimi", description: "Sağlık raporu, kimlik gibi belgeleri güvenle toplayın.", price: "Planınıza dahil", state: "on" },
  { key: "dinamik_qr", name: "Yenilenen QR", description: "Ekranda sürekli değişen kod ile daha güvenli okutma.", price: "149 ₺ / ay", state: "on" },
  { key: "amir_mobil", name: "Amir Mobil Görünümü", description: "Ekip amirleri izinleri telefondan onaylar.", price: "99 ₺ / ay", state: "off" },
  { key: "bordro", name: "Bordro", description: "Puantajdan brüt-net maaş hesabı.", price: "Yakında", state: "soon" },
  { key: "erp", name: "Muhasebe Entegrasyonu", description: "Logo, Mikro ve benzeri programlara aktarım.", price: "Yakında", state: "soon" },
];

export interface Rule {
  key: string;
  name: string;
  description: string;
  on: boolean;
}

export const RULES: Rule[] = [
  { key: "kayit_onayi", name: "Yeni çalışanı ben onaylayayım", description: "Firma koduyla kayıt olan kişi, siz onaylayana kadar giriş yapamaz.", on: true },
  { key: "gps", name: "Konum kontrolü", description: "Okutma yalnızca iş yerinin yakınındayken kabul edilir.", on: true },
  { key: "tek_cihaz", name: "Tek telefon kilidi", description: "Her çalışan yalnızca kendi telefonundan okutabilir.", on: true },
  { key: "mesai_onayi", name: "Fazla mesai onayı", description: "Fazla mesai, siz onaylamadan puantaja işlenmez.", on: true },
  { key: "cumartesi", name: "Cumartesi yıllık izinden düşsün", description: "Cumartesi günleri izin süresine sayılır.", on: false },
];

export const WEEK_DAYS = [
  { short: "Pzt", date: "14" },
  { short: "Sal", date: "15" },
  { short: "Çar", date: "16" },
  { short: "Per", date: "17" },
  { short: "Cum", date: "18" },
  { short: "Cmt", date: "19" },
  { short: "Paz", date: "20" },
] as const;
export const TODAY_INDEX = 2;

const day: ShiftCode[] = ["S", "S", "S", "S", "S", "T", "T"];
const evening: ShiftCode[] = ["A", "A", "A", "A", "A", "A", "T"];
export const SCHEDULE: Record<string, ShiftCode[]> = {
  e1: day,
  e2: ["S", "S", "S", "S", "S", "S", "T"],
  e3: day,
  e4: day,
  e5: day,
  e6: ["S", "S", "S", "G", "G", "T", "T"],
  e7: ["I", "I", "I", "S", "S", "T", "T"],
  e8: day,
  e9: day,
  e10: ["S", "S", "S", "S", "S", "S", "T"],
  e11: day,
  e12: evening,
  e13: evening,
  e14: ["S", "S", "S", "S", "I", "T", "T"],
};

export interface ReportData {
  bars: { label: string; onTime: number; late: number; absent: number }[];
  attendanceRate: string;
  lateTotal: string;
  overtimeTotal: string;
  breakOverruns: number;
  lateList: { name: string; times: number; total: string }[];
  overtimeList: { name: string; total: string }[];
}

export const REPORTS: Record<"hafta" | "ay", ReportData> = {
  hafta: {
    bars: [
      { label: "Pzt", onTime: 12, late: 1, absent: 0 },
      { label: "Sal", onTime: 11, late: 2, absent: 0 },
      { label: "Çar", onTime: 10, late: 2, absent: 1 },
    ],
    attendanceRate: "%97",
    lateTotal: "1 sa 24 dk",
    overtimeTotal: "6 sa 30 dk",
    breakOverruns: 3,
    lateList: [
      { name: "Ali Çelik", times: 2, total: "41 dk" },
      { name: "Emre Arslan", times: 2, total: "24 dk" },
      { name: "Mehmet Demir", times: 1, total: "19 dk" },
    ],
    overtimeList: [
      { name: "Hakan Koç", total: "4 sa 30 dk" },
      { name: "Ayşe Yılmaz", total: "2 sa" },
    ],
  },
  ay: {
    bars: [
      { label: "1. hafta", onTime: 58, late: 5, absent: 2 },
      { label: "2. hafta", onTime: 61, late: 3, absent: 1 },
      { label: "3. hafta", onTime: 33, late: 5, absent: 1 },
    ],
    attendanceRate: "%96",
    lateTotal: "4 sa 52 dk",
    overtimeTotal: "21 sa",
    breakOverruns: 11,
    lateList: [
      { name: "Ali Çelik", times: 5, total: "1 sa 48 dk" },
      { name: "Emre Arslan", times: 4, total: "52 dk" },
      { name: "Burak Aydın", times: 2, total: "37 dk" },
    ],
    overtimeList: [
      { name: "Hakan Koç", total: "11 sa" },
      { name: "Ayşe Yılmaz", total: "6 sa 30 dk" },
      { name: "Oğuz Polat", total: "3 sa 30 dk" },
    ],
  },
};

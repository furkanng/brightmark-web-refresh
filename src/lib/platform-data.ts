// Sample content for the super admin design. Replace with the real API once it is wired up.

export type CompanyStatus = "aktif" | "deneme" | "tolerans" | "salt-okunur";

export interface Company {
  id: string;
  name: string;
  city: string;
  plan: string;
  employees: number;
  status: CompanyStatus;
  note: string;
  admin: string;
  phone: string;
  joined: string;
}

export const COMPANIES: Company[] = [
  { id: "c1", name: "Atlas Ambalaj", city: "Bursa", plan: "Standart", employees: 14, status: "deneme", note: "Deneme 9 gün sonra bitiyor", admin: "Furkan G.", phone: "+90 537 333 34 34", joined: "11 Aralık 2026" },
  { id: "c2", name: "Kordon Kahve", city: "İzmir", plan: "Başlangıç", employees: 8, status: "aktif", note: "Yenileme 4 Ocak", admin: "Deniz Ergin", phone: "+90 532 610 47 29", joined: "4 Ekim 2026" },
  { id: "c3", name: "Yıldırım Metal", city: "Kocaeli", plan: "Profesyonel", employees: 72, status: "aktif", note: "Yenileme 19 Aralık", admin: "Sibel Yıldırım", phone: "+90 533 285 90 16", joined: "19 Eylül 2026" },
  { id: "c4", name: "Mavi Tekstil", city: "Denizli", plan: "Standart", employees: 27, status: "tolerans", note: "Ödeme 3 gündür bekleniyor", admin: "Tolga Aker", phone: "+90 544 719 03 58", joined: "2 Kasım 2026" },
  { id: "c5", name: "Güneş Fırın", city: "Ankara", plan: "Başlangıç", employees: 6, status: "deneme", note: "Deneme 2 gün sonra bitiyor", admin: "Nur Güneş", phone: "+90 505 438 26 74", joined: "4 Aralık 2026" },
  { id: "c6", name: "Bora Lojistik", city: "Mersin", plan: "Kurumsal", employees: 188, status: "aktif", note: "Yenileme 28 Aralık", admin: "Bora Tekin", phone: "+90 530 902 55 41", joined: "28 Ağustos 2026" },
  { id: "c7", name: "Lale Eczanesi", city: "Eskişehir", plan: "Başlangıç", employees: 5, status: "salt-okunur", note: "Deneme bitti, ödeme yapılmadı", admin: "Lale Öner", phone: "+90 541 367 81 20", joined: "12 Kasım 2026" },
  { id: "c8", name: "Ada Mobilya", city: "Kayseri", plan: "Standart", employees: 22, status: "aktif", note: "Yenileme 9 Ocak", admin: "Kaan Ada", phone: "+90 546 150 68 93", joined: "9 Ekim 2026" },
];

export interface Order {
  id: string;
  company: string;
  description: string;
  amount: number;
  date: string;
  invoiced: boolean;
}

export const ORDERS: Order[] = [
  { id: "NV-20418", company: "Yıldırım Metal", description: "Profesyonel · aylık", amount: 1299, date: "15 Aralık", invoiced: false },
  { id: "NV-20415", company: "Kordon Kahve", description: "Başlangıç · aylık", amount: 299, date: "14 Aralık", invoiced: false },
  { id: "NV-20409", company: "Ada Mobilya", description: "Standart · aylık + Yenilenen QR", amount: 748, date: "12 Aralık", invoiced: false },
  { id: "NV-20391", company: "Bora Lojistik", description: "Kurumsal · yıllık", amount: 24990, date: "8 Aralık", invoiced: true },
  { id: "NV-20377", company: "Mavi Tekstil", description: "Standart · aylık", amount: 599, date: "2 Aralık", invoiced: true },
];

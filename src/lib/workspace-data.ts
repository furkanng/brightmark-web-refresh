/** UI-only fixtures. No payroll, legal or payment calculation is performed here. */
export type RecordState =
  "Bekliyor" | "Onaylandı" | "Reddedildi" | "Tamamlandı" | "Aktif" | "Taslak" | "Okundu";
export interface FieldSpec {
  key: string;
  label: string;
  type?: "date" | "number" | "email" | "textarea" | "select";
  options?: string[];
  optional?: boolean;
}
export interface TabSpec {
  key: string;
  title: string;
  description: string;
  fields: FieldSpec[];
  samples: string[][];
  create?: string | undefined;
  decision?: boolean;
  complete?: string;
  readonly?: boolean;
  initial?: RecordState;
  attachment?: boolean;
}
export interface SectionSpec {
  key: string;
  title: string;
  description: string;
  tabs: TabSpec[];
}
export interface WorkspaceRecord {
  id: string;
  section: string;
  tab: string;
  values: Record<string, string>;
  state: RecordState;
  archived: boolean;
  history: string[];
  replies: string[];
  attachment: string;
}
const f = (
  key: string,
  label: string,
  type?: FieldSpec["type"],
  options?: string[],
): FieldSpec => ({ key, label, ...(type ? { type } : {}), ...(options ? { options } : {}) });
const person = f("name", "Çalışan", "select", [
  "Ayşe Yılmaz",
  "Mehmet Demir",
  "Zeynep Kaya",
  "Ali Çelik",
  "Elif Şahin",
  "Fatma Öztürk",
]);
const name = f("name", "Ad");
const note = f("note", "Açıklama", "textarea");
const date = f("date", "Tarih", "date");
const amount = f("amount", "Tutar (₺)", "number");
const title = f("title", "Konu");
const company = f("company", "Firma", "select", [
  "Atlas Ambalaj",
  "Kordon Kahve",
  "Yıldırım Metal",
  "Mavi Tekstil",
]);
function tab(
  key: string,
  title: string,
  description: string,
  fields: FieldSpec[],
  samples: string[][],
  extra: Partial<TabSpec> = {},
): TabSpec {
  return { key, title, description, fields, samples, create: "Yeni kayıt", ...extra };
}
export const SECTIONS: SectionSpec[] = [
  {
    key: "izinler",
    title: "İzinler",
    description: "Talepler, izin bakiyeleri ve izin türleri bir arada.",
    tabs: [
      tab(
        "talepler",
        "İzin talepleri",
        "Bir talebi açın; tarihlerini inceleyin ve kararınızı verin.",
        [
          person,
          f("type", "İzin türü", "select", ["Yıllık izin", "Mazeret izni", "Sağlık izni"]),
          f("start", "Başlangıç", "date"),
          f("end", "Bitiş", "date"),
          note,
        ],
        [
          ["Fatma Öztürk", "Yıllık izin", "2026-12-17", "2026-12-18", "Aile ziyareti"],
          ["Mehmet Demir", "Mazeret izni", "2026-12-21", "2026-12-21", "Resmi işlem"],
        ],
        { create: "İzin talebi ekle", decision: true, attachment: true },
      ),
      tab(
        "bakiyeler",
        "Bakiyeler",
        "Örnek izin haklarını inceleyin; düzenleme yalnızca bu gösterimi değiştirir.",
        [
          person,
          f("entitled", "Hak edilen gün", "number"),
          f("used", "Kullanılan gün", "number"),
          note,
        ],
        [
          ["Ayşe Yılmaz", "20", "8", "2026 izin bakiyesi"],
          ["Fatma Öztürk", "20", "11", "2026 izin bakiyesi"],
        ],
        { initial: "Aktif" },
      ),
      tab(
        "turler",
        "İzin türleri",
        "Ücretli ve ücretsiz izin türlerini tanımlayın.",
        [
          name,
          f("paid", "Ücret durumu", "select", ["Ücretli", "Ücretsiz"]),
          f("document", "Belge", "select", ["Gerekli", "İsteğe bağlı"]),
          note,
        ],
        [
          ["Yıllık izin", "Ücretli", "İsteğe bağlı", "Yıllık haklardan kullanılır"],
          ["Sağlık izni", "Ücretli", "Gerekli", "Rapor eklenir"],
        ],
        { initial: "Aktif" },
      ),
    ],
  },
  {
    key: "molalar",
    title: "Molalar",
    description: "Mola süreleri, aşım kayıtları ve ekip kuralları.",
    tabs: [
      tab(
        "oturumlar",
        "Mola kayıtları",
        "Gün içindeki mola başlangıç ve bitişlerini inceleyin.",
        [person, date, f("duration", "Süre (dakika)", "number"), note],
        [
          ["Zeynep Kaya", "2026-12-16", "45", "Yemek molası"],
          ["Ayşe Yılmaz", "2026-12-16", "30", "Yemek molası"],
        ],
        { readonly: true, initial: "Tamamlandı" },
      ),
      tab(
        "asimlar",
        "Aşımlar",
        "Aşımlara açıklama ekleyin ve incelemeyi tamamlayın.",
        [person, date, f("duration", "Aşım (dakika)", "number"), note],
        [
          ["Zeynep Kaya", "2026-12-16", "15", "Yemek molası aşıldı"],
          ["Ali Çelik", "2026-12-15", "10", "Depo iş yoğunluğu"],
        ],
        { decision: true, create: undefined },
      ),
      tab(
        "kurallar",
        "Mola kuralları",
        "Departmana göre mola süresi tanımlayın.",
        [
          name,
          f("minutes", "İzin verilen dakika", "number"),
          f("department", "Departman", "select", ["Tüm ekip", "Üretim", "Depo", "Ofis"]),
          note,
        ],
        [
          ["Yemek molası", "30", "Tüm ekip", "Günde bir kez"],
          ["Kısa mola", "15", "Üretim", "Vardiya içinde"],
        ],
        { initial: "Aktif" },
      ),
      tab(
        "istisnalar",
        "İstisnalar",
        "Gerekçeli mola istisnalarını kaydedin.",
        [person, date, f("minutes", "İstisna (dakika)", "number"), note],
        [["Ali Çelik", "2026-12-15", "10", "İş yoğunluğu nedeniyle ek süre"]],
        { decision: true },
      ),
      tab(
        "uyarilar",
        "Uyarılar",
        "Tekrarlanan aşımları ve verilen uyarıları inceleyin.",
        [person, date, title, note],
        [["Zeynep Kaya", "2026-12-16", "Mola süresi hatırlatması", "Bu hafta ikinci aşım"]],
        { complete: "İncelemeyi tamamla" },
      ),
    ],
  },
  {
    key: "bordro",
    title: "Bordro",
    description:
      "Dönemler, örnek bordrolar ve ücret bilgileri. Tutarlar hesaplanmış gerçek bordro değildir.",
    tabs: [
      tab(
        "donemler",
        "Dönemler",
        "Bir dönemi inceleyin, onaylayın ve örnek yayın durumunu değiştirin.",
        [name, f("start", "Başlangıç", "date"), f("end", "Bitiş", "date"), note],
        [
          ["Aralık 2026", "2026-12-01", "2026-12-31", "14 çalışan · örnek hazırlık"],
          ["Kasım 2026", "2026-11-01", "2026-11-30", "Örnek dönem"],
        ],
        { decision: true, complete: "Örnek bordroyu yayınla", initial: "Taslak" },
      ),
      tab(
        "bordrolar",
        "Bordrolar",
        "Tutarlar tasarım örneğidir; vergi ve kesinti hesabı yapılmaz.",
        [
          person,
          f("period", "Dönem"),
          f("gross", "Örnek brüt (₺)", "number"),
          f("net", "Örnek net (₺)", "number"),
          note,
        ],
        [
          ["Ayşe Yılmaz", "Aralık 2026", "45000", "36000", "Tasarım için örnek tutarlar"],
          ["Mehmet Demir", "Aralık 2026", "36000", "29000", "Tasarım için örnek tutarlar"],
        ],
        { readonly: true, initial: "Taslak" },
      ),
      tab(
        "ucretler",
        "Ücretler",
        "Çalışan ücret bilgilerini örnek olarak düzenleyin.",
        [
          person,
          f("gross", "Brüt ücret (₺)", "number"),
          f("type", "Ücret türü", "select", ["Aylık", "Günlük", "Saatlik"]),
          date,
        ],
        [
          ["Ayşe Yılmaz", "45000", "Aylık", "2026-12-01"],
          ["Mehmet Demir", "36000", "Aylık", "2026-12-01"],
        ],
        { initial: "Aktif" },
      ),
      tab(
        "ek-odemeler",
        "Ek ödemeler",
        "Prim, ek ödeme ve açıklamalar.",
        [
          person,
          f("type", "Ödeme türü", "select", ["Prim", "Yol", "Yemek", "Diğer"]),
          amount,
          note,
        ],
        [["Ayşe Yılmaz", "Prim", "1500", "Aralık başarı primi"]],
        { decision: true },
      ),
      tab(
        "parametreler",
        "Parametreler",
        "Yalnızca örnek ayarlar; mevzuata uygunluk veya hesap doğruluğu iddiası değildir.",
        [name, f("value", "Değer"), note],
        [
          ["Hesap dönemi", "2026", "Gerçek hesaplamalar Laravel içinde korunacak"],
          ["Para birimi", "TRY", "Türk lirası"],
        ],
        { initial: "Aktif" },
      ),
    ],
  },
  {
    key: "belgeler",
    title: "Belgeler",
    description: "Çalışan belgeleri, eksikler ve belge türleri.",
    tabs: [
      tab(
        "liste",
        "Belgeler",
        "Belge adı ekleyin, inceleyin ve durumunu değiştirin. Dosya sunucuya yüklenmez.",
        [
          person,
          f("type", "Belge türü", "select", ["Sağlık raporu", "İş sözleşmesi", "Eğitim belgesi"]),
          f("expiry", "Geçerlilik tarihi", "date"),
          note,
        ],
        [
          ["Ayşe Yılmaz", "Eğitim belgesi", "2027-06-01", "İş güvenliği eğitimi"],
          ["Mehmet Demir", "Sağlık raporu", "2027-01-31", "İnceleme bekliyor"],
        ],
        { decision: true, attachment: true, create: "Belge ekle" },
      ),
      tab(
        "eksikler",
        "Eksik belgeler",
        "Eksik belge takibini tamamlayın; gerçek hatırlatma gönderilmez.",
        [person, f("type", "Eksik belge"), date, note],
        [["Ali Çelik", "Sağlık raporu", "2026-12-20", "İşe giriş belgesi bekleniyor"]],
        { complete: "Eksik tamamlandı", create: undefined },
      ),
      tab(
        "turler",
        "Belge türleri",
        "Zorunlu belgeler ve geçerlilik bilgileri.",
        [
          name,
          f("required", "Zorunluluk", "select", ["Zorunlu", "İsteğe bağlı"]),
          f("months", "Geçerlilik (ay)", "number"),
          note,
        ],
        [
          ["Sağlık raporu", "Zorunlu", "12", "Örnek kural"],
          ["İş sözleşmesi", "Zorunlu", "0", "Süre sınırı yok"],
        ],
        { initial: "Aktif" },
      ),
    ],
  },
  {
    key: "mesailer",
    title: "Mesai ve telafi",
    description: "Fazla mesai talepleri, telafi süreleri ve düzeltmeler.",
    tabs: [
      tab(
        "mesai",
        "Fazla mesai",
        "Planlanan ek çalışma için karar verin.",
        [person, date, f("minutes", "Süre (dakika)", "number"), note],
        [
          ["Ayşe Yılmaz", "2026-12-17", "120", "Acil sipariş hazırlığı"],
          ["Ali Çelik", "2026-12-16", "60", "Sevkiyat hazırlığı"],
        ],
        { decision: true },
      ),
      tab(
        "telafi",
        "Telafi defteri",
        "Telafi sürelerini örnek kayıtlarla takip edin.",
        [
          person,
          f("minutes", "Süre (dakika)", "number"),
          f("kind", "İşlem", "select", ["Hak kazanma", "Kullanım"]),
          note,
        ],
        [
          ["Ayşe Yılmaz", "120", "Hak kazanma", "Onaylı ek çalışma"],
          ["Ali Çelik", "60", "Kullanım", "Örnek kullanım"],
        ],
        { initial: "Tamamlandı" },
      ),
      tab(
        "duzeltmeler",
        "Düzeltmeler",
        "Gerekçeli giriş-çıkış düzeltmelerini inceleyin.",
        [person, date, f("time", "Düzeltilen saat"), note],
        [["Mehmet Demir", "2026-12-15", "08:00", "Unutulan giriş kaydı"]],
        { decision: true },
      ),
      tab(
        "sayaclar",
        "Sayaçlar",
        "Örnek dönem toplamları; gerçek hesaplama yapılmaz.",
        [
          person,
          f("worked", "Çalışma (saat)", "number"),
          f("overtime", "Mesai (saat)", "number"),
          note,
        ],
        [
          ["Ayşe Yılmaz", "120", "4", "Aralık örnek toplamı"],
          ["Ali Çelik", "116", "2", "Aralık örnek toplamı"],
        ],
        { readonly: true, initial: "Tamamlandı" },
      ),
    ],
  },
  {
    key: "ekip-yonetimi",
    title: "Ekip düzeni",
    description: "Departmanlar, yetkiler, kullanıcılar ve çalışan aktarımı.",
    tabs: [
      tab(
        "departmanlar",
        "Departmanlar",
        "Ekibinizin çalışma grupları.",
        [name, f("manager", "Sorumlu"), note],
        [
          ["Üretim", "Ayşe Yılmaz", "Üretim hatları"],
          ["Depo", "Ali Çelik", "Depolama ve sevkiyat"],
          ["Ofis", "Selin Doğan", "Yönetim ve muhasebe"],
        ],
        { initial: "Aktif" },
      ),
      tab(
        "roller",
        "Yetkiler",
        "Örnek yetki tanımları gerçek erişim güvenliği sağlamaz.",
        [
          name,
          f("scope", "İzinler", "select", ["Görüntüleme", "Görüntüleme ve onay", "Tam yönetim"]),
          note,
        ],
        [
          ["İK Sorumlusu", "Görüntüleme ve onay", "Çalışanlar ve izinler"],
          ["Muhasebe", "Görüntüleme", "Bordro ve raporlar"],
        ],
        { initial: "Aktif" },
      ),
      tab(
        "kullanicilar",
        "Panel kullanıcıları",
        "Paneli kullanacak örnek hesapları tanımlayın.",
        [
          name,
          f("phone", "Telefon"),
          f("role", "Yetki", "select", ["Yönetici", "İK Sorumlusu", "Muhasebe"]),
          note,
        ],
        [
          ["Selin Doğan", "0530 826 53 19", "İK Sorumlusu", "İzin ve çalışan işlemleri"],
          ["Elif Şahin", "0533 904 61 28", "Muhasebe", "Raporları görüntüler"],
        ],
        { initial: "Aktif" },
      ),
      tab(
        "aktarim",
        "Çalışan aktarımı",
        "Aktarım işini örnek olarak oluşturun. Gerçek dosya içeriği okunmaz veya yüklenmez.",
        [name, f("count", "Çalışan sayısı", "number"), note],
        [["Aralık çalışan listesi", "14", "Örnek aktarım tamamlandı"]],
        { attachment: true, complete: "Örnek aktarımı tamamla" },
      ),
      tab(
        "arsiv",
        "İşten ayrılanlar",
        "İşten ayrılanların örnek kayıtları.",
        [name, date, note],
        [["Can Örnek", "2026-11-30", "Kayıtları korunuyor"]],
        { initial: "Tamamlandı" },
      ),
    ],
  },
  {
    key: "ekranlar",
    title: "Ekranlar ve cihazlar",
    description: "Giriş noktası ekranları, eşleştirme ve bağlantı durumu.",
    tabs: [
      tab(
        "ekranlar",
        "Ekranlar",
        "Yeni bir ekran ekleyin veya mevcut ekranı eşleştirin.",
        [
          name,
          f("point", "QR noktası", "select", ["Ana Giriş", "Depo Kapısı", "Arka Kapı"]),
          f("mode", "Gösterim", "select", ["Yenilenen QR", "Kiosk"]),
        ],
        [
          ["Ana giriş tableti", "Ana Giriş", "Yenilenen QR"],
          ["Depo ekranı", "Depo Kapısı", "Kiosk"],
        ],
        { complete: "Ekranı eşleştir", initial: "Bekliyor" },
      ),
      tab(
        "cihazlar",
        "Telefonlar",
        "Örnek bağlı telefonlar; sonlandırma gerçek bir oturumu kapatmaz.",
        [person, f("device", "Cihaz"), date, note],
        [
          ["Ayşe Yılmaz", "iPhone 14", "2026-12-16", "Son bağlantı 14:10"],
          ["Mehmet Demir", "Samsung A54", "2026-12-16", "Son bağlantı 13:55"],
        ],
        { create: undefined, complete: "Örnek bağlantıyı sonlandır", initial: "Aktif" },
      ),
      tab(
        "gecmis",
        "Bağlantı geçmişi",
        "Ekranların bağlantı hareketleri.",
        [name, date, note],
        [
          ["Depo ekranı", "2026-12-16", "13:48 · Bağlantı kesildi"],
          ["Ana giriş tableti", "2026-12-16", "07:30 · Bağlandı"],
        ],
        { readonly: true, initial: "Tamamlandı" },
      ),
    ],
  },
  {
    key: "abonelik",
    title: "Abonelik",
    description: "Paket, örnek ödeme, faturalar ve paket değişiklikleri.",
    tabs: [
      tab(
        "paket",
        "Paketim",
        "Örnek paket değişikliği oluşturun. Hiçbir ücret tahsil edilmez.",
        [
          f("plan", "Paket", "select", ["Başlangıç", "Standart", "Profesyonel", "Kurumsal"]),
          f("period", "Ödeme dönemi", "select", ["Aylık", "Yıllık"]),
          note,
        ],
        [["Standart", "Aylık", "14 / 30 çalışan · deneme"]],
        { initial: "Aktif", create: "Paket değişikliği ekle" },
      ),
      tab(
        "odemeler",
        "Ödemeler",
        "Gerçek kart bilgisi girmeyin; bu ekran yalnızca örnek işlem oluşturur.",
        [title, amount, date, note],
        [["Standart aylık", "599", "2026-12-01", "Örnek ödeme"]],
        { complete: "Örnek ödemeyi tamamla", create: "Örnek ödeme ekle" },
      ),
      tab(
        "faturalar",
        "Faturalar",
        "Örnek fatura bilgileri; gerçek fatura oluşturulmaz.",
        [f("number", "Fatura numarası"), amount, date, note],
        [["NV-DEMO-001", "599", "2026-12-01", "Standart aylık · KDV hariç"]],
        { readonly: true, initial: "Tamamlandı" },
      ),
      tab(
        "degisiklikler",
        "Paket değişiklikleri",
        "Planlanan değişiklikleri inceleyin.",
        [f("plan", "Yeni paket", "select", ["Standart", "Profesyonel", "Kurumsal"]), date, note],
        [["Profesyonel", "2027-01-01", "Örnek yükseltme talebi"]],
        { decision: true },
      ),
    ],
  },
  {
    key: "destek",
    title: "Destek",
    description: "Örnek destek talepleri ve yanıtlar; mesajlar dışarı gönderilmez.",
    tabs: [
      tab(
        "talepler",
        "Destek talepleri",
        "Bir talep açın, açıklama ve yanıt ekleyin.",
        [title, f("priority", "Öncelik", "select", ["Normal", "Yüksek"]), note],
        [
          ["Depo ekranı bağlantısı", "Yüksek", "Ekran öğleden beri çevrimdışı"],
          ["Rapor hakkında soru", "Normal", "Aylık devam raporu nasıl alınır?"],
        ],
        { create: "Destek talebi aç", complete: "Talebi kapat", attachment: true },
      ),
    ],
  },
  {
    key: "kvkk",
    title: "Veri ve gizlilik",
    description:
      "Aydınlatma, talepler ve saklama süreçlerinin örnek ekranları; hukuki metinler taslaktır.",
    tabs: [
      tab(
        "talepler",
        "Başvurular",
        "Veri taleplerini inceleyin; örnek yanıt ekleyin.",
        [
          person,
          f("type", "Talep türü", "select", ["Bilgi alma", "Düzeltme", "Silme"]),
          date,
          note,
        ],
        [["Mehmet Demir", "Bilgi alma", "2026-12-16", "Kendi kayıtlarını görmek istiyor"]],
        { complete: "Başvuruyu tamamla" },
      ),
      tab(
        "aydinlatma",
        "Aydınlatma",
        "Hukuki onay gerektiren örnek metin sürümleri.",
        [name, f("version", "Sürüm"), note],
        [
          [
            "Çalışan aydınlatma metni",
            "1.0",
            "Tasarım örneğidir; yayına hazır hukuki metin değildir",
          ],
        ],
        { initial: "Taslak" },
      ),
      tab(
        "sozlesmeler",
        "Sözleşmeler",
        "Örnek sözleşme kayıtları.",
        [name, date, note],
        [["Veri işleme sözleşmesi", "2026-12-11", "Gerçek sözleşme aktarım sırasında eklenecek"]],
        { attachment: true, initial: "Taslak" },
      ),
      tab(
        "silme",
        "Silme talepleri",
        "Örnek kararlar kaydedilir; hiçbir gerçek çalışan verisi silinmez.",
        [person, date, note],
        [["Ali Çelik", "2026-12-16", "Örnek hesap kapatma başvurusu"]],
        { decision: true },
      ),
      tab(
        "saklama",
        "Saklama kuralları",
        "Saklama politikası değerleri kullanıcı tarafından gerçek sistemde doğrulanmalıdır.",
        [name, f("days", "Süre (gün)", "number"), note],
        [["Örnek saklama kuralı", "365", "Gerçek süre değildir; hukuki değerlendirme gerektirir"]],
        { initial: "Taslak" },
      ),
      tab(
        "envanter",
        "İşleme envanteri",
        "Veri kategorileri ve amaçları.",
        [name, f("purpose", "Amaç"), note],
        [["Giriş-çıkış kayıtları", "Devam takibi", "Örnek envanter kaydı"]],
        { initial: "Taslak" },
      ),
      tab(
        "kapatma",
        "Firma kapatma",
        "Örnek firma kapatma talebi; gerçek firma kapatılmaz.",
        [name, date, note],
        [["Atlas Ambalaj", "2026-12-31", "Örnek talep, gerçek etkisi yok"]],
        { decision: true },
      ),
    ],
  },
  {
    key: "entegrasyonlar",
    title: "Entegrasyonlar",
    description: "ERP bağlantı ayarlarının tasarımı; hiçbir harici sisteme bağlanılmaz.",
    tabs: [
      tab(
        "baglantilar",
        "Bağlantılar",
        "Gizli anahtar girmeyin; yalnızca örnek bağlantı adı ve adresi kullanın.",
        [
          name,
          f("system", "Sistem", "select", ["Logo", "Mikro", "Diğer"]),
          f("address", "Örnek adres"),
          note,
        ],
        [["Muhasebe bağlantısı", "Logo", "https://example.com", "Henüz gerçek bağlantı yok"]],
        { initial: "Taslak" },
      ),
      tab(
        "aktarimlar",
        "Aktarım geçmişi",
        "Örnek aktarım sonuçlarını inceleyin.",
        [name, date, note],
        [["Kasım bordro aktarımı", "2026-12-01", "14 örnek kayıt"]],
        { complete: "Örnek aktarımı tamamla" },
      ),
    ],
  },
  {
    key: "islem-kayitlari",
    title: "İşlem kayıtları",
    description: "Bu gösterimde yaptığınız işlemler ve örnek geçmiş kayıtları.",
    tabs: [
      tab(
        "gecmis",
        "İşlem geçmişi",
        "Kayıtları arayın ve ayrıntılarını inceleyin.",
        [name, date, note],
        [
          ["Furkan", "2026-12-16", "Çalışan kaydı düzenlendi"],
          ["Selin Doğan", "2026-12-15", "İzin talebi onaylandı"],
        ],
        { readonly: true, initial: "Tamamlandı" },
      ),
    ],
  },
  {
    key: "bildirimler",
    title: "Bildirimler",
    description: "Örnek bildirimlerinizi okuyun ve tercihlerinizi düzenleyin.",
    tabs: [
      tab(
        "liste",
        "Bildirimler",
        "Bir bildirimi açarak okundu olarak işaretleyin.",
        [title, date, note],
        [
          ["Depo ekranı çevrimdışı", "2026-12-16", "Ekranın internetini kontrol edin"],
          ["Yeni izin talebi", "2026-12-16", "Fatma Öztürk · Yıllık izin"],
        ],
        { create: undefined, complete: "Okundu işaretle" },
      ),
      tab(
        "tercihler",
        "Tercihler",
        "Örnek bildirim tercihleri; gerçek e-posta veya SMS gönderilmez.",
        [
          name,
          f("channel", "Kanal", "select", ["Panel", "E-posta", "SMS"]),
          f("enabled", "Durum", "select", ["Açık", "Kapalı"]),
        ],
        [
          ["İzin talepleri", "Panel", "Açık"],
          ["Bağlantı uyarıları", "E-posta", "Kapalı"],
        ],
        { initial: "Aktif" },
      ),
    ],
  },
  {
    key: "admin-genel",
    title: "Genel bakış",
    description: "Platformun örnek günlük göstergeleri ve bekleyen işleri.",
    tabs: [
      tab(
        "ozet",
        "Platform özeti",
        "Örnek günlük göstergeler; canlı ölçüm değildir.",
        [name, f("value", "Değer"), note],
        [
          ["Aktif firma", "5", "8 örnek firmadan"],
          ["Denemedeki firma", "2", "Örnek firma listesi"],
          ["Destek talebi", "2", "Yanıt bekleyen örnek talepler"],
        ],
        { readonly: true, initial: "Tamamlandı" },
      ),
    ],
  },
  {
    key: "admin-destek",
    title: "Destek yönetimi",
    description: "Firmaların örnek destek taleplerini yanıtlayın.",
    tabs: [
      tab(
        "talepler",
        "Talepler",
        "Yanıtlar yalnızca bu örnekte saklanır.",
        [company, title, f("priority", "Öncelik", "select", ["Normal", "Yüksek"]), note],
        [
          ["Atlas Ambalaj", "Depo ekranı bağlantısı", "Yüksek", "Bağlantı desteği istiyor"],
          ["Kordon Kahve", "Paket hakkında soru", "Normal", "Paket yükseltme bilgisi"],
        ],
        { complete: "Talebi kapat", create: "Talep ekle" },
      ),
    ],
  },
  {
    key: "admin-faturalama",
    title: "Faturalama",
    description: "Kuponlar, iadeler ve planlanan abonelik değişiklikleri.",
    tabs: [
      tab(
        "kuponlar",
        "Kuponlar",
        "Örnek kupon tanımlayın; gerçek ödemelere uygulanmaz.",
        [
          f("code", "Kupon kodu"),
          f("discount", "İndirim (%)", "number"),
          f("expiry", "Son tarih", "date"),
          note,
        ],
        [["NOVAORNEK", "10", "2027-01-31", "Örnek kampanya"]],
        { initial: "Aktif", create: "Kupon ekle" },
      ),
      tab(
        "iadeler",
        "İadeler",
        "Örnek iade incelemesi; para iadesi yapılmaz.",
        [company, amount, date, note],
        [["Kordon Kahve", "299", "2026-12-15", "Örnek iade talebi"]],
        { decision: true },
      ),
      tab(
        "degisiklikler",
        "Planlanan değişiklikler",
        "Firma paket geçişlerini inceleyin.",
        [
          company,
          f("plan", "Yeni paket", "select", ["Standart", "Profesyonel", "Kurumsal"]),
          date,
          note,
        ],
        [["Atlas Ambalaj", "Profesyonel", "2027-01-01", "Örnek paket yükseltme"]],
        { decision: true },
      ),
      tab(
        "deneme",
        "Deneme ayarları",
        "Örnek deneme tanımları.",
        [name, f("days", "Gün", "number"), note],
        [["Standart deneme", "14", "Ürün dokümanındaki varsayılan"]],
        { initial: "Aktif" },
      ),
    ],
  },
  {
    key: "admin-platform",
    title: "Platform ayarları",
    description: "Yönetici hesapları, eklentiler, tatiller ve platform bilgileri.",
    tabs: [
      tab(
        "ayarlar",
        "Genel ayarlar",
        "Örnek platform ayarları.",
        [name, f("value", "Değer"), note],
        [
          ["Uygulama adı", "Nova PDKS", "Görünen ürün adı"],
          ["Destek durumu", "Açık", "Örnek ayar"],
        ],
        { initial: "Aktif" },
      ),
      tab(
        "yoneticiler",
        "Yöneticiler",
        "Gerçek erişim sağlamayan örnek yönetici kayıtları.",
        [
          name,
          f("phone", "Telefon"),
          f("role", "Yetki", "select", ["Süper admin", "Destek", "Finans"]),
          note,
        ],
        [
          ["Furkan", "0537 333 34 34", "Süper admin", "Örnek hesap"],
          ["Deniz Örnek", "0532 000 00 00", "Destek", "Örnek hesap"],
        ],
        { initial: "Aktif" },
      ),
      tab(
        "eklentiler",
        "Eklentiler",
        "Örnek modül tanımları ve durumları.",
        [name, f("enabled", "Durum", "select", ["Açık", "Kapalı", "Yakında"]), note],
        [
          ["Yenilenen QR", "Açık", "Tablet ekranı"],
          ["ERP", "Kapalı", "Örnek bağlantı"],
        ],
        { initial: "Aktif" },
      ),
      tab(
        "tatiller",
        "Resmi tatiller",
        "Tarih ekleyin ve örnek takvimini onaylayın.",
        [name, date, note],
        [
          ["Yılbaşı", "2027-01-01", "Tam gün"],
          ["Ulusal Egemenlik ve Çocuk Bayramı", "2027-04-23", "Tam gün"],
        ],
        { decision: true },
      ),
      tab(
        "kullanici-arama",
        "Kullanıcı arama",
        "Örnek kullanıcıları arayın ve bilgilerini inceleyin.",
        [name, company, f("phone", "Telefon")],
        [
          ["Selin Doğan", "Atlas Ambalaj", "0530 826 53 19"],
          ["Deniz Ergin", "Kordon Kahve", "0532 610 47 29"],
        ],
        { readonly: true, initial: "Aktif" },
      ),
    ],
  },
  {
    key: "admin-gizlilik",
    title: "Platform gizliliği",
    description: "Örnek sözleşmeler ve veri işleme envanteri.",
    tabs: [
      tab(
        "sozlesmeler",
        "Sözleşmeler",
        "Hukuki metin taslakları; gerçek metinler aktarım sırasında eklenecek.",
        [company, name, date, note],
        [["Atlas Ambalaj", "Veri işleme sözleşmesi", "2026-12-11", "Örnek sözleşme"]],
        { initial: "Taslak", attachment: true },
      ),
      tab(
        "alt-isleyenler",
        "Alt işleyenler",
        "Yalnızca tasarım kaydı; gerçek sağlayıcı veya uyumluluk iddiası değildir.",
        [name, f("purpose", "Hizmet"), note],
        [["Örnek sağlayıcı", "Örnek hizmet", "Gerçek hizmet listesi değildir"]],
        { initial: "Taslak" },
      ),
      tab(
        "envanter",
        "Envanter",
        "Platform veri kategorileri.",
        [name, f("purpose", "Amaç"), note],
        [["Firma bilgileri", "Hesap yönetimi", "Örnek kategori"]],
        { initial: "Taslak" },
      ),
    ],
  },
  {
    key: "admin-kayitlar",
    title: "Platform işlem kayıtları",
    description: "Platform işlemlerinin örnek geçmişi.",
    tabs: [
      tab(
        "gecmis",
        "Geçmiş",
        "Kayıtlar örnektir; gerçek güvenlik günlüğü değildir.",
        [name, date, note],
        [
          ["Furkan", "2026-12-16", "Paket fiyatı düzenlendi"],
          ["Deniz Örnek", "2026-12-15", "Destek talebi yanıtlandı"],
        ],
        { readonly: true, initial: "Tamamlandı" },
      ),
    ],
  },
  {
    key: "kayitlar",
    title: "Giriş-çıkış kayıtları",
    description: "Ham hareketler ve inceleme bekleyen okutmalar.",
    tabs: [
      tab(
        "hareketler",
        "Hareketler",
        "Örnek giriş, çıkış ve mola kayıtları; ilk kayıt değiştirilemez.",
        [person, date, f("type", "Hareket"), f("time", "Saat"), note],
        [
          ["Ayşe Yılmaz", "2026-12-16", "Giriş", "07:54", "Ana Giriş"],
          ["Zeynep Kaya", "2026-12-16", "Mola", "13:00", "Ana Giriş"],
        ],
        { readonly: true, initial: "Tamamlandı" },
      ),
      tab(
        "inceleme",
        "İnceleme",
        "Örnek şüpheli kayıtları inceleyin ve gerekçeli karar verin.",
        [person, date, f("time", "Saat"), note],
        [["Ali Çelik", "2026-12-16", "08:27", "Konum kontrolü örneği"]],
        { decision: true, create: undefined },
      ),
      tab(
        "eksik",
        "Eksik okutmalar",
        "Eksik kayıtların örnek düzeltmesini oluşturun.",
        [person, date, f("time", "Saat"), note],
        [["Burak Aydın", "2026-12-16", "08:00", "Unutulan giriş"]],
        { decision: true },
      ),
    ],
  },
  {
    key: "vardiya-tanimlari",
    title: "Vardiya tanımları",
    description: "Vardiya türleri ve dönem atamaları.",
    tabs: [
      tab(
        "turler",
        "Vardiya türleri",
        "Buradaki tanımlar örnektir; haftalık planın saat hesabını değiştirmez.",
        [
          name,
          f("startTime", "Başlangıç saati"),
          f("endTime", "Bitiş saati"),
          f("break", "Mola (dakika)", "number"),
        ],
        [
          ["Sabah", "08:00", "16:00", "30"],
          ["Akşam", "16:00", "00:00", "30"],
        ],
        { initial: "Aktif" },
      ),
      tab(
        "atamalar",
        "Atamalar",
        "Örnek dönem ataması; haftalık takvim ayrı düzenlenir.",
        [
          person,
          f("shift", "Vardiya", "select", ["Sabah", "Akşam", "Gece"]),
          f("start", "Başlangıç", "date"),
          f("end", "Bitiş", "date"),
        ],
        [["Ayşe Yılmaz", "Sabah", "2026-12-14", "2026-12-20"]],
        { initial: "Aktif" },
      ),
    ],
  },
  {
    key: "rapor-detay",
    title: "Rapor ayrıntıları",
    description: "Örnek devam, mesai, mola ve izin raporları.",
    tabs: [
      tab(
        "devam",
        "Devam",
        "Örnek dönem toplamları; canlı hesaplama değildir.",
        [
          person,
          f("days", "Devam (gün)", "number"),
          f("late", "Geç kalma (dakika)", "number"),
          note,
        ],
        [
          ["Ayşe Yılmaz", "15", "0", "Aralık örneği"],
          ["Ali Çelik", "14", "37", "Aralık örneği"],
        ],
        { readonly: true, initial: "Tamamlandı" },
      ),
      tab(
        "mesai",
        "Mesai",
        "Ek çalışma raporu.",
        [person, f("minutes", "Mesai (dakika)", "number"), note],
        [
          ["Ayşe Yılmaz", "240", "Aralık örneği"],
          ["Ali Çelik", "120", "Aralık örneği"],
        ],
        { readonly: true, initial: "Tamamlandı" },
      ),
      tab(
        "mola",
        "Mola",
        "Mola aşım raporu.",
        [person, f("minutes", "Aşım (dakika)", "number"), note],
        [["Zeynep Kaya", "15", "Aralık örneği"]],
        { readonly: true, initial: "Tamamlandı" },
      ),
      tab(
        "izin",
        "İzin",
        "İzin kullanım raporu.",
        [person, f("days", "Kullanım (gün)", "number"), note],
        [["Fatma Öztürk", "11", "2026 örneği"]],
        { readonly: true, initial: "Tamamlandı" },
      ),
    ],
  },
];
export function getSection(key: string): SectionSpec {
  const section = SECTIONS.find((s) => s.key === key);
  if (!section) throw new Error("Bölüm bulunamadı");
  return section;
}
export function initialRecords(): WorkspaceRecord[] {
  return SECTIONS.flatMap((s) =>
    s.tabs.flatMap((t) =>
      t.samples.map((sample, i) => ({
        id: `${s.key}-${t.key}-${i}`,
        section: s.key,
        tab: t.key,
        values: Object.fromEntries(t.fields.map((field, j) => [field.key, sample[j] ?? ""])),
        state: t.initial ?? "Bekliyor",
        archived: false,
        history: ["16 Aralık 2026 · Örnek kayıt oluşturuldu"],
        replies: [],
        attachment: t.attachment && i === 0 ? "ornek-belge.txt" : "",
      })),
    ),
  );
}
export function validateValues(spec: TabSpec, values: Record<string, string>): string | null {
  for (const field of spec.fields) {
    const value = (values[field.key] ?? "").trim();
    if (!field.optional && !value) return `${field.label} alanını doldurun.`;
    if (value && field.type === "number" && (!Number.isFinite(Number(value)) || Number(value) < 0))
      return `${field.label} sıfır veya daha büyük olmalı.`;
    if (value && field.type === "select" && !field.options?.includes(value))
      return `${field.label} için listeden seçim yapın.`;
  }
  if (values["start"] && values["end"] && values["end"] < values["start"])
    return "Bitiş tarihi başlangıçtan önce olamaz.";
  if (values["discount"] && Number(values["discount"]) > 100) return "İndirim yüzde 100'ü aşamaz.";
  return null;
}
export function transitionRecord(
  record: WorkspaceRecord,
  state: RecordState,
  reason: string,
): WorkspaceRecord {
  return {
    ...record,
    state,
    history: [...record.history, `${state} · ${reason || "Örnek işlem"}`],
  };
}
export function csvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replaceAll('"', '""')}"`;
}

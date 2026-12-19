# Nova PDKS — Laravel'e aktarım rehberi

## Teslimin amacı

Bu proje, Nova PDKS'nin web ekranları ve kullanıcı etkileşimleri için çalıştırılabilir bir **tasarım referansıdır**. Mevcut Laravel projesinin yerine geçmez. Tanıtım sitesi, firma paneli, süper admin ve QR ekranı aynı uygulamadadır.

Kullanıcının seçimi: kaynak kodları indirip başka bir yapay zekâya verecek; o yapay zekâ aynı görünümü ve kullanımı mevcut Laravel projesine uyarlayacaktır. Buradan Laravel'e bağlantı kurulmamıştır. Lovable Cloud, gerçek kimlik doğrulama, gerçek ödeme ve mesaj gönderimi eklenmemiştir.

## Diğer yapay zekâya verilecek talimat

> Ekli Nova PDKS web tasarımını mevcut Laravel + Inertia + React projemize uyarla. Yeni tasarımın renklerini, logosunu, yazı tiplerini, düzenini, menü gruplarını, kartlarını, formlarını, filtrelerini ve ayrıntı pencerelerini koru. Laravel controller, model, service, middleware, route ve mevcut testlerdeki iş kurallarını koru. Kaynak tasarımdaki örnek verileri, gerçek Laravel controller props ve Inertia form işlemleriyle değiştir. TanStack router veya örnek context sağlayıcılarını Laravel'e taşıma; mevcut Inertia Link, router, usePage ve useForm yapılarına uyarla. Firma izolasyonu, yetki kontrolü, telefonla giriş, hesap seçimi, iki adımlı doğrulama, CSRF, kayıt bütünlüğü, QR imzalama, cihaz kilidi, bordro ve puantaj hesapları mevcut Laravel tarafında kalmalı. Örnek tutarları, örnek yasal metinleri veya örnek doğrulama kodlarını gerçek kural olarak kullanma. Mevcut özellikleri silme; daha ayrıntılı ekranları aynı tasarım diline uyarlamaya devam et. Her işlemden sonra mevcut Laravel testlerini ve tarayıcı akışlarını kontrol et.

## Kod haritası

| Bu projede | Laravel projesinde önerilen karşılık |
|---|---|
| `src/styles.css` | `resources/css/app.css` içindeki tasarım tokenları ve yardımcı stiller |
| `src/components/app-header.tsx`, `app-sidebar.tsx` | `resources/js/Layouts/AppLayout.tsx` ve ortak menü |
| `src/components/panel-ui.tsx`, `src/components/ui/*` | Ortak kart, düğme, form, durum etiketi, dialog ve sheet bileşenleri |
| `src/components/workspace-page.tsx` | Bölüm listeleri, arama, sekmeler, ekleme/düzenleme, ayrıntı ve karar arayüzleri |
| `src/lib/workspace-data.ts` | Alan ve örnek ekran tanımları; örnek kayıtlar gerçek controller props ile değiştirilir |
| `src/lib/workspace-store.tsx`, `panel-store.tsx`, `platform-store.tsx` | **Taşınmaz.** Bellekteki örnek işlemler mevcut Inertia istekleriyle değiştirilir |
| `src/routes/panel.*.tsx` | Mevcut `resources/js/Pages/*` firma ekranları |
| `src/routes/yonetim.*.tsx` | Mevcut `resources/js/Pages/Admin/*` ekranları; Laravel URL'leri `/admin/*` olarak korunabilir |
| `src/routes/index.tsx`, `ozellikler.tsx`, `fiyatlar.tsx` | Mevcut tanıtım Blade ekranlarının aynı görünümle uyarlanması |
| `src/components/demo-flow.tsx` | Yardımcı akışların görünümü; demo kodu ve simülasyon gerçek Laravel akışlarıyla değiştirilir |
| `src/routes/kiosk.tsx` | Mevcut kiosk ekranı; QR değeri ve yenileme gerçek imzalı sunucu verisiyle değiştirilir |
| `public/favicon.png` | Tarayıcı simgesi |
| `public/images/nova-logo.png` (teslim ZIP'inde) | Laravel `public/images` altında logo; tüm işaret kullanımları bu adrese çevrilir |

## Mevcut Laravel yapısı hakkında doğrulananlar

Gönderilen arşivin kaynakları incelendi; gizli ayar dosyası ve yerel veri kayıtları okunmadı veya aktarılmadı.

- Web ekranları Laravel içinden Inertia ile render ediliyor; örneğin `Attendance/Day`, `Attendance/Records`.
- Panel girişi telefon ve şifreyle, web oturumu üzerinden çalışıyor. Firma adı girişte zorunlu değil; kayıt sırasında istenebilir.
- Kaynak `/api/v1/auth/login` gibi uçlar çalışanların mobil akışı için tanımlı; bunları yönetici web girişi yerine kullanmayın.
- Firma paneli ve admin ekranlarının yetki/firma izolasyonu mevcut middleware'lerde kalmalı.
- Kaynak CORS ayarını genişleterek veya panel güvenlik kontrollerini kaldırarak tasarım aktarımı yapmayın. Aynı Laravel uygulaması içinde Inertia ile uyarlamak yeterli.
- Kaynakta izin, mola, bordro, belgeler, telafi, ekran cihazları, abonelik, destek, KVKK ve işlem kayıtları bulunuyor. Bu özellikleri tasarım aktarımında koruyun.

## Örnek işlemler nasıl çalışır?

- Kayıt ekleme ve düzenleme, seçilen kaydın durumunu değiştirme, gerekçeli ret, arşivleme ve arşivden çıkarma ortak örnek durum üzerinde çalışır.
- Yeni bölüm talepleri Onaylar ekranındaki “Diğer bölüm talepleri” listesinde görünür; oradaki karar ilgili bölümde de görünür.
- Çalışan ve firma ekleme/düzenleme kendi örnek listelerini değiştirir. Yeni çalışanın haftalık planı oluşturulur.
- Bildirimler okundu olarak işaretlenince üst menüdeki sayaç değişir.
- Paket fiyatı düzenlemeleri tanıtım fiyat ekranına yansır.
- CSV indirme görünür filtre sonuçlarını indirir; belge indirme gerçek yüklenen dosyayı değil, açıkça etiketlenmiş örnek metni indirir.
- Dosya seçimi yalnızca dosya adını gösterir. İçerik okunmaz, sunucuya yüklenmez veya kalıcı saklanmaz.
- Ekranlar arasında geçişte ortak örnek durum korunur. Tam sayfa yenilemede bütün değişiklikler sıfırlanır.
- QR yazdırma yalnızca seçilen noktanın kodunu gösterir. QR ekranı seçilen noktanın adını kullanır; internetsiz durumda kod gizlenir.
- Şifre yenileme, doğrulama, davet, iletişim ve veri talebi ekranları **önizlemedir**. Gerçek hesap, SMS, e-posta, talep veya silme işlemi oluşturmaz.

## Gerçek sistemde değiştirilmesi gerekenler

1. Örnek context ve veri dizileri yerine mevcut Laravel props, pagination, validation errors ve izin kontrollerini bağlayın.
2. Ekleme/düzenleme/karar/arşiv işlemlerini mevcut Laravel route'larına gönderin. Başarı mesajı yalnızca sunucu işlemi başarılıysa gösterilsin.
3. Sayfada hangi işlemlerin yapılabileceği Laravel yetkilerinden gelsin. Düğmeleri gizlemek sunucu kontrolünün yerine geçmez.
4. Ödeme ve iade ekranlarını gerçek sağlayıcının mevcut akışına bağlayın. Demo ödeme tamamla düğmesi gerçek ödeme sonucu değildir.
5. Bordro ve puantaj tutarları mevcut Laravel servisleriyle hesaplansın; örnek brüt/net tutarları veya sayaçları formül kabul etmeyin.
6. QR kodlarını gerçek kimlik, nonce/imza ve süre sınırlarıyla üretin. `nova-pdks:*` demo değerlerini kullanmayın.
7. Dosya seçimlerini mevcut güvenli belge depolama, dosya türü ve erişim denetimleriyle değiştirin.
8. İletişim/destek formlarında gerçek kayıt ve mevcut bildirim teslimini bağlayın; demo önizlemeyi başarıyla gönderildi mesajına çevirmek tek başına yeterli değildir.
9. Yasal metin ve alt işleyen listesini firmanın gerçek, onaylı metinleriyle doldurun.
10. Gerçek iş kurallarıyla doğrulanmış tarih/süre/kesinti/izin hesaplarını koruyun. Bu tasarımdaki basitleştirilmiş örnekler hesap referansı değildir.

## Görsel kurallar

- Türkçe, kısa ve sade metinler.
- Beyaz/açık çalışma alanı; lacivert-mavi-camgöbeği marka renkleri.
- Outfit başlık, DM Sans gövde yazısı.
- Durumlar anlamlı tokenlarla: success, warning, danger-soft; aynı durum her ekranda aynı renkte.
- Günlük işler ilk sırada; ileri ayarlar Ayarlar içinde kartlarla bulunur.
- Bir kaydı açınca bilgi, karar ve işlem geçmişi aynı ayrıntı penceresindedir.
- Telefon ekranında tablolar kendi alanında yatay kayar; sayfanın tamamı taşmaz.

## Çalıştırma ve kontroller

Bu ZIP Laravel uygulaması değildir. React + TypeScript + TanStack Start tasarım projesidir. Bağımlılıklar ve çıktı klasörleri ZIP'e konulmamıştır.

```sh
bun install --frozen-lockfile
bun run dev
bun run test -- --maxWorkers=2
bun run build
```

Yerel Vite başlangıcı terminalde adresi bildirir. Paketler `package.json` ve `bun.lock` içinde sabitlenmiştir. Lovable'a özgü Vite yapılandırmasını, generated route tree'yi, `src/server.ts`, `src/start.ts` ve hata raporlama yardımcılarını Laravel'e kopyalamayın; bunlar bu önizlemenin çalışma ortamına aittir.

ZIP içinde CDN bağımlılığını kaldıran yerel logo kopyası da vardır. Web fontları Google Fonts üzerinden yüklenir; tamamen çevrimdışı kullanım için fontları ayrıca yerelleştirin.

## Gösterim sınırları

Atlas Ambalaj, diğer firmalar, çalışanlar, destek mesajları, bordro tutarları, belge adları ve işlem geçmişleri örnektir. Paketlerin başlangıç fiyatları ürün dokümanından alınmıştır; eklenti fiyatları tasarım örneğidir. Örnek güvenlik ekranları gerçek kimlik doğrulama sağlamaz. Kaynak projenin gerçek verileri ve gizli bilgileri bu teslimde yoktur.

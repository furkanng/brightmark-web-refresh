# Nova PDKS — Ekran envanteri

Bu envanter indirilecek web tasarımının sayfalarını ve alt ekranlarını listeler. Bütün etkileşimler örnektir; gerçek Laravel işlemleri değildir.

## Ana ve yardımcı ekranlar

- `/`
- `/davet`
- `/dogrulama`
- `/fiyatlar`
- `/giris`
- `/hesap`
- `/hesap-silme`
- `/iletisim`
- `/kiosk`
- `/kiosk-eslestir`
- `/ozellikler`
- `/panel`
- `/panel/`
- `/panel/abonelik`
- `/panel/ayarlar`
- `/panel/belgeler`
- `/panel/bildirimler`
- `/panel/bordro`
- `/panel/calisanlar`
- `/panel/destek`
- `/panel/ekip-yonetimi`
- `/panel/eklentiler`
- `/panel/ekranlar`
- `/panel/entegrasyonlar`
- `/panel/islem-kayitlari`
- `/panel/izinler`
- `/panel/kayitlar`
- `/panel/kurulum`
- `/panel/kvkk`
- `/panel/mesailer`
- `/panel/molalar`
- `/panel/onaylar`
- `/panel/puantaj`
- `/panel/qr-noktalari`
- `/panel/rapor-detay`
- `/panel/raporlar`
- `/panel/vardiya-tanimlari`
- `/panel/vardiyalar`
- `/sifre-yenile`
- `/yasal`
- `/yonetim`
- `/yonetim/`
- `/yonetim/destek`
- `/yonetim/faturalama`
- `/yonetim/genel`
- `/yonetim/gizlilik`
- `/yonetim/kayitlar`
- `/yonetim/odemeler`
- `/yonetim/paketler`
- `/yonetim/platform`

## Bölümlerin alt ekranları

| Bölüm | Alt ekranlar |
|---|---|
| İzinler | İzin talepleri · Bakiyeler · İzin türleri |
| Molalar | Mola kayıtları · Aşımlar · Mola kuralları · İstisnalar · Uyarılar |
| Bordro | Dönemler · Bordrolar · Ücretler · Ek ödemeler · Parametreler |
| Belgeler | Belgeler · Eksik belgeler · Belge türleri |
| Mesai ve telafi | Fazla mesai · Telafi defteri · Düzeltmeler · Sayaçlar |
| Ekip düzeni | Departmanlar · Yetkiler · Panel kullanıcıları · Çalışan aktarımı · İşten ayrılanlar |
| Ekranlar ve cihazlar | Ekranlar · Telefonlar · Bağlantı geçmişi |
| Abonelik | Paketim · Ödemeler · Faturalar · Paket değişiklikleri |
| Destek | Destek talepleri |
| Veri ve gizlilik | Başvurular · Aydınlatma · Sözleşmeler · Silme talepleri · Saklama kuralları · İşleme envanteri · Firma kapatma |
| Entegrasyonlar | Bağlantılar · Aktarım geçmişi |
| İşlem kayıtları | İşlem geçmişi |
| Bildirimler | Bildirimler · Tercihler |
| Genel bakış | Platform özeti |
| Destek yönetimi | Talepler |
| Faturalama | Kuponlar · İadeler · Planlanan değişiklikler · Deneme ayarları |
| Platform ayarları | Genel ayarlar · Yöneticiler · Eklentiler · Resmi tatiller · Kullanıcı arama |
| Platform gizliliği | Sözleşmeler · Alt işleyenler · Envanter |
| Platform işlem kayıtları | Geçmiş |
| Giriş-çıkış kayıtları | Hareketler · İnceleme · Eksik okutmalar |
| Vardiya tanımları | Vardiya türleri · Atamalar |
| Rapor ayrıntıları | Devam · Mesai · Mola · İzin |

## Ortak etkileşimler

- Liste, arama, durum filtresi, sekmeler ve sayfalama.
- Uygun bölümlerde kayıt ekleme ve bilgileri düzenleme.
- Ayrıntı penceresinde durum ve işlem geçmişi.
- Onay ve gerekçeli ret; örnek tamamlandı işaretleme.
- Arşivleme, arşivden çıkarma ve bildirim üzerinden geri alma.
- Destek/başvuru ayrıntısında örnek yanıt ekleme.
- Görünür sonuçları CSV indirme; örnek belge metni indirme.
- Dosya seçiminde yalnızca ad gösterme; gerçek yükleme yapılmaz.

## Özel ekranlar

- Bugün: devam kartları, bekleyen işler ve son hareketler.
- Puantaj: durum filtresi ve gerekçeli düzeltme.
- Çalışan: ekleme/düzenleme, davet önizlemesi, geçici şifre örneği, telefon kilidi örneği, pasife alma.
- Vardiya: haftalık hücre değişimi; tanım ve atama örnekleri ayrı ekranlarda.
- Rapor: dönem seçimi, grafikler ve ayrıntı CSV listeleri.
- QR: nokta ekleme, kod yenileme, seçilen noktanın yazdırılması ve kiosk.
- Süper admin: firma ekleme/düzenleme, deneme uzatma, paket fiyatı düzenleme ve fatura işaretleme.
- Hesap: profil ve güvenlik tercihleri örneği.
- Kurulum: üç adım ve tamamlandı işaretleme.
- Yardımcı akışlar: örnek giriş/kayıt, şifre yenileme, doğrulama, cihaz eşleştirme, davet, iletişim ve veri başvurusu önizlemesi.
- Yasal metinler: dört taslak görünüm; hukuki metin veya gerçek sağlayıcı beyanı değildir.

## Sınırlar

- Sayfa yenilemede örnek durum sıfırlanır.
- Örnek rol ve hesap ekranları gerçek erişim güvenliği sağlamaz.
- Bordro tutarları, telafi sayaçları, izin bakiyeleri ve rapor ayrıntı toplamları örnektir.
- Vardiya tanım ekranı, mevcut haftalık takvimdeki sabit saat hesabını değiştirmez; bunlar gerçek Laravel aktarımında aynı servislerden beslenmelidir.
- Gerçek mesaj/ödeme/iadeler, güvenli dosya saklama ve mevzuat hesapları mevcut Laravel sisteminde bağlanmalıdır.

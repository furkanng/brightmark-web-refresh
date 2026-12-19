# Roadmap

- [x] Tanıtım, firma paneli, süper admin ve QR ekranının ilk tasarımı
- [x] Kaynak projedeki eksik firma bölümleri ve örnek ekleme, düzenleme, karar, arşivleme işlemleri (22 bölüm, 69 alt ekran)
- [x] Süper adminin eksik yönetim bölümleri ve örnek işlemleri
- [x] Giriş, hesap, kurulum ve tanıtımın yardımcı ekranları
- [x] Laravel'e aktarım rehberi (`LARAVEL_AKTARIM_REHBERI.md`) ve ekran envanteri (`EKRAN_ENVANTERI.md`)
- [ ] Tarayıcı kontrolleri yarım: `/panel/kayitlar`, `/panel/vardiya-tanimlari`, `/panel/rapor-detay` tarayıcıda "Sayfa bulunamadı" gösterdi (sunucu 200 dönüyor; önizleme yeniden başlatıldıktan sonra tekrar denenmedi). Çalışan/firma ekleme, bildirim sayacı, şifre yenileme, iletişim, QR ve telefon (390px) kontrolleri tamamlanmadı. Betikler: /tmp/browser/nova-complete, nova-actions, nova-mobile (bildirim sayacı kontrolü ayrıntı penceresi kapatıldıktan sonra yapılmalı)
- [ ] Kaynak kod ZIP'i henüz oluşturulmadı (logo `public/images/nova-logo.png` olarak pakete eklenecek)
- [x] Mobil uygulama (`expo/`): giriş, çalışan sekmeleri (Bugün, Kayıtlar, İzinler, Hesap), QR okutma ve damga ekranı, yönetici sekmeleri (Bugün, Onaylar, Ekip, Hesap), kişi ayrıntısı. Quick view'da baştan sona denendi; gerçek telefonda kamera denenmedi.

Laravel bağlantısı ve gerçek veri kaydı kapsam dışıdır. Bütün işlemler örnek verilerle çalışır, sayfa yenilenince sıfırlanır.

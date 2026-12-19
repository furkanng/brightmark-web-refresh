# Nova PDKS — Web tasarım referansı

Tanıtım sitesi, firma paneli, süper admin ve QR ekranı. Türkçe, sade bir çalışma alanı ve örnek verilerle denenebilir etkileşimler.

Bu proje gerçek Laravel sistemine bağlı değildir. Kayıtlar tarayıcıdaki uygulama belleğinde çalışır; sayfa yenilendiğinde örnek veriler geri gelir. Gerçek giriş, ödeme, mesaj, dosya yükleme veya hukuki işlem yapılmaz.

## Hızlı başlangıç

```sh
bun install --frozen-lockfile
bun run dev
```

## Kontroller

```sh
bun run test -- --maxWorkers=2
bun run build
```

## Ana ekranlar

- `/` — Tanıtım
- `/giris` — Örnek giriş ve kayıt
- `/panel` — Firma paneli
- `/yonetim` — Süper admin
- `/kiosk` — QR ekranı

Giriş formunu doldurmak zorunda değilsiniz; “Örnek paneli aç” düğmesiyle ilerleyebilirsiniz. Örnek doğrulama akışlarında gösterilen kod `123456`dır; gerçek doğrulama değildir.

Ekran listesi `EKRAN_ENVANTERI.md`, mevcut Laravel projesine aktarım talimatları `LARAVEL_AKTARIM_REHBERI.md` içinde yer alır. Kullanıcının seçimi, bu kaynakları indirip başka bir yapay zekâ aracılığıyla kendi Laravel projesine aynı tasarımı uyarlatmaktır.

## Teknoloji

React, TypeScript, TanStack Start, Tailwind CSS ve ortak UI bileşenleri. Bu bir Laravel kaynak paketi değildir; Laravel içindeki Inertia ekranlarına uyarlanacak tasarım referansıdır.

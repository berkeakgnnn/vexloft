# Günlük

> Sadece eklenir, en yeni en üstte. Hiçbir şey silinmez.
> Kural haline gelen şeyler `CLAUDE.md`'ye, "neden böyle yaptık" `docs/decisions/`'a.

---

## 2026-12-29 — Honest Garage eklendi

**Yapıldı**

- Fatih'in isteğiyle yeni oyun siteye girdi: projeler sayfasında kendi sitesinin
  görüntüsüyle (`app/web-projelerimiz/page.tsx`), ana sayfada "Mobil oyun" altındaki
  adların sonunda (`components/home/projects.ts`, `components/home/services.ts`).
  Kendi odası yok.
- Geniş ekran, tablet, dikey ve yatay telefonda bakıldı.

**Öğrenilenler**

- `showcaseProjects` listesine eklenen iş ana sayfada kendiliğinden görünmez. Ana sayfa
  yalnız `ROOMS` içindeki sekiz işi ve hizmetlerin altındaki adları gösterir.

---

## 2026-12-29 — Yeni site: tek yer, bir gece

**Yapıldı**

- Site baştan tasarlandı. Ana sayfa tek bir yerde geçen bir gece: akşamüstü giriş,
  odada işler, binanın cephesinde filmler, şafakta hizmetler, sabah mektup.
- Her işin kendi odası var (sekiz oda), filmler binaya ve suya yansıyor, menü ilerleyen
  bir ay. Form boşluklu bir mektup, sepete girip yukarı çekiliyor.
- İç sayfalar aynı renk ve yazı tipine geçti. 5Clues eklendi, Loc metni 81 il oldu.
- `main`'deki mağaza güncellemeleri (Zamlandı, Sizzle Street, Blobs vs Humans, Hollowcall)
  App Store'dan doğrulanıp yeni metinlere işlendi.

**Öğrenilenler**

- `next/image` olmadan büyük resmi kaydırma anında çözmek sayfayı 100 ile 500 ms
  takıyordu. `createImageBitmap` ile arka planda çözülüyor, ekran kartına her karede bir
  resim veriliyor.
- Bir stil sınıfı ya da resim silinmeden önce bütün `app/` ve `components/` aranmalı:
  `.panel` ve `beton.webp` iç sayfalarda da kullanılıyordu.
- Uygulama ekranı eskir: Hollowcall odasındaki telefonda "yakında" yazıyordu, oyun yayındaydı.
- Dört ekran hali dışında yatay tutulan telefon ve 3:2 tablet de ayrı bakılmalı (`short`, `snug`).

---

## 2026-12-21 — Velora portfolyodan kaldırıldı

**Yapıldı**

- Fatih'in isteğiyle Velora Chocolate iki yerden de çıkarıldı: ana sayfa vitrini
  (`components/home/projects.ts`) ve projeler sayfası (`app/web-projelerimiz/page.tsx`);
  üç görseli silindi. Sebep: site 4 Ocak 2027'de yayından kalkıyor, vitrinde yalnızca
  yayındaki gerçek iş durur.
- Projeler sayfasındaki ikili satır artık adla değil sırayla kuruluyor
  (`pairLeft` / `pairRight`): şu an Zamlandı + Denta7. Geniş ekranda bakıldı.
- Ana sayfadaki "N ürün" sayısı listeden hesaplanıyor: 12 → 11.

---

## 2026-10-19 — AniMyst ve Queens Palace Umami'ye bağlandı

**Yapıldı**

- `aniguess-landing` (`2ad12a6`) ve `queens-palace-landing` (`6c36d16`)
  layout'una Umami script'i (`next/script`, afterInteractive) eklendi; gizlilik
  sayfalarına EN "Website Analytics (Umami)" bölümü + KVKK paragrafına TR cümle.
  İki sitede de canlıda script yükleniyor.

**Öğrenilenler**

- Edit sonrası çalışan biçimlendirici hook, Queens Palace dosyalarını çift
  tırnağa çevirip baştan yazıyor; minimal diff için düzenleme script ile yapıldı.

---

## 2026-10-15 (2) — Resend ve Search Console kuruldu

**Yapıldı**

- Resend (team "vexloftstudio") alan adı `vexloft.com` eklendi ve doğrulandı;
  DKIM/SPF/DMARC kayıtları Natro'ya girildi. Vercel env: `RESEND_API_KEY`,
  `CONTACT_FROM_EMAIL`. Canlı formdan test maili vexloftstudio@gmail.com'a ulaştı.
- Search Console alan adı mülkü CNAME ile doğrulandı, sitemap gönderildi.

**Öğrenilenler**

- Vercel Marketplace üzerinden Resend, hesapta zaten bir Resend team varsa
  ücretli plan istiyor — mevcut hesabı doğrudan kullanmak ücretsiz.
- Natro DNS panelinde kök alan adına (`@`) yeni TXT eklenemiyor ("09-Unable
  to add record"); Google doğrulamasında CNAME seçeneği bunu aşıyor.
- Resend hesabını Loc uygulaması da kullanıyor; ücretsiz kota (3.000/ay) ortak.

---

## 2026-10-15 — Google Analytics, SEO düzeltmeleri, yerel fontlar, form API'si

**Yapıldı**

- GA4 hesabı/mülkü açıldı (`G-7PYF1QJDEC`), Vercel'e `NEXT_PUBLIC_GA_ID`
  eklendi. `components/analytics/`: KVKK çerez onayı + onay sonrası gtag.
  Veri paylaşım seçenekleri kapalı, veri saklama 14 ay.
- Canonical/sitemap origin `https://www.vexloft.com`; apex → www Vercel'de
  307'den 308'e çekildi.
- `next/font/google` → `@fontsource-variable/*` (yerel, latin-ext dahil).
- `/qr-projelerimiz` menü yokken `noindex` + sitemap dışı.
- İletişim formu `app/api/contact/route.ts`'e (Resend REST, düz metin, honeypot)
  taşındı. Resend henüz kurulmadı (Vercel'de şart kabulü + Natro DNS bekliyor).
- Hero'daki sabit "6 ürün şu an canlıda" metni vitrin sayısından hesaplanıyor.

**Öğrenilenler**

- Eski form https sayfadan http backend'e istek atıyordu; tarayıcı karışık
  içerik diye engelliyordu — form canlıda hiç çalışmamış olabilir.
- `next/font/google` yalnız `latin` alt kümesiyle yükleniyordu; ş/ğ/İ sistem
  fontuna düşüyordu.
- Vercel apex yönlendirmesinin varsayılanı 307; `vercel api` ile
  `redirectStatusCode: 308` verildi.

---

## 2026-10-08 — Sizzle Street vitrine eklendi (dal: feat/sizzle-street)

**Yapıldı**

- Ana sayfa vitrinine (`components/home/projects.ts`) ve `/web-projelerimiz`'e
  Sizzle Street eklendi; link https://sizzle.vexloft.com.
- Telefon üçlüsü canlı web sürümünden (sslip önizleme) Playwright ile 390×844
  çekildi; giriş yapılmadı. Ana sayfa görselleri yeni landing'den çekildi.
- `web-project-card.tsx` split/reversed düzenine `grid-cols-1` eklendi.

**Öğrenilenler**

- Telefon üçlüsü split/reversed kartta ilk kez kullanıldı: ızgaranın tek
  örtük sütunu min-content'e göre genişleyip mobilde açıklama metnini kartın
  dışına taşırıyordu. `grid-cols-1` (minmax(0,1fr)) çözüyor.

---

## 2026-08-27 (2) — Vitrin yeniden tasarımı uygulandı

**Yapıldı**

- Claude Design "Projeler Vitrini" tasarımı `components/web-projelerimiz/` ve
  `app/web-projelerimiz/page.tsx`'e uygulandı.
- Üç çerçeve tipi: `browser` (tarayıcı çubuğu + geniş ekran görüntüsü),
  `phones` (üç telefon, ortadaki yükseltilmiş), `photo` (çerçevesiz tam kanama).
- Ritim: öne çıkan → ikili sıra → ters öne çıkan. Hover'da kart −4px kalkıyor,
  çerçeve içindeki ekran 70px yukarı kayıyor (sayfa kayıyormuş hissi).
- "Geliştiriliyor" durumu: sönük değil, cyan kenar + nabız atan nokta.
  `prefers-reduced-motion` altında nabız duruyor.
- Alkor ekran görüntüsü canlı siteden 1440×1100 yeniden çekildi.

**Öğrenilenler**

- Tasarım dosyasındaki teknoloji etiketleri gerçek değildi (BarberBook'a Stripe,
  Velora'ya Shopify, Alkor'a Laravel/Vue yazılmıştı). Tasarım görsel dili için
  kaynak, **içerik için değil** — etiketler projelerin gerçek stack'iyle
  dolduruldu. Portfolyoda yanlış teknoloji yazmak müşteriye karşı yanlış beyan.
- Çerçeveli düzende görsel **yatayda kırpılmamalı**; `object-cover` sayfa
  düzenini ikiye biçiyordu. Görsel tam genişlikte, taşma dikeyde olmalı —
  hover'ın açtığı şey de bu.
- Çerçeve için ekran görüntüleri **uzun** olmalı (1440×1100). Kısa görselde
  (1100×619) çerçevenin altında boş alan kalıyor ve hover kayacak yer bulamıyor.
- `next/image` dosya değişse de aynı URL'i önbellekten servis ediyor; `.next`
  temizlenmeden yeni görsel görünmüyor.

---

## 2026-08-27 — Projeler vitrini: BarberBook, Zamlandı, Velora güncellemesi

**Yapıldı**

- `/web-projelerimiz` → başlık "Projelerimiz" (URL korundu, footer linki de).
- BarberBook eklendi, görseli canlı siteden 21/9 oranında çekildi.
- Zamlandı eklendi; üç tanıtım ekranı siyah bant + kağıt zemin üzerinde
  telefon çerçeveleriyle 1600×900 karta kompoze edildi.
- Velora açıklaması gerçek repoya (`chocolate-catalog-full`) bakılarak
  düzeltildi: otel sipariş sistemi + .NET Core + admin panel.
- Kart karartma degradesi hem üstte hem altta güçlendirildi.

**Öğrenilenler**

- Kart deseni **fotoğraf için** tasarlanmış. Velora'nın çikolata fotoğrafında
  harika çalışıyor; BarberBook gibi metin dolu bir ekran görüntüsünde başlık ve
  açıklama, görselin kendi yazılarının üstüne biniyor. Ekran görüntüsü ile
  fotoğraf aynı kart deseninde eşit davranmıyor. → vitrin yeniden tasarımının
  asıl gerekçesi bu.
- Açık renkli görsellerde üstteki numara (`text-white/25`) ve rozet tamamen
  kayboluyordu; degradenin yalnızca alttan karartması yetmiyor.
- Zamlandı'nın ham ekran görüntülerinin çoğu alt yarısı boş (onboarding, paywall).
  Tanıtım ekranları (`tanitim-ekran*.png`) tam ekran ve vitrin için çok daha güçlü.

**Vazgeçilenler**

- Zamlandı için ayrı "Mobil Projelerimiz" sayfası: tek projeyle sayfa boş
  duracaktı ve menüyü uzatıyordu. Tek vitrin sayfası tercih edildi.
- Görselleri kartın arkasına koyup üzerine yazı yazma düzenini şimdilik
  korudum — düzgün çözüm yeniden tasarım, yamayla değil.

---

## Daha önce (git geçmişinden özet — detayı commit'lerde)

- **2026-08-01** — Vexloft Data: interaktif dashboard portfolyosu (finans,
  pazarlama, İK, e-ticaret), Live Excel sekmesi, proje başına PDF one-pager,
  Coolify için standalone Dockerfile.
- **2026-07-26** — Velora Chocolate vitrine eklendi.
- **2026-07-08** — Site yeniden tasarlandı: animasyonlu landing, gerçek proje
  showcase'leri; ASTRA ve PA Copilot eklendi; iletişim e-postası güncellendi.
- **2026-04-13** — `/web-projelerimiz` sayfası ve iletişim formu eklendi.

_TODO: doğrula — bu satırlar commit mesajlarından türetildi, o session'ların
kararları ve takıldığı noktalar kayıtlı değil._

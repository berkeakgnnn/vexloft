# Nerede Kaldık

> Bu dosya her session sonunda **üstüne yazılır**. Tarihçe için `JOURNAL.md`.

**29 Aralık 2026 · `main` · canlı: https://www.vexloft.com (Vercel, proje `heronnn9s-projects/vexloft`)**

## Çalışan neler

- **Ana sayfa** (`app/page.tsx` + `components/night/`): tek yer, bir gece. Beş
  sahne (giriş, işler, filmler, hizmetler, bize yazın) tek kesintisiz resmin
  içinde. Nasıl kurulduğu `CLAUDE.md` içinde.
- **Projelerimiz** (`/web-projelerimiz`) — tarayıcı / telefon üçlüsü / fotoğraf
  çerçeveleri.
- **Vexloft Data** (`/data`), `/hizmetler`, `/hakkimizda`, `/iletisim`,
  `/qr-projelerimiz`.
- **SEO:** `metadataBase` + canonical `https://www.vexloft.com`, `sitemap.xml`,
  `robots.txt`, OG görseli, Organization/WebSite JSON-LD. Apex → www
  yönlendirmesi Vercel'de **308** (kalıcı).
- **Fontlar** `@fontsource-variable/*` ile siteye gömülü; build Google Fonts'a
  bağlı değil, Türkçe karakterler (latin-ext) dahil.
- **Google Analytics 4** — mülk `vexloft.com`, ölçüm kimliği `G-7PYF1QJDEC`
  (Vercel env `NEXT_PUBLIC_GA_ID`, yalnız Production). Çerez onayı (KVKK)
  verilmeden GA yüklenmez. Olaylar: `generate_lead`, `contact_email_click`,
  `contact_phone_click`. Veri saklama 14 ay.
- **Umami** (2026-10-18) — kendi sunucumuz, tüm Vexloft siteleri tek panelde:
  `https://analiz.vexloft.com` (kullanıcı `vexloft`). Çerezsiz, IP saklamaz, onay
  beklemez; GA'nın yanında bandı reddedenleri de sayar. Bileşen
  `components/analytics/umami.tsx`. Bağlı: vexloft, Loc, ASTRA, Sizzle, PA Copilot,
  Zamlandı, 5Clues, AniMyst, Queens Palace (2026-10-19, ikisinin gizlilik
  sayfasına da Umami bölümü eklendi).
- **İletişim formu** → `app/api/contact/route.ts` → Resend (team "vexloftstudio",
  alan adı `vexloft.com` doğrulandı, bölge eu-west-1) → vexloftstudio@gmail.com.
  Gönderen `form@vexloft.com`, "Yanıtla" formu dolduran kişiye gider. Vercel env:
  `RESEND_API_KEY` (anahtar adı `vexloft-site`, yalnız gönderim), `CONTACT_FROM_EMAIL`.
  DNS (Natro): `resend._domainkey` TXT, `send` + `rsend` CNAME, `_dmarc` TXT.
- **Google Search Console** — alan adı mülkü `vexloft.com` (vexloft@gmail.com),
  Natro'daki `ut2o4r7ilnyn` CNAME ile doğrulandı (**silme**, doğrulama düşer).
  `https://www.vexloft.com/sitemap.xml` gönderildi. Natro kök (`@`) için ikinci
  TXT kaydı eklemeye izin vermediği için CNAME yöntemi kullanıldı.

## Yarım kalanlar

- [ ] `/qr-projelerimiz`: panel backend'i (sslip.io) 404 dönüyor. Menü gelmediği
      sürece sayfa `noindex` ve sitemap'te yok — backend dönünce otomatik açılır.
- [ ] `.env.local` git'te takip ediliyor (içinde yalnız public API URL'i var).
      `.gitignore` artık `.env*` içeriyor ama dosya hâlâ takipte.
- [ ] GA'da `generate_lead` ve `contact_email_click` ilk veri gelince
      Yönetici → Etkinlikler'de yıldızla "Önemli etkinlik" yapılmalı (GA4 yeni
      arayüzü, hiç görülmemiş bir etkinliği önceden işaretletmiyor).
- [ ] Test altyapısı yok. Ana sayfa elle denenir: dört ekran hali, form sahte cevapla.
- [ ] Yeni ana sayfa gerçek bir telefonda denenmedi, yalnız telefon boyutundaki tarayıcıda.
- [ ] 5Clues dosyaları yayına girince `components/home/projects.ts` ve
      `/web-projelerimiz` metinlerinden "hazırlanıyor" çıkmalı.

## Bir sonraki somut adım

1. Yeni ana sayfaya gerçek bir iPhone ve Android telefonda bak.
2. Search Console → Sayfa sayısı / Performans raporlarına bak; indekslenmeyen
   sayfa varsa nedenine göre düzelt.

## Aktif tuzaklar

- **Repo ortak:** `github.com/berkeakgnnn/vexloft`. Başkası da main'e push
  ediyor. Push/merge öncesi **mutlaka `git fetch` + çakışma kontrolü**.
- **Deploy Vercel'de** (Coolify değil). Build bir kez Google Fonts'a
  ulaşamadığı için düştü → fontlar artık yerel.
- `vercel link` / `vercel env pull` `.env.local`'a `VERCEL_OIDC_TOKEN` yazar —
  **commit'leme**.
- Gerçek iletişim: vexloftstudio@gmail.com, Antalya. Uydurma bilgi koyma.
- **Kullanıcı söylemeden commit atma** (CLAUDE.md kuralı).
- `next/image` eski görseli önbellekten servis edebilir; görsel değişince dosya
  adını değiştir.
- Vitrin görselleri: tarayıcı çerçevesi ~1440×1100, ana sayfa vitrini
  1440×900 + 600×1298 (mobil), telefon üçlüsü dikey ekran.

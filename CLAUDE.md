# Vexloft — Kurumsal Web Sitesi

## Proje Hakkında

Vexloft, Antalya'da web sitesi, uygulama, mobil oyun ve kısa film yapan bir stüdyodur.

**Site:** vexloft.com
**Proje tipi:** Kurumsal tanıtım sitesi (landing page + alt sayfalar)

## Marka Kimliği

### Renkler (`app/globals.css`, `@theme`)
- `night` #0b1838 ve `deep` #070f26: gün batımından sonraki deniz, koyu zeminler
- `cream` #fffaf0: koyu zeminde yazı, düğme, not kâğıdı
- `concrete` #cecac5: beton, açık zeminde `ink` #14203f yazı
- `walnut` #1c120c: stüdyonun ceviz duvarı
- `lamp` #ff9a1f: yalnız ışığı yanan yer, logo ve odak çizgisi. **Turuncu düğme yok**
- Mor-pembe geçiş, cam kart, parlayan gölge yok

### Fontlar (fontsource, `app/layout.tsx`)
- **Başlık:** Afacad Flux 700 (`font-heading`)
- **Metin:** Sofia Sans (`font-text`)
- Panel (vexloftpanel) DM Sans kullanıyor, site farklı

### Logo
- V ikonu: kolları arasında ışıklı bir kat ("loft") olan V. Koyu zeminde #fffaf0, açık zeminde #1b1260, kat #ff9a1f, ikon zemini #2a1a9a. YouTube, Instagram ve TikTok profil resmiyle aynı; kaynağı vexloft-studio deposunda `marka/logo/`
- İsim: V ikonu ilk harfin yerine geçer, yanında "exloft" Afacad Flux bold (`components/logo.tsx`)
- Varyantlar: logo-icon.svg (sadece V), favicon.svg (indigo zeminli), logo-512.png (yapısal veride)

### Ton & Ses
- Türkçe, siz dili, düz cümle. Ne yaptığımızı söyler, övmez
- Yapay zekâ kokan kalıplar yok: büyük harfli küçük etiket, nokta dizili künye, "→" işareti, tek kelimesi renkli başlık, özlü söz

## Tech Stack

- **Framework:** Next.js 16 App Router
- **Styling:** Tailwind CSS v4
- **Animasyon:** kendi kodumuz (`components/night/`, `components/loft/`, canvas ve WebGL); Framer Motion yalnız `/data` ve çerez kutusunda
- **Font:** Afacad Flux + Sofia Sans (fontsource)
- **Icons:** Lucide React
- **Deploy:** Vercel (vexloft.com)

## Sayfa Yapısı

```
app/
├── page.tsx                    # Ana sayfa: tek yer, bir gece
├── web-projelerimiz/page.tsx   # Bütün işler
├── hizmetler/page.tsx          # Detaylı hizmet sayfası
├── qr-projelerimiz/page.tsx    # QR menü showcase
├── hakkimizda/page.tsx         # Hakkımızda
├── iletisim/page.tsx           # İletişim formu
├── layout.tsx                  # Root layout, fontlar, metadata
└── globals.css                 # Tailwind + custom animasyonlar
```

## Ana sayfanın hikâyesi: tek yer, bir gece

Kaydırma saati ilerletir. Arkadaki resmin sahibi tek bileşendir (`components/night/stage.tsx`), bölümler yalnız yazılarını getirir.

| Saat | Bölüm | Ne olur | Dosya |
|---|---|---|---|
| 19.10 | Giriş | Logodaki V, akşamüstü denizde duran beton bir çatı katı. Sepet ipte sallanır | `hero.tsx`, `home/hero-copy.tsx` |
| 21.40 | İşler | Kamera camdan içeri girer. Stüdyo her iş için baştan döşenmiştir, ışık bir odada söner ötekinde yanar | `works.tsx`, `rooms.tsx` |
| 00.20 | Filmler | Filmler binanın bütün cephesinde oynar, suya da yansır | `films.tsx`, `reel.ts`, `outdoors.ts` |
| 06.50 | Hizmetler | Dört hizmet yan duvarda yazılıdır, inen güneş onları sırayla aydınlatır | `services.tsx` |
| 08.15 | Bize yazın | Form boşluklu bir mektuptur. Gidince katlanıp sepete girer, sepet yukarı çıkar, stüdyonun ışığı yanar | `letter.tsx` |

Menü alttaki ufuk çizgisidir (`horizon.tsx`): ay kaydırdıkça ilerler, şafakta güneşe döner. İç sayfalarda eski `Navbar` ve `Footer` durur.

Resimler Blender 5.2.3 ile kodla çizilir. `scripts/cephe/giris.py` girişi ve içeri uçuşu, `gece.py` gerisini, `esya.py` her işin odasını çizer. `bash scripts/cephe/gece.sh` hepsini `cikti/` içine çizer (git dışında, kaldığı yerden sürer), `paketle.py` ile `paketle_gece.py` dosyaları `public/giris/` içine ve `flight-path.json` ile `night-path.json` içine yazar.

- Bina ya da kamera değişirse bütün uçuşlar yeniden çizilir. Duvardaki yazılar resmin içindedir: `gece.py` ile `components/home/services.ts` aynı sırada kalmalı.
- Yeni iş odası: `esya.py` içine döşe, `gece.sh` listesine ekle, `components/home/projects.ts` içindeki `ROOMS` listesine yaz.
- Yeni film: cephenin biçimine kesilmiş sessiz `public/films/v-<id>.mp4` ve `.jpg`, sonra `components/home/films.ts`.

Dört hal var, dördü de denenmeli: geniş bilgisayar (uçuş), yatay tablet (uçuş yok, kısa kararma), dikey ekran (uçuş), azaltılmış hareket (uçuş, dalga ve video yok). WebGL yoksa resimler düz çizilir.

## Tasarım Prensipleri

- Tek cesur şey bina ve sepet; geri kalan sakin
- Her bölüme aynı "belirip yukarı kayma" animasyonu konmaz. Hareket kaydırmaya ya da dokunmaya cevaptır
- Kart ızgarası, gölge ve yuvarlak köşe süs olarak kullanılmaz

### Vercel React Best Practices
- Dynamic import: heavy component'lar (Framer Motion animasyonları, telefon mockup'lar)
- Async parallel: bağımsız data fetch'ler Promise.all ile
- Bundle optimization: barrel import'lar yok, direkt dosya import
- Server components: mümkün olan yerde RSC, client sadece interaktif kısımlarda

### Responsive
- Mobile first: 320px'den başla
- Breakpoints: sm (640), md (768), lg (1024), xl (1280)
- Menü: ana sayfada alttaki ufuk çizgisi; iç sayfalarda telefonda "Menü" düğmesi, 768 pikselden sonra yatay

### Erişilebilirlik
- Minimum text: 16px body, 14px smallest
- Kontrast: WCAG AA minimum
- Touch target: 44px minimum
- Alt text: tüm görsellerde
- Semantic HTML: header, main, section, footer

## Diğer Vexloft Projeleri

- **vexloftpanel** — QR menü yönetim paneli (backend API)
- **vexloftpanel-frontend** — Admin panel frontend
- **qr-menu** — QR menü showroom (statik demo)

## Commit Kuralları
- Otomatik commit atma — kullanıcı söyleyene kadar biriktir
- Commit mesajı: conventional commits (feat:, fix:, chore:, refactor:)
- Tek seferde birden fazla değişikliği topla

## Hafıza / Günlük Sistemi

Yeni session açıldığında **önce `docs/STATE.md`** okunur — nerede kaldığımız orada.

| Dosya | Ne için |
|---|---|
| `docs/STATE.md` | Şu an nerede kaldık. Her session sonunda üstüne yazılır, 1 sayfa. |
| `docs/JOURNAL.md` | Gün gün tarihçe. Sadece eklenir, en yeni en üstte. |
| `docs/decisions/` | "Neden böyle yaptık" — numaralı karar dosyaları. |
| `docs/design/` | Claude Design brief'leri ve tasarım çıktıları. |

Ayrım: davranış değiştiren şey → bu dosyaya kural olarak. "Şöyle olmuştu"
kaydı → JOURNAL. "Neden böyle yaptık" → decisions. Aynı bilgiyi iki yere yazma.

## Bilinen Tuzaklar

- **Gerçek iletişim:** vexloftstudio@gmail.com, Antalya.
- **Mağaza bilgisi eskir.** Site aylarca "yakında" dedi, oyunlar App Store'daydı (28 Aralık 2026). Metin değiştirirken `itunes.apple.com/lookup?id=…&country=tr` ile bak; ana sayfa (`components/home/projects.ts`) ve `/web-projelerimiz` birlikte değişir.
- **`next start` public klasörünü açılışta okur.** Sonradan eklenen resim 404 verir, sunucuyu yeniden başlat.
- **`next build` takip edilen `tsconfig.tsbuildinfo` dosyasını değiştirir:** `git checkout -- tsconfig.tsbuildinfo`.
- Portfolyoya **yalnızca gerçek iş** girer: sahte metrik, uydurma müşteri logosu,
  yayında olmayan projeyi yayındaymış gibi gösterme yok.

---

Session sonunda `docs/STATE.md` ve `docs/JOURNAL.md` güncellenir.

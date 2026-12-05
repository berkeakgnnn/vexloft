// Whyley reference page content. Source: the Vexloft Clay brand book
// (README.md, characters.md, tokens.json). Edit here, not in page.tsx.
// To add a section later (e.g. "Konu ve senaryo hattı"), add an object to
// `extraSections` below; the page renders it after the built-in sections.

export type Img = { src: string; w: number; h: number; alt: string };

export const channel = {
  name: "Whyley",
  handle: "@askwhyley",
  url: "https://youtube.com/@askwhyley",
  slogan: "Curious questions. Clay answers.",
  intro:
    "Whyley, Vexloft Studio'nun YouTube kanalı: 30–45 saniyelik Shorts videolarında günlük hayattan tek bir \"neden / nasıl çalışır / ya olursa\" sorusunu elde yapılmış bir kil dünyasında yanıtlıyor. Sunucu, kil bir kitap olan Whyley.",
  showInOneLine:
    "Bir el kili yoğurur, Whyley soruyu sorar, büyük bir kil nesne cevabı hızlı ve komik biçimde verir, el hepsini kil V'mizin içine ezer.",
  banner: { src: "/whyley/banner.jpg", w: 1600, h: 900, alt: "Whyley kanal bannerı" } as Img,
  avatar: { src: "/whyley/avatar.jpg", w: 800, h: 800, alt: "Whyley kanal avatarı" } as Img,
};

export const host = {
  name: "Whyley",
  role: "Sunucu",
  lead: "Kanalın adı onun adı. Hızlı, cheeky, sıcak, kendi tasarlanmış sesiyle konuşan kil bir kitap.",
  facts: [
    {
      label: "Görünüş (v2)",
      text: "Mercanı (clay-coral) kil ciltli bir kitap; moru (brand-violet) sırt, krem (clay-cream) sayfa kenarları, kapakta kabartma tek bir soru işareti (asla yazı yok), sağ üst köşesi dog-ear olarak kıvrık, üstten anten gibi yükselen mor bir ayraç kurdelesi. İri boncuk gözler (beyaz kil, parlak siyah gözbebekleri), yuvarlanmış mürekkep (ink) kilinden kaşlar, pembe dilli (clay-pink) geniş bir ağız, kısa mercan kol ve bacaklar, mor ayakkabılar.",
    },
    {
      label: "Kurdele davranışı",
      text: "Meraklıyken soru işareti gibi kıvrılır, şaşkınken dim dik durur, kendini beğenmişken rahatça bükülür, gülerken zıplar, etkilenmediğinde sarkar.",
    },
    {
      label: "Boy",
      text: "Cep boyu kitap; bir insanın ön kolu kadar (yaklaşık 28 cm). Omuza oturabilir ya da masada koşabilir.",
    },
    {
      label: "Kişilik",
      text: "Kurnaz (wily), cheeky ve biraz kendini beğenmiş; her şeye meraklı; asla kötü niyetli değil. İzleyicinin aklındaki soruyu sorar, izleyicinin vereceği tepkiyi verir.",
    },
    {
      label: "Ses",
      text: "Kendi tasarlanmış sesi: genç, hızlı, cheeky, sıcak, tarafsız Amerikan aksanı. Başka hiçbir yerde kullanılmaz. Ekranda bölüm başına bir-iki planda konuşur (açılış sorusu, son cümle); gerisinde aynı ses ekran dışından devam eder. \"Whyley\" tam olarak \"wily\" gibi okunur.",
    },
    {
      label: "Hareketi",
      text: "Kapağını açıp açıklamayı pop-up kil sayfalar olarak gösterir (kesitler ve diyagramlar).",
    },
  ],
  ids: [
    { label: "Higgsfield medya kimliği (ön görünüm)", value: "0c31248f-c9e2-49d9-93c8-4bc8d66d2eab" },
    { label: "ElevenLabs ses kimliği (Whyley)", value: "zZGyWrYZgWw0DfOLWQpB" },
    { label: "Ses ayarları", value: "stability 0.45 / similarity 0.85 / style 0.35 / speed 1.05" },
  ],
  signOff: "Stay wily.",
  signOffNote:
    "Her bölüm, El sahneyi ezmeden önce Whyley'nin bu cümleyi söylemesiyle biter.",
  sheet: { src: "/whyley/whyley-sheet.jpg", w: 1600, h: 1074, alt: "Whyley karakter sayfası: ön, 3/4, yan, arka, kapak açık, anlatma pozu ve beş ifade" } as Img,
  front: { src: "/whyley/whyley-front.jpg", w: 781, h: 1400, alt: "Whyley, önden görünüm" } as Img,
};

export const hand = {
  name: "El",
  role: "Kanalın imzası",
  lead: "Üst sağdan giren, hafifçe kil tozlu gerçek bir insan eli. Asla konuşmaz; bölüm başına yalnızca iki kez görünür.",
  moments: [
    {
      label: "Açılış (0–1 sn)",
      text: "Beyaz-mor kil topağını bölümün setine çarpar ve sıkıştırır; topak bölümün kahraman nesnesine ya da karakterine dönüşür. Kanca (hook) yazısı ilk kareden itibaren ekrandadır.",
    },
    {
      label: "Kapanış",
      text: "Son sahneyi tekrar kil topağına ezer; atölye masasına kesilir, topak kil V'ye dönüşür (EndCard). Video açılışa döngüyle bağlanır.",
    },
  ],
};

export const cast = {
  lead: "Üç tekrar eden insan kil figürü; Whyley ile aynı dünyada, parmak izli plastilinden, premium stop-motion kuklaları. Her birinde bir brand-violet detay vardır ve yüz, oran, renkler bölümden bölüme değişmez; yalnızca kostümler konuya göre değişir.",
  heights: "Boylar: Nigel 188 cm, Sam 178 cm, Penny 163 cm; Whyley (28 cm) omuzda oturur ya da masada yanlarında durur.",
  members: [
    {
      name: "Penny",
      jobId: "7f6009aa-28ce-4ab5-9910-aa4ffac3fd6e",
      role: "Meraklı sakar",
      height: "163 cm",
      look: "Uzun kıvırcık kumral kil saç, sağ tarafında (önden bakınca izleyicinin solunda) mor toka; iri bulgur renkli kıvrık yaka örgü kazak, set-teal pantolon, krem tabanlı clay-coral spor ayakkabı.",
      role2:
        "Soruyu sorar ve bariz yanlışı yapar (deliği koklamak gibi). Komik anların taşıyıcısı.",
      move: "Kendi ayağına takılıp düşmek.",
      violet: "Mor saç tokası",
      note: "Kazağı bej olduğu için kadrajda arka plan ve saçı rengi taşımalıdır.",
      sheet: { src: "/whyley/penny-sheet.jpg", w: 1600, h: 1074, alt: "Penny karakter sayfası" } as Img,
    },
    {
      name: "Nigel",
      jobId: "e63af093-5a48-4667-99f1-b221e3900641",
      role: "Bilmiş",
      height: "188 cm",
      look: "Uzun ve ince, kırklı yaşlarda, orta kahverengi ten, yandan ayrılmış kısa koyu saç (şakaklarda grileşen), düzgün bıyık, krem gömlek, set-teal örgü yelek, brand-violet papyon, kahverengi pantolon, koyu kahverengi ayakkabı.",
      role2: "Tam bir özgüvenle açıklar, gerçekler tarafından düzeltilir.",
      move: "Düzeltilince papyonun yanındaki yakasını tuhaf bir sırıtışla çeker; kilden bir ter damlası belirir.",
      violet: "Mor papyon",
      note: "",
      sheet: { src: "/whyley/nigel-sheet.jpg", w: 1600, h: 1074, alt: "Nigel karakter sayfası" } as Img,
    },
    {
      name: "Sam",
      jobId: "2c9780b1-ac53-4089-a666-73bcdccec9f9",
      role: "İfadesiz",
      height: "178 cm",
      look: "Dağınık koyu bukleler, ağır göz kapakları, kalın kaşlar, krem tişört üstüne lacivert örgü hırka, sol bileğinde brand-violet saat, mavi kot, krem spor ayakkabı.",
      role2: "Bir kaşını kaldırır ve izleyicinin yerine tepki verir.",
      move: "Kolları kavuşturup doğrudan kameraya bakar.",
      violet: "Mor saat (sol bilek)",
      note: "",
      sheet: { src: "/whyley/sam-sheet.jpg", w: 1600, h: 1074, alt: "Sam karakter sayfası" } as Img,
    },
  ],
  group: { src: "/whyley/group.jpg", w: 781, h: 1400, alt: "Penny, Nigel, Sam ve Whyley grup fotoğrafı" } as Img,
  sheetNote:
    "Her karakter sayfasında ön, 3/4, yan, arka, imza hareket, anlatma pozu ve beş ifade (meraklı, şaşkın, kendini beğenmiş, gülen, ifadesiz) bulunur.",
};

export const extras = {
  lead: "Arka plandaki insanlar için 14 onaylı figüran. Her biri kadro ile aynı kukla stilinde.",
  sheet: { src: "/whyley/extras-sheet.jpg", w: 1600, h: 923, alt: "14 onaylı figüranın karakter sayfası" } as Img,
  list: [
    ["01", "Pilot", "Siyah kadın, altın düğmeli ve kanatlı teal kaptan üniforması, kaptan şapkası.", "7f09c633-e5a4-4aab-9a71-f6c206d85ab5"],
    ["02", "Kabin görevlisi", "Genç Doğu Asyalı erkek, mercan yelek ve pantolon, krem gömlek, pembe boyun bağı.", "cf1bc9d4-fe04-4ec3-8362-e14ed7e2e0cb"],
    ["03", "Doktor", "Güney Asyalı kadın, grileşen topuz, teal forma üstüne beyaz önlük, steteskop.", "59772b76-ea8d-4365-9866-86f2b49581e0"],
    ["04", "Aşçı", "Tombul erkek, gri sakal, al yanaklar, beyaz aşçı ceketi ve şapkası, mercan boyun bağı, tahta kaşık.", "35625f30-8637-48b8-99f2-0f79d8e09e37"],
    ["05", "İnşaatçı", "Geniş omuzlu Pasifik Adalı kadın, kısa saç, sarı baret, mercan reflektörlü yelek, alet kemeri, omzunda tahta.", "c0699dcc-7958-4e28-a5be-f8f1d3066a33"],
    ["06", "Futbolcu", "Genç siyah erkek, rastalı saç, pembe forma, kolunun altında top.", "e2f960a3-2064-44ca-8332-6e01d80d236c"],
    ["07", "Bilim insanı", "Yaşlı erkek, beyaz saç, yuvarlak gözlük, alnında koruyucu gözlük, beyaz önlük, mercan renkli sıvı dolu şişe.", "b561e7d0-b015-4cb4-9adc-8df2bba992a1"],
    ["08", "İtfaiyeci", "Çilli kadın, sarı kısa küt saç, krem reflektör şeritli mercan itfaiye kıyafeti ve kask.", "f523078f-f2a6-451c-ae24-2bc6625e666d"],
    ["09", "Astronot", "Sakallı erkek, teal ve mercan şeritli beyaz uzay giysisi, kaskı koltuğunun altında.", "ecefb491-6fa6-4f24-b077-d432a91ee0f3"],
    ["10", "Büyükanne", "Topuz beyaz saç, gözlük, pembe hırka, teal etek, kahverengi el çantası.", "c02d9097-eb51-4ddc-97ae-55a9bc5850e0"],
    ["11", "Okul çocuğu", "Dağınık siyah saç, teal kapüşonlu, mercan sırt çantası, krem şort, mercan spor ayakkabı.", "42ae8c31-7f85-432f-8457-1b229de8fc53"],
    ["12", "Çiftçi", "Yaşlı siyah erkek, gri kirli sakal, hasır şapka, teal tulum, krem gömlek, buğday sapı.", "0dd5b42e-0e04-4238-a68f-08d39e30ca11"],
    ["13", "Tamirci", "Iri yarı, kel, kızıl sakallı erkek, belinde bağlı teal tulum, krem atlet, yağ lekeleri, dev bir İngiliz anahtarı.", "9fdf0b33-84fa-41db-a5cb-67f8833a7b88"],
    ["14", "Ofis çalışanı", "Elli yaşlarında tıknaz Doğu Asyalı erkek, yandan taranmış saç, krem kısa kollu gömlek, gevşek pembe kravat, boş yaka kartı, kağıtlar ve bir kupa.", "4a32a8cb-36e1-4ef8-ab29-e794094d2903"],
  ] as [string, string, string, string][],
  rulesTitle: "Figüran kuralları",
  rules: [
    "Kadro ile aynı kukla stili: kafa gövdeye göre hafif büyük, beş parmaklı eller, krem (clay-cream) beyazlı parlak boncuk gözler.",
    "Basit, tek renkli kıyafetler: clay-coral, clay-pink, set-teal ya da set-sun; asla sahnenin arka plan rengiyle aynı değil.",
    "Mesleği anlatan parça gerçeğe sadık kalır, marka rengi olmasa bile: doktorun beyaz önlüğü, aşçının beyaz şapkası, pilotun altın kanatları, inşaatçının sarı bareti.",
    "Yaş, cinsiyet, vücut yapısı ve ten rengi set boyunca çeşitlenir; iki figüranın silueti aynı olmaz.",
    "Figüranlarda brand-violet yok: mor marka, Whyley ve kadro içindir.",
    "Kıyafet ve rozetlerde harf, rakam ya da logo yok.",
  ],
};

export const sets = {
  lead: "5 Aralık 2026'da verilen karar: varsayılan set \"kesit maket\". Mekânın dolap evi gibi kesilip açılmış bir dilimi, doygun bir arka planın önünde.",
  decision: [
    { label: "Varsayılan", text: "Kesit maket." },
    { label: "Tam detaylı set", text: "Yalnızca açılış ve geniş planlarda." },
    { label: "Sade maket", text: "Yakın planlarda ve Whyley'nin açıklama sayfalarında." },
  ],
  reason: "Neden: parlak, temiz arka planlar performans yapıyor; detay karakter tutarlılığını bozuyor.",
  examples: [
    { tag: "A", title: "Sade maket", note: "Yakın plan, açıklama sayfaları", img: { src: "/whyley/set-a.jpg", w: 669, h: 1200, alt: "Set örneği A: sade maket" } as Img },
    { tag: "B", title: "Kesit maket (varsayılan)", note: "Varsayılan set", img: { src: "/whyley/set-b.jpg", w: 669, h: 1200, alt: "Set örneği B: kesit maket" } as Img },
    { tag: "C", title: "Tam set", note: "Yalnızca açılış ve geniş planlar", img: { src: "/whyley/set-c.jpg", w: 669, h: 1200, alt: "Set örneği C: tam detaylı set" } as Img },
  ],
  backdropRules: [
    "Arka plan: set-sky, set-sun ya da set-teal; düz ya da aynı tonun yumuşak dikey geçişi. Öznenin arkasında en fazla bir sahne katmanı.",
    "Özne: kahraman nesne ya da karakter kadraj yüksekliğinin %50–60'ını doldurur, ortalanmış, yakın çekim. Serin arka planlara karşı sıcak killer (clay-coral, clay-pink, clay-cream).",
    "Her sahnede bir brand-violet kil detayı bulunur. Kil V her bölümü kapatır.",
    "Kadrajın baskın rengi asla bej ya da kahverengi olmaz.",
    "Malzeme: gözle görülür parmak izli, hafif kusurlu, yumuşak parlak plastilin; el yapımı görünmeli, parlak CGI gibi değil.",
    "Işık: parlak, eşit, yumuşak ana ışık ve hafif kenar ışığı; karanlık ya da kasvetli sahne yok.",
    "Kamera: sabit. Hareket kilden gelir: ezilme, uzama, dönüşüm, erime.",
  ],
};

export const colors = {
  lead: "Kanalın renkleri (tokens.json). Arka planlar set-* renkleri, sıcak killer özne içindir.",
  tokens: [
    ["set-sun", "#FFC93C", "Alternatif arka plan: güneş sarısı. Yemek, ev ve 'şaşırtıcı bilgi' anları için; krem yazının arkasında mürekkep dış çizgisi olmadan asla."],
    ["set-sky", "#3FB8F0", "Varsayılan sahne arka planı: gök mavisi. Vücut, hava, seyahat ve gündelik nesne hikâyeleri."],
    ["set-teal", "#14B8A6", "Alternatif arka plan: teal. Su, bilim, makineler ve tarih anları."],
    ["clay-coral", "#FF6B4A", "Kahraman özne ya da karakter kıyafeti için sıcak kil; sky, sun ve teal arka planlardan ayrışır."],
    ["clay-pink", "#FF8FB1", "Aksesuar ve yardımcı nesneler için ikinci sıcak kil."],
    ["clay-cream", "#FFF3DF", "Beyaz kil; kanca yazısı ve altyazıların dolgusu (her zaman mürekkep dış çizgisiyle)."],
    ["brand-violet", "#7C3AED", "Vexloft moru. Her sahnede bir mor kil detayı ve kil V'nin sağ kolu."],
    ["brand-indigo", "#4338CA", "V'nin mor kolunun mavi ucu ve mor kilin derin gölgeleri."],
    ["brand-lilac", "#A98BFF", "Kanca yazısı ve kapaklarda vurgulu (yıldızlı) kelimenin dolgusu, mürekkep çizgili."],
    ["ring-hot", "#FF4A1C", "Elle çizilmiş vurgu halkası ya da oku; kancanın konu aldığı tek nesnenin çevresinde."],
    ["caption-key", "#FFE14D", "Altyazıda anahtar kelime dolgusu (en fazla bir kelime)."],
    ["ink", "#1B1230", "Yazı dış çizgileri, gölgeler, halka çizgisi; kâğıt ve krem üstünde gövde yazısı."],
    ["paper", "#FFF8EE", "Marka kitabı ve belgelerin zemini; video arka planı olarak asla kullanılmaz."],
  ] as [string, string, string][],
  fonts: [
    { name: "Lilita One", role: "Ekran yazısı (display)", usage: "Kanca (hook) ve kapak başlığı; belge başlıkları.", sample: "WHY IS THIS HOLE HERE?", css: "var(--font-lilita)" },
    { name: "Nunito", role: "Metin", usage: "Altyazı (900 kalınlık, büyük harf), diyagram etiketleri ve belge gövde yazısı.", sample: "NOT FOR SNIFFING", css: "var(--font-nunito)" },
  ],
  screenTitle: "Ekranda yazı",
  screenRules: [
    "Kanca (hook, display): ilk kareden ilk kesime kadar, en fazla iki satır, 3–6 kelime, krem dolgu, yıldızlı kelime brand-lilac, mürekkep dış çizgi ve yumuşak gölge. Örnek: WHY IS THIS *HOLE* HERE?",
    "Altyazı (caption): her seferinde tek konuşma öbeği (1–4 kelime), büyük harf, krem dolgu, anahtar kelime caption-key, mürekkep dış çizgi.",
    "Etiket (label): kesit ve diyagramlarda krem etiket üstüne mürekkep yazı.",
    "Ekran yazısında emoji yok; başlık en fazla bir emoji ile bitebilir.",
    "Tek işaret: ring-hot elle çizilmiş halka. Ok, emoji ya da çıkartma yok.",
    "Kapak: bir sahne karesi + 2–3 kelimelik kapak başlığı + nesne üzerinde halka + alt ortada küçük kil V rozeti.",
  ],
};

export const rules = {
  structureTitle: "Bölüm yapısı",
  structure: [
    "0–1 sn: El kil topağı bölümün setine çarpar ve sıkıştırır; topak kahraman nesneye ya da karaktere dönüşür. Kanca sorusu ilk kareden ekrandadır ve Whyley'nin sesiyle söylenir.",
    "Whyley belirir ve sorar ya da tepki verir (en fazla ekranda tek satır).",
    "Bir komik an (genelde kadrodan biri), ardından cevap 3–5 hızlı vuruşta; her 2–3 saniyede yeni plan. Whyley diyagram için sayfalarını açar.",
    "Son cümle kancanın cevabını verir, sonra Whyley ekranda: \"Stay wily.\"",
    "Kapanış: El son sahneyi beyaz-mor kil topağına ezer; atölye masasına kesilir, topak kil V olur (EndCard). Video açılışa döngüyle bağlanır.",
  ],
  contentTitle: "İçerik kuralları",
  content: [
    "Anlatım İngilizce, Whyley'nin kendi sesiyle. İzleyiciyle konuşulur (\"your airplane window\", \"you've seen this\"). Kısa cümleler, 6–12 kelime, cümle başına tek bilgi.",
    "Soruyla aç: asla \"Hey guys\" ya da kanal adıyla değil. İlk söylenen kelimeler ile kanca yazısı aynı soruyu sorar.",
    "Bölüm başına en az bir komik an (bir karakter yanlış, bariz şeyi yapar: deliği koklamak gibi).",
    "Gerçek mağdurlarla ya da gerçek kişilerle asla alay edilmez.",
    "Bilgiler anlatım kaydedilmeden önce iki kaynakla doğrulanır; emin olunmayan sayılar söylenmez.",
  ],
  example: {
    title: "Örnek (\"Tiny hole\" bölümü)",
    lines: ["Why is there a tiny hole in your airplane window?", "… No. It's not for sniffing."],
  },
  soundTitle: "Ses kuralları",
  sound: [
    "Sonic logo (l2): pizzicato ve marimba, dört nota ve bir akor. Açılışın altında kısa bir giriş, EndCard'ın altında V ayağa kalktığında akorunu oturtan çıkış versiyonu.",
    "Müzik yatağı: sonic logonun motifi üzerine kurulu ana tema ve üç ruh hali versiyonu (meraklı/gizemli, neşeli, gergin); 45–60 sn, döngüye uygun, bir kez üretilir ve her bölümde yeniden kullanılır. Konuya göre biri seçilir. Müzik sesin yaklaşık 20 dB altında durur ve punchline'da sessizliğe kesilir.",
    "Ses efektleri: kendi kil ve komedi efekt kütüphanemiz (squish, pop, boing, splat, whoosh, thud ve varyantları), bir kez üretilir ve yeniden kullanılır. Bir bölümün konusuna özel sesler gerektiğinde ayrıca üretilir. Tek videoluk lisansla indirilen efektler başka videoda asla yeniden kullanılmaz.",
    "Video modellerinin kendi sesi asla kullanılmaz: klipler sessiz üretilir.",
    "Anlatım her şeyin üstünde duyulur.",
  ],
  frameTitle: "Kadraj (1080x1920)",
  frame: [
    "Kanca bölgesi: üstten güvenli alandan (230 px) y = 560'a kadar.",
    "Özne bölgesi: kahraman kadraj yüksekliğinin %50–60'ı, ortalanmış; yüzü y = 600 ile 1300 arasında.",
    "Altyazı bölgesi: y = 1120 civarı, ortalanmış.",
    "Dışarıda kalacak yerler: sağdan 140 px (Shorts düğmeleri) ve alttan 380 px (başlık, kanal, ses satırı); kenar boşluğu 60 px.",
  ],
};

// Placeholder for later sessions: sections added here are rendered after the
// built-in ones, e.g. "Konu ve senaryo hattı".
export type ExtraSection = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  items: { title: string; text: string }[];
};
export const extraSections: ExtraSection[] = [];

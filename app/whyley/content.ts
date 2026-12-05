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
      voice: "ElevenLabs sesi: otuzlu yaşların başı, neşeli, meraklı, kolay kıkırdayan, tarafsız Amerikan aksanı. Yalnızca kısa replikler.",
      voiceId: "wzlC74s3aruwVnxYPoYN",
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
      voice: "ElevenLabs sesi: kırklı yaşlar, kendini beğenmiş, titiz, zengin orta-kalın ton, rafine İngiliz RP aksanı. Yalnızca kısa replikler; kendinden emin yanlış cümlesi çoğu zaman şakanın kendisi.",
      voiceId: "c0X1zvddlBbBW6uyGLTx",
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
      voice: "Hiç konuşmaz; sessizliği şakanın parçası.",
      voiceId: "",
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
    { label: "Tam detaylı set", text: "Yalnızca açılışta ya da 1–2 saniyelik geniş planda; detay arttıkça karakter tutarlılığı bozulur." },
    { label: "Sade maket", text: "Yakın planlarda ve Whyley'nin açıklama sayfalarında." },
  ],
  reason: "Neden: parlak, temiz arka planlar performans yapıyor; detay karakter tutarlılığını bozuyor.",
  examples: [
    { tag: "A", title: "Sade maket", note: "Yakın plan, açıklama sayfaları", img: { src: "/whyley/set-a.jpg", w: 669, h: 1200, alt: "Set örneği A: sade maket" } as Img },
    { tag: "B", title: "Kesit maket (varsayılan)", note: "Varsayılan set", img: { src: "/whyley/set-b.jpg", w: 669, h: 1200, alt: "Set örneği B: kesit maket" } as Img },
    { tag: "C", title: "Tam set", note: "Yalnızca açılış ve geniş planlar", img: { src: "/whyley/set-c.jpg", w: 669, h: 1200, alt: "Set örneği C: tam detaylı set" } as Img },
  ],
  backdropRules: [
    "Arka plan: set-sky, set-sun ya da set-teal; düz ya da aynı tonun yumuşak dikey geçişi. Kesit maketin çevresinde en fazla birkaç kil aksesuar (örneğin bulutlar). Doygun arka plan korunur.",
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
    "Kapak: bir sahne karesi + 2–3 kelimelik kapak başlığı + nesne üzerinde halka. Kapakta V rozeti yok; kil V her bölümü kapatır.",
  ],
};

export const covers = {
  lead: "Kapaklar kanal ızgarasında, aramada ve Shorts rafında görünür; akış ise videonun ilk karesini oynatır. Bu yüzden kapak ile videonun ilk karesi aynı resimdir ve aynı özenle yapılır.",
  rules: [
    "Boyut ve yükleme: 1080×1920 (9:16) JPG, 2 MB altı; YouTube Studio'dan yüklenir (İçerik → Shorts → düzenle → Küçük resim). YouTube'un küçük resim A/B testi Shorts'ta çalışmaz; bu yüzden kapak, film3d/tools/whyley_cover.py'nin yazdığı küçük boyut kontrolüyle seçilir (tam boyut, kanal ızgarası, başlığın üstüne bindiği Shorts rafı).",
    "Dürüst: kapak videoda gerçekten olan bir andır, çoğunlukla komik an. Videonun vermediği bir sahne ya da vaat asla olmaz.",
    "Kompozisyon: tek sahne; kahraman nesne ortadaki üçte birde büyük; ona bakan ya da dokunan, güçlü ifadeli (şaşkınlık, merak, utanç) tek yüz. En çok iki karakter. Whyley her kapakta var (omuzda, pervazda, masada), böylece kanal ızgarası tek bir gösteri gibi okunur.",
    "Kelimeler: 2–3 kelime, kapak başlığı stili (Lilita One, büyük harf, krem dolgu ve tek brand-lilac kelime, 14 px mürekkep kontur ve mürekkep gölge); üst üçte birde ortalı, y = 150'den başlar, en çok iki satır. Videonun başlığını tekrar etmez; şakayı ya da boşluğu kışkırtır (\"NOT FOR SNIFFING\", \"TINY HOLE?\").",
    "Boş bırak: üst 150 px ve alt dörtte bir önemli hiçbir şey taşımaz (YouTube başlığı ve izlenme sayısını bunların üstüne koyar).",
    "Halka: kahraman nesnenin çevresinde ring-hot elle çizilmiş halka, videodakiyle aynı.",
    "Renk: bölümün doygun arka planı kelimelerin arkasındaki üst üçü doldurur; özne sıcak kil; baskın renk asla bej ya da kahverengi değil.",
    "Her seferinde aynı: kelime konumu, boyutu ve yazı tipi her kapakta aynıdır; kanal ızgarası bir dizi gibi görünür.",
    "Rozet yok: kil V kapakta bulunmaz (raftaki başlık örterdi); her bölümü o kapatır.",
    "Nasıl yapılır: önce kapak kompozisyonu olarak sabit kare üretilir (üst üçte bir kelimeler için boş arka plan), sonra film3d/tools/whyley_cover.py ile kelimeler, halka ve başlık kontrolü eklenir.",
  ],
  examples: [
    { tag: "A", title: "NOT FOR SNIFFING", note: "şakayı tetikler", img: { src: "/whyley/cover-a.jpg", w: 900, h: 1600, alt: "Kapak A: NOT FOR SNIFFING" } as Img },
    { tag: "B", title: "TINY HOLE?", note: "merak boşluğu açar", img: { src: "/whyley/cover-b.jpg", w: 900, h: 1600, alt: "Kapak B: TINY HOLE?" } as Img },
  ],
  check: { src: "/whyley/cover-check.jpg", w: 1600, h: 1489, alt: "Kapak A için küçük boyut kontrol sayfası: tam boyut, kanal ızgarası ve Shorts rafı" } as Img,
  checkNote: "Küçük boyut kontrol sayfası (kapak A): tam boyut, kanal ızgarası ve Shorts rafı.",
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
    "Penny ve Nigel kısa replik atar; bölüm başına toplam en fazla iki konuşan plan, replik en fazla 8 kelime. Sam hiç konuşmaz. Geri kalan her şey Whyley'nin anlatımıdır.",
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

// Sections rendered after the built-in ones. Source: docs/konu-ve-senaryo-rehberi.md
// (Sürüm 1 · 5 Aralık 2026). Add new sections by appending to `extraSections`.
export type Block =
  | { kind: "table"; heading: string; head: string[]; rows: string[][]; note?: string }
  | { kind: "list"; heading: string; items: string[] }
  | { kind: "ordered"; heading: string; items: string[] }
  | { kind: "text"; heading: string; text: string };

export type ExtraSection = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  blocks: Block[];
};

export const extraSections: ExtraSection[] = [
  {
    id: "senaryo",
    eyebrow: "Sürüm 1 · 5 Aralık 2026",
    title: "Konu ve senaryo hattı",
    intro:
      "Her bölümün konusu ve senaryosu bu hattan geçer: konu avı, puan kartı, konu panosu, senaryo odası. Her karar Fatih ile birlikte onaylandı.",
    blocks: [
      {
        kind: "table",
        heading: "Onaylı kararlar",
        head: ["Konu", "Karar"],
        rows: [
          ["İzleyici", "Genel izleyici (13+), aile dostu ama \"çocuklara özel\" değil. Mizah iki katmanlı: çocuk görsel şakaya güler, yetişkin iğneli lafı yakalar."],
          ["Mizah", "Her bölümde en az bir fiziksel kil şakası (yalnız kilin yapabileceği: burun uzar, kopar, ters takılır) + Whyley'nin bir iki iğneli lafı. Absürt \"ya olsaydı\" anları yalnızca konu el verirse."],
          ["Konuşma", "Whyley anlatıcı. Penny ve Nigel kısa replik atar; bölüm başına en fazla iki konuşan plan. Sam hiç konuşmaz (bu da onun şakası)."],
          ["Set", "Varsayılan B, kesit maket. C, tam set yalnız açılış ve geniş planlarda. A, sade maket yakın planlarda ve Whyley'nin anlatım sayfalarında. Gerekçe: canlı ve sade fon tutuyor; detay arttıkça karakter tutarlılığı bozuluyor."],
          ["Konu sunumu", "Toplu konu panosu: her turda 40 civarı aday; Fatih seçer."],
          ["Konu avı", "Claude yürütür, yardımcı ajanlarla. Beyin fırtınası ChatGPT'de değil, claude.ai'de (Chrome, yeni sohbet)."],
          ["Platformlar", "İlham ve doygunluk için YouTube Shorts, TikTok, Instagram Reels."],
        ],
      },
      {
        kind: "table",
        heading: "1. Konu avı (bir tur): üç kaynak paralel çalışır",
        head: ["Kaynak", "Ne alınır", "Kim, nasıl"],
        rows: [
          ["Reddit merak toplulukları (explainlikeimfive, NoStupidQuestions, askscience, todayilearned) + Google \"insanlar şunu da soruyor\"", "İnsanların gerçekten sorduğu \"neden / nasıl\" soruları", "Soru avcısı ajan; site otomatik okumayı engellerse Claude Chrome'dan bakar"],
          ["YouTube Shorts, TikTok, Instagram Reels'te tutan hesaplar (Zack D. Films, Segment Zero ve benzerleri)", "Kalıp, konu değil: hangi nesne, cevaptaki sürpriz ne, başlık nasıl kurulmuş", "Claude, Chrome'dan"],
          ["claude.ai, yeni sohbet", "Dört kimlikle soru yağmuru", "Claude, Chrome'dan"],
        ],
      },
      {
        kind: "text",
        heading: "claude.ai kimlikleri",
        text: "Meraklı 10 yaşında çocuk · bilgi yarışması sunucusu · her şeyi söken bir mühendis · sakar bir yetişkin. Her kimlik sekiz alandan soru yazar: gündelik nesneler, vücut, yolculuk, yemek, hayvanlar, ev, spor, şehir. Sohbete kanalımız anlatılmaz; amaç bizim gibi düşünmeyen taze fikir.",
      },
      {
        kind: "ordered",
        heading: "Birleştirme (Claude)",
        items: [
          "Aynı soruları teke indir.",
          "Cevabı iki bağımsız kaynakla doğrula.",
          "Doygunluğa bak: her platformda sorunun 2–3 farklı yazılışını ara, son 12 ayda çıkan benzer videoları say.",
          "Her adaya bir komik an fikri yaz (hangi karakter ne yapar, hangi figüran girer) ve mekânını (hangi kesit maket) belirle.",
          "Puan kartıyla puanla, panoya koy. Çıktı: turda 40 civarı aday.",
        ],
      },
      {
        kind: "list",
        heading: "2. Puan kartı: kesin eleme yalnızca iki durumda",
        items: [
          "Cevap iki bağımsız kaynakla doğrulanamıyor.",
          "Konu, gerçek kurbanlarla ya da bir trajediyle dalga geçmeyi gerektiriyor.",
          "Elenenler silinmez: panoda \"Elenenler\" sekmesinde gerekçesiyle durur; yeni kaynak bulunursa geri döner.",
        ],
      },
      {
        kind: "table",
        heading: "Altı ölçüt, her biri 0–2 puan, toplam 12",
        head: ["Ölçüt", "2 puan", "1 puan", "0 puan"],
        rows: [
          ["Kanca", "Soru tek cümle, ilk saniyede \"gerçekten, neden?\" dedirtiyor", "Merak uyandırıyor ama uzun", "Açıklama gerektiriyor"],
          ["Tek nesne", "İlk karede gösterilecek somut bir şey var", "Nesne var ama küçük ya da belirsiz", "Soyut fikir"],
          ["Sürpriz", "Cevap beklentiyi tersine çeviriyor", "Cevap ilginç ama tahmin edilebilir", "Herkesin bildiği cevap"],
          ["Komik an", "Kadro ya da figüran için doğal bir şaka var", "Şaka var ama zayıf", "Şakayı zorla sokmak gerekiyor"],
          ["Kille anlatım", "Birkaç kesit maketle, Whyley'nin sayfalarıyla çizilir", "Birkaç zor sahne var", "Kalabalık ya da karmaşık sahne ister"],
          ["Tazelik", "Son 12 ayda 100 binden fazla izlenen benzer video yok", "1–2 böyle video", "3 ve üstü"],
        ],
      },
      {
        kind: "list",
        heading: "Taze açı ve gruplar",
        items: [
          "Tazelik neden değişti: ilk kural (üç platformda toplam 0–3 benzer video) 1. turda 47 konunun hepsine 0 verdi, çünkü gündelik sorular kopya videolarla dolu. 1. tur tur içi sıralamayla puanlandı (en az doymuş üçte bir 2, orta 1, en doymuş 0); 2. turdan itibaren yalnız 100 binden fazla izlenen rakip videolar sayılır.",
          "Taze açı: doymuş bir konuda bizim taze bir açımız varsa (örnek: Penny'nin kare pencereyi denemesi) tazelik puanına +1 (en çok 2). Tazelik tek başına bir konuyu batıramaz.",
          "Gruplar: Güçlü 9–12 · Orta 6–8 · Zayıf 0–5. Hepsi görünür; Fatih istediği gruptan seçer.",
          "Etiketler: kalıp (Why / How it works / What if) ve alan (vücut, yolculuk, yemek…). Arka arkaya aynı kalıp ya da alandan bölüm planlanmaz.",
        ],
      },
      {
        kind: "list",
        heading: "3. Konu panosu: aday kartı",
        items: [
          "Soru: İngilizce, başlık hâli (\"Why is there a tiny hole in airplane windows?\")",
          "Kısa cevap: Türkçe, 2 cümle",
          "Komik an ve hangi kadro üyesi ya da figüran",
          "Mekân: hangi kesit maket",
          "Puan: toplam ve altı ölçütün dökümü",
          "Doygunluk: YouTube / TikTok / Instagram sayıları",
          "İki kaynak linki",
          "Claude'un tek cümlelik yorumu",
          "Tur ve tarih",
        ],
      },
      {
        kind: "text",
        heading: "Panonun düzeni ve Fatih'in seçimi",
        text: "Ayrı bir sayfa (claude.ai artifact); her tur yeni adaylar aynı panoya eklenir, eskiler kalır. Güçlü / Orta / Zayıf / Elenenler sekmeleri, kalıba ve alana göre süzme. Fatih karta \"Seç\" der, isterse not düşer (\"bunu Sam'le yap\"). Seçimler ve notlar sayfanın kendi veritabanında durur; Claude oradan okur. Seçilenler \"Sıradaki bölümler\" listesine düşer, senaryoya buradan sırayla geçilir.",
      },
      {
        kind: "text",
        heading: "4. Senaryo odası: bilgi notu",
        text: "Konunun 5–8 doğrulanmış maddesi, her biri kaynaklı. Emin olunmayan sayı ve iddialar ayrı bir \"söylenmeyecekler\" listesinde.",
      },
      {
        kind: "table",
        heading: "İskelet (30–45 sn; anlatım 85–110 kelime)",
        head: ["Süre", "Ne olur"],
        rows: [
          ["0–1 sn", "El, kil topu sete vurur, top bölümün nesnesine dönüşür; soru ekranda (hook yazısı)"],
          ["1–4 sn", "Whyley soruyu sorar (kanca); ekranda konuşan plan"],
          ["4–12 sn", "Komik an: fiziksel kil şakası, kadrodan biri"],
          ["12–30 sn", "Cevap: 3–5 hızlı vuruş, her 2–3 saniyede yeni plan; Whyley kapağını açar, kesit ve diyagram sayfalardan çıkar; figüranlar konuya göre girer; araya Whyley'nin bir iki iğneli lafı"],
          ["30–38 sn", "Ödül: cevap kancayı kapatır, baştaki şakaya geri dönülür (callback)"],
          ["Son (~3 sn)", "Whyley ekranda \"Stay wily.\"; el sahneyi ezip topa çevirir, top V'ye döner"],
        ],
      },
      {
        kind: "ordered",
        heading: "Dört yazım turu",
        items: [
          "Claude tam metni yazar: plan listesi, mekân, replikler, anlatım, ekran yazısı.",
          "claude.ai (Chrome, temiz sohbet): \"bu şakaları daha komik yap, her birine üç alternatif ver.\"",
          "Eleştirmen ajan: sıkılgan bir 13 yaşındaki gibi okur; \"burada kaydırırdım\", \"bunu anlamadım\", \"bu bilgi yanlış\" notları düşer.",
          "Claude birleştirir: ikinci taslak.",
        ],
      },
      {
        kind: "table",
        heading: "Senaryonun biçimi",
        head: ["#", "Süre", "Set (A/B/C) ve mekân", "Görüntü", "Ses (anlatım / replik / efekt)", "Ekran yazısı"],
        rows: [],
        note: "Tablonun altında: kullanılan kadro ve figüranlar, müzik ruh hâli (tema / merak / neşeli / gerilim), kaynaklar. Metin ve plan listesi tek sayfada Fatih'e gelir; bu aşamada görsel üretilmemiştir, para harcanmamıştır. Onaydan sonra üretime geçilir.",
      },
      {
        kind: "list",
        heading: "Mizah kuralları",
        items: [
          "Şaka karakterden doğar: Penny sakar ve bariz yanlışı yapar; Nigel kendinden emin şekilde yanılır ve düzeltilir; Sam kayıtsız, konuşmaz, kameraya bakar.",
          "Komik kelime cümlenin sonuna gelir. Şaka açıklanmaz. Genel değil somut şaka.",
          "Figüran şakası konuya ait olur (pilotun anonsu, doktorun teşhisi).",
          "Her bölümde herkes olmak zorunda değil: Whyley + bir ya da iki kadro üyesi + 0–2 figüran.",
          "Gerçek kişilerle ve kurbanlarla dalga geçilmez; aşağı değil yukarı ya da absürde vurulur.",
        ],
      },
      {
        kind: "list",
        heading: "Konuşma kuralları",
        items: [
          "Whyley: anlatıcı; ekranda konuştuğu planlar açılış sorusu ve \"Stay wily.\"",
          "Penny ve Nigel: bölüm başına toplam en fazla iki konuşan plan, replik en fazla 8 kelime.",
          "Sam: hiç konuşmaz.",
          "Penny ve Nigel'in sesleri ElevenLabs Voice Design ile tasarlanır, yalnız onlar için kullanılır.",
        ],
      },
      {
        kind: "text",
        heading: "İnsan kararında kalanlar",
        text: "Konu seçimi, olgu doğrulamasının son kontrolü, senaryo onayı, ilk kare ve kapak onayı, yükleme: Fatih. Otomasyon üretimi hızlandırır, bu kararları almaz.",
      },
    ],
  },
];

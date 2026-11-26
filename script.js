// ===== YARDIMCI FONKSİYONLAR VE VERİLER =====
const $ = (s) => document.querySelector(s),
  fm = (n) => n.toLocaleString("tr-TR") + " ₺";
const COLL = ["Zeugma", "Antep Klasik", "Nomad", "Pamuk Modern"],
  STY = ["Klasik", "Modern", "Kilim", "Vintage"],
  SZ = [
    ["80×150", 0.45],
    ["120×180", 0.75],
    ["160×230", 1],
    ["200×290", 1.55],
  ];

// Ürün listesi: ad - koleksiyon - tarz - fiyat - görsel dosyası - etiketler - kenar rengi
// Görseller halilar/ klasöründe. Kenar rengi 3D odada halının yan yüzü için kullanılır.
const P = [
  ["Zeugma Medalyon", 0, 0, 4890, "zeugma-medalyon", "be", "#5d4142"],
  ["Nar Çiçeği", 1, 3, 3290, "nar-cicegi", "b", "#834032"],
  ["Gece Mavisi", 0, 0, 5450, "gece-mavisi", "es", "#404c67"],
  ["Kum Geometrik", 3, 1, 2790, "kum-geometrik", "n", "#5b4d42"],
  ["Zeytin Blok", 3, 1, 3150, "zeytin-blok", "ns", "#54562f"],
  ["Bakır Kilim", 2, 2, 2190, "bakir-kilim", "b", "#3f1d0d"],
  ["Toprak Kilim", 2, 2, 2390, "toprak-kilim", "n", "#1a161e"],
  ["Bahar Dalı", 1, 1, 2990, "bahar-dali", "s", "#485241"],
  ["Eski Kırmızı", 0, 3, 6200, "eski-kirmizi", "e", "#5a4d4a"],
  ["Sis Gri", 3, 1, 3590, "sis-gri", "bs", "#6c6969"],
  ["Hardal Yolu", 2, 2, 2490, "hardal-yolu", "s", "#49350f"],
  ["Kervan", 1, 0, 4190, "kervan", "ne", "#5b5659"],
];
const src = (i) => `halilar/${P[i][4]}.webp`;
const ty = () => 0,
  T = (t) => P.map((_, i) => i).filter((i) => P[i][5].includes(t)),
  pz = (i, s) => Math.round((P[i][3] * SZ[s][1]) / 10) * 10,
  old = (n) => Math.round(n / 0.85 / 10) * 10;

// Küçük çizim ikonlar
const IC = {
  x: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  plus: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',
  arrow: '<svg class="i ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  dia: '<svg class="dm" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0 10 5 5 10 0 5Z"/></svg>',
  persp:
    '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17 12 21 21 17 12 13Z"/><path d="M3 17V8l9-4 9 4v9"/></svg>',
  top: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="1.5"/><rect x="8" y="7" width="8" height="10"/></svg>',
};

// Logo (SVG olarak çiziliyor)
const logo = (c) =>
  `<svg class="lg ${c || ""}" viewBox="0 0 340 64" aria-label="Demo Şirket"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path class="d" pathLength="1" d="M32 4 60 32 32 60 4 32Z"/><path class="d" pathLength="1" stroke="#F9C909" d="M32 15 49 32 32 49 15 32Z"/><path class="d" pathLength="1" stroke="#F9C909" d="M32 26 38 32 32 38 26 32Z"/></g><text class="t" x="76" y="35" font-family="Cormorant Garamond,Georgia,serif" font-size="30" font-weight="600" fill="currentColor" letter-spacing="1.5">DEMO ŞİRKET</text><text class="t" x="77" y="53" font-size="9.5" letter-spacing="4.2" fill="#F9C909" font-family="Inter,sans-serif">GAZİANTEP HALI</text></svg>`;

// Halı görseli
const rug = (_a, _b, i) =>
  `<img src="${src(i)}" alt="${P[i][0]} halısı" loading="lazy" decoding="async" draggable="false">`;

// Ürün kartı
const card = (i) => {
  const p = P[i];
  return `<a class="cd" href="#urun-${i}"><span class="bd">%15</span><div class="im">${rug(p[4], ty(p[2]), i)}</div><div class="nm">${p[0]}</div><div class="pr">${fm(p[3])}<s>${fm(old(p[3]))}</s></div></a>`;
};

// Menü ve bölüm içerikleri
const CD = [
    "Antik mozaiklerden doğan medalyon desenler. Salonunuza yüzyılların zarafetini taşır.",
    "Antep’in kökleşmiş el sanatı. Nar çiçeği ve dal motifleriyle sıcacık bir ev hissi verir.",
    "Göçebe kilim geleneğinden gelen cesur çizgiler. Sade odalara karakter katar.",
    "Yumuşak dokulu sade renkler. Modern evlerin sessiz lüksü bu koleksiyonda.",
  ],
  SD = [
    "Zamansız medalyonlar. Her kuşağın sevdiği desenler.",
    "Temiz çizgiler ve dengeli renkler. Bugünün evlerine göre.",
    "Dokuması en zor desenlerden biri. Her sırada bir hikâye saklı.",
    "Yıllanmış hissi veren yumuşak tonlar. Karakterli ve sıcak.",
  ];
const ID = P.map((_, j) => j);
const MN = [
  [
    "Koleksiyona Göre Halılarımız",
    COLL.map((n, i) => [n, "liste-c" + i, CD[i], ID.filter((j) => P[j][1] == i).slice(0, 3)]),
  ],
  [
    "Tarza Göre Halılarımız",
    STY.map((n, i) => [n, "liste-s" + i, SD[i], ID.filter((j) => P[j][2] == i).slice(0, 3)]),
  ],
  [
    "Çok Satanlar",
    T("b").map((i) => [
      P[i][0],
      "urun-" + i,
      `${COLL[P[i][1]]} koleksiyonunun en çok sevilen parçası. Bu hafta yüzlerce evin yeni halısı oldu.`,
      [i, ...ID.filter((j) => j != i && P[j][1] == P[i][1])].slice(0, 3),
    ]),
  ],
  [
    "Toptan Satın Alım",
    [
      [
        "Toptan fiyat listesi",
        "liste-toptan",
        "Fabrika çıkışlı özel fiyatlar. Otel ofis ve mağaza projeleriniz için.",
        [0, 2, 5],
      ],
      [
        "Özel ölçü ve renk",
        "liste-toptan",
        "Mekanınıza göre dokunan halılar. Ölçüyü ve rengi siz belirlersiniz.",
        [3, 4, 6],
      ],
      [
        "Teklif iste",
        "liste-toptan",
        "Formu doldurun. Aynı gün içinde size özel bir teklifle dönelim.",
        [1, 7, 9],
      ],
    ],
  ],
];
const SEC = [
  [
    "Çok Satanlar",
    "Yıllardır en çok sizin seçtiğiniz halılar burada. Her biri yüzlerce evde sınanmış ve sevilmiş. Siz de bu güvenilir klasiklerden birini seçin ve evinize sıcaklık katın.",
    "b",
    "cok",
  ],
  [
    "Yeni Gelenler",
    "Bu sezon tezgâhtan yeni inen tasarımlar. Ustalarımız haftalarca emek verdi. Modern salonlara uyum sağlayan bu desenleri herkesten önce siz keşfedin.",
    "n",
    "yeni",
  ],
  [
    "Size Özel",
    "Zevkinize göre seçtiğimiz bu halılar sadece sizin için burada. Renkleri ve dokuları birbiriyle konuşur. Evinizde sizi yansıtan bir köşe yaratmanın tam zamanı.",
    "s",
    "ozel",
  ],
  [
    "En Seçkin Halılar",
    "En uzun sürede dokunan en ince işçilikli parçalar. Koleksiyon değeri taşır ve nesilden nesile geçer. Evinizin en özel köşesi bu halıları hak ediyor.",
    "e",
    "seckin",
  ],
];
const LK = {
  cok: ["Çok Satanlar", "b"],
  yeni: ["Yeni Gelenler", "n"],
  ozel: ["Size Özel", "s"],
  seckin: ["En Seçkin Halılar", "e"],
};
const FAQ = [
  [
    "Halılarınız nerede üretiliyor",
    "Tüm halılarımız Gaziantep’teki kendi fabrikamızda dokunur. Yerli yün ve pamuk iplik kullanırız. Her halı sevkiyattan önce ustalarımızın gözünden geçer.",
  ],
  [
    "Kargo ne kadar sürer",
    "Stoktaki ürünler 2 ile 4 iş gününde kapınıza gelir. Özel ölçü siparişler 2 ile 3 hafta sürer. Kargo ücretsiz ve sigortalıdır.",
  ],
  [
    "İade ve değişim mümkün mü",
    "Teslimattan sonra 14 gün içinde kullanılmamış halıyı ücretsiz iade edebilirsiniz. Halıyı kapınızdan biz alırız.",
  ],
  [
    "Özel ölçü ve renk üretiyor musunuz",
    "Evet üretiyoruz. Ölçüyü ve rengi siz söyleyin. Size özel teklif hazırlayıp üretim sürecini adım adım paylaşalım.",
  ],
  [
    "Toptan alımda minimum adet nedir",
    "Toptan siparişlerde minimum 10 adet ya da 50 metrekare uygulanır. Teklif formundan bize ulaşabilirsiniz.",
  ],
  [
    "Halımı nasıl temizlemeliyim",
    "Haftada bir elektrikli süpürge yeterlidir. Leke olursa nemli bezle hafifçe silin. Yıkamak için bize danışın.",
  ],
  [
    "Bu site gerçek satış yapıyor mu",
    "Hayır. Bu site bir tasarım demosudur. Ödeme alınmaz ve sipariş oluşturulmaz.",
  ],
];
let cart = [],
  ps = { i: -1, s: 2, q: 1 },
  tt;

// ===== SAYFALAR =====
const tick = () => {
  const t = [
    "ÜCRETSİZ KARGO",
    "TÜM ÜRÜNLERDE %15 İNDİRİM",
    "FABRİKADAN DOĞRUDAN FİYAT",
    "14 GÜN İADE",
    "ÖZEL ÖLÇÜ ÜRETİM",
  ]
    .map((x) => `<span>${x}</span>`)
    .join(IC.dia);
  return `<div class="mq" aria-hidden="true"><div class="mt">${t}${IC.dia}${t}${IC.dia}</div></div>`;
};
const sh = (k, t, l) => `<h2 class="hd2">${t}</h2><p class="lead">${l}</p>`;
const faqs = (a) =>
  a
    .map(
      (f) =>
        `<details><summary><span>${f[0]}</span><i class="pm" aria-hidden="true"></i></summary><div class="ans"><p>${f[1]}</p></div></details>`,
    )
    .join("");
const box = (a, c) =>
  `<div class="${c}">${a.map((x) => `<div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("")}</div>`;
function home() {
  return (
    `<div class="bgv" id="bgv" aria-hidden="true"><div class="bgv-screen"><video id="hv" muted playsinline preload="auto" poster="video/ilk-kare.jpg"><source src="video/acilan-hali.mp4" type="video/mp4"></video></div><div class="bgv-shade"></div></div>
<div class="onv">
<section class="h3" id="h3" aria-label="Kampanya">
<div class="h3-stage">
  <div class="h3-in">
    <div class="h3-copy"><h1>Tüm ürünlerde<br><em>%15 indirim</em></h1><p>Evinizin ilk adımı bir halıyla başlar. Kendi fabrikamızda dokuduğumuz her halıyı bu sezon %15 indirimle sunuyoruz. Çünkü evinizin en güzel haline layıksınız.</p><a class="btn" href="#liste-tum">Koleksiyonu keşfet</a></div>
    <div class="fl3">${[0, 2, 5].map((i) => `<div class="hc">${card(i)}</div>`).join("")}</div>
  </div>
  <div class="h3-cue" aria-hidden="true"><span></span>Kaydırın</div>
</div>
</section>
<div class="tr"><div class="w">${[
      ["Fabrika çıkışlı fiyat", "Aracı yok. Üreticiden size doğrudan."],
      ["Ücretsiz kargo", "81 ile sigortalı ve özenli teslimat."],
      ["14 gün iade", "Beğenmezseniz halıyı kapınızdan alırız."],
      ["Özel ölçü", "Mekanınıza göre sizin için dokuruz."],
    ]
      .map((x) => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`)
      .join("")}</div></div>
<section class="sec">${sh("Koleksiyonlarımız", "Evinizin ruhunu seçin", "Dört koleksiyon dört farklı hikâye. Hangisi sizin evinize hitap ediyor. Birine dokunun ve içinde kaybolun.")}<div class="cl">${COLL.map(
      (n, i) => {
        const j = P.findIndex((p) => p[1] == i);
        return `<a href="#liste-c${i}"><div class="im">${rug(P[j][4], ty(P[j][2]), j)}</div><h3>${n}</h3><p>${CD[i]}</p></a>`;
      },
    ).join("")}</div></section>` +
    SEC.map(
      (x, i) =>
        `<section class="sec ${i % 2 ? "" : "alt"}"><div class="sc ${i % 2 ? "r" : ""}"><div class="tx"><h2>${x[0]}</h2><p>${x[1]}</p><a class="l" href="#liste-${x[3]}">Tümünü gör</a></div><div class="pg" style="--n:${T(x[2]).length}">${T(x[2]).map(card).join("")}</div></div></section>`,
    ).join("") +
    `<section class="sec">${sh("Üretim", "Bir halı nasıl doğar", "Siparişinizin yolculuğu aylar öncesinden başlar. Her adımda sizin için titizlenen ellere bir göz atın.")}<div class="pc">${[
      [
        "01",
        "İplik seçimi",
        "En kaliteli yerli yün ve pamuk elle seçilir. Dokunuşu yumuşak ve dayanıklı olsun diye.",
      ],
      ["02", "Desen tasarımı", "Ustalarımız deseni kâğıda çizer. Her motifin bir anlamı vardır."],
      ["03", "Dokuma", "Tezgâhta haftalarca düğüm atılır. Her düğüm elle ve özenle."],
      ["04", "Son kontrol", "Halı yıkanır taranır ve ölçülür. Ancak kusursuzsa size gönderilir."],
    ]
      .map((x) => `<div><b>${x[0]}</b><h3>${x[1]}</h3><p>${x[2]}</p></div>`)
      .join("")}</div></section>
<section class="bn ph tk"><h2 class="sw">${["Mekanınıza", "özel", "üretim"].map((w, k) => `<span style="--k:${k}"><b>${w}</b></span>`).join(" ")}</h2><p>Otel ofis restoran ya da mağaza projeleriniz için fabrikadan doğrudan fiyat alın. Ölçüyü rengi ve deseni birlikte belirleyelim. Size özel bir teklif hazırlayalım.</p><a class="btn tkb" href="#liste-toptan"><span>Teklif isteyin</span>${IC.arrow}</a></section>
<section class="sec">${sh("Müşterilerimiz", "Evlerine konuk olduğumuz insanlar", "Halılarımız binlerce evde yaşıyor. Hikâyemizi onların sözlerinden dinleyin.")}<div class="tm">${[
      ["Salonumun havası değişti. Misafirlerim önce halıya bakıyor.", "Elif K. Ankara"],
      ["Ölçüyü kendi odama göre dokudular. Hiç beklemediğim bir özen gördüm.", "Murat A. İzmir"],
      ["Kargo özenliydi ve halı fotoğraftan bile güzel. Kesinlikle tavsiye ederim.", "Zeynep T. İstanbul"],
    ]
      .map((x) => `<div><p>${x[0]}</p><b>${x[1]}</b></div>`)
      .join("")}</div></section>
<section class="story"><div class="w"><div><h2>Tezgâhtan evinize aracısız.</h2><p>Gaziantep’in dokuma geleneğini modern tasarımla buluşturuyoruz. Her halı kendi atölyemizde dokunur ve doğrudan size gönderilir. Siz sadece güzel bir eve odaklanın.</p><br><a class="btn" href="#hakkimizda">Hikâyemizi okuyun</a></div><div class="st"><div><b>40+</b>yıllık tecrübe</div><div><b>120</b>usta dokumacı</div><div><b>3</b>kuşak üretici</div><div><b>81</b>ile teslimat</div></div></div></section>
</div>
<section class="sec solid" id="sss"><div class="faq"><h2>Sıkça Sorulan Sorular</h2>${faqs(FAQ.slice(0, 4))}<p style="text-align:center;margin-top:24px"><a class="l" href="#yardim">Tüm yardım konuları</a></p></div></section>
<section class="sec alt solid"><div class="nl"><h2 class="hd2">Yeni desenlerden ilk siz haberdar olun</h2><p class="lead" style="margin-bottom:20px">Yeni koleksiyonlar ve size özel indirimler eposta kutunuza ilk sizin için gelsin.</p><div><input placeholder="Eposta adresiniz"><button class="btn" onclick="toast('Demo site. Abonelik oluşturulmaz.')">Demo abone ol</button></div></div></section>`
  );
}
const pgh = (k, t, l, b) =>
  `<section class="pgh"><div class="w"><h1>${t}</h1><p>${l}</p></div></section>${b}`;
const about = () =>
  pgh(
    "Hakkımızda",
    "Üç kuşaktır aynı tezgâhta",
    "Demo Şirket Gaziantep’in kalbinde doğdu. Dedemizin tek tezgâhlı atölyesi bugün yüz yirmi ustanın çalıştığı bir fabrikaya dönüştü. Değişmeyen tek şey var. Her halıyı hâlâ bir sanat eseri gibi dokuyoruz.",
    `<section class="sec">${sh("Değerlerimiz", "Bizi biz yapan dört söz", "Halıya bakışımız bu dört sözle özetlenir. Sizin için de aynısını vadediyoruz.")}${box(
      [
        ["Emek", "Her düğüm elle atılır. Acele etmeyiz çünkü iyi şey zaman ister."],
        ["Doğal iplik", "Yerli yün ve pamuk kullanırız. Ailenizin sağlığı için en saf olanı seçeriz."],
        ["Dürüst fiyat", "Aracı yok. Fabrikadan doğrudan size hak ettiğiniz fiyatı sunarız."],
        ["Size özen", "Siz bizim için bir sipariş numarası değilsiniz. Evimize gelen bir misafirsiniz."],
      ],
      "g4",
    )}</section><section class="sec alt">${sh("Yolculuğumuz", "Küçük atölyeden büyük fabrikaya", "Yıllar içinde büyüdük ama özümüzü hiç değiştirmedik.")}<div class="tl">${[
      ["1985", "Dedemiz Gaziantep çarşısında tek tezgâhla ilk halısını dokudu."],
      ["2001", "Atölye büyüdü. Kendi fabrikamız kuruldu ve yirmi usta işbaşı yaptı."],
      ["2015", "Halılarımız dünyanın onlarca ülkesine ulaşmaya başladı."],
      ["2026", "Kapımız size açıldı. Artık fabrikamız bir tık uzağınızda."],
    ]
      .map((x) => `<div><b>${x[0]}</b><p>${x[1]}</p></div>`)
      .join(
        "",
      )}</div></section><section class="bn"><h2>Fabrikamızı ziyaret edin</h2><p>Tezgâhların başında dokuma sürecini yakından izleyin. Size bir fincan Antep kahvesi ikram edelim.</p><a class="btn" href="#iletisim">Bize ulaşın</a></section>`,
  );
const contact = () =>
  pgh(
    "İletişim",
    "Sizi dinlemek istiyoruz",
    "Bir sorunuz mu var. Özel bir ölçü mü düşünüyorsunuz. Ya da sadece merhaba mı demek istiyorsunuz. Her mesajı bizzat biz okur ve aynı gün yanıtlarız.",
    `<section class="sec">${box(
      [
        ["Adres", "Şehitkamil Organize Sanayi Bölgesi 12. Cadde No 7 Gaziantep"],
        ["Telefon", "+90 342 000 00 00"],
        ["Eposta", "info@demosirket.com"],
        ["Çalışma saatleri", "Pazartesi ile Cumartesi 09.00 ile 18.00 arası"],
      ],
      "g4",
    )}<div class="two" style="margin-top:50px"><div><h2 style="font-size:50px;margin-bottom:8px">Bize yazın</h2><p class="mut">Formu doldurun. Size en kısa sürede dönelim.</p><input placeholder="Adınız"><input placeholder="Eposta adresiniz"><input placeholder="Konu"><textarea placeholder="Mesajınız"></textarea><button class="btn" onclick="toast('Demo site. Mesaj gönderilmez.')">Demo gönder</button></div><div class="sum"><h3 style="font-size:37.5px">Showroom ve fabrika</h3><p class="mut">Halıları dokunarak seçmek ister misiniz. Gaziantep’teki showroomumuza bekleriz.</p><p>Her ziyaretçiye bir uzman eşlik eder. Evinizin fotoğrafını getirirseniz size en uygun deseni birlikte buluruz.</p><br><button class="btn o" onclick="fab('wa')">WhatsApp ile yazın</button></div></div></section>`,
  );
const help = () =>
  pgh(
    "Yardım ve Destek",
    "Size nasıl yardımcı olabiliriz",
    "Aradığınız cevap burada olabilir. Bulamazsanız destek ekibimiz bir mesaj uzağınızda.",
    `<section class="sec">${sh("Konular", "Sık başvurulan başlıklar", "Altı başlıkta en çok merak edilenleri topladık.")}${box(
      [
        [
          "Sipariş ve ödeme",
          "Siparişiniz onaylanınca size haber veririz. Ödeme seçenekleri satın alma sayfasında yer alır.",
        ],
        [
          "Kargo ve teslimat",
          "Tüm halılar sigortalı gönderilir. Stoktaki ürünler 2 ile 4 iş gününde elinizde.",
        ],
        ["İade ve değişim", "14 gün içinde ücretsiz iade hakkınız var. Halıyı kapınızdan alırız."],
        [
          "Halı bakımı",
          "Haftalık süpürme ve nemli bezle leke silme yeterlidir. Derin temizlik için bize danışın.",
        ],
        ["Özel ölçü", "Odanıza göre halı dokuyoruz. Ölçüyü söyleyin rengi birlikte seçelim."],
        [
          "Toptan satış",
          "Otel ofis ve mağaza projelerine özel fiyat veriyoruz. Teklif formunu doldurmanız yeterli.",
        ],
      ],
      "g3",
    )}</section><section class="sec alt"><div class="faq"><h2>Sıkça Sorulan Sorular</h2>${faqs(FAQ)}</div></section><section class="bn"><h2>Hâlâ yardıma mı ihtiyacınız var</h2><p>Destek ekibimiz hafta içi her gün size yardımcı olmaktan mutluluk duyar. Bize hemen ulaşın.</p><a class="btn" href="#iletisim">İletişime geçin</a></section>`,
  );

// Liste sayfası
function list(k) {
  let t = "Tüm Halılar",
    ids = P.map((_, i) => i);
  if (/^c\d$/.test(k)) {
    t = COLL[k[1]] + " Koleksiyonu";
    ids = ids.filter((i) => P[i][1] == k[1]);
  } else if (/^s\d$/.test(k)) {
    t = STY[k[1]] + " Halılar";
    ids = ids.filter((i) => P[i][2] == k[1]);
  } else if (LK[k]) {
    t = LK[k][0];
    ids = T(LK[k][1]);
  } else if (k == "toptan") t = "Toptan Satın Alım";
  return `<section class="sec"><div class="w"><h1 class="lh">${t}</h1><p class="lc">${ids.length} halı</p>${k == "toptan" ? `<div class="sum" style="margin-bottom:34px"><h3 style="font-size:32.5px">Fabrika fiyatıyla toptan alım</h3><p class="mut">Otel ofis ve mağazalar için minimum 10 adet siparişte özel fiyat. Ölçüyü rengi ve deseni birlikte belirleyelim.</p><input placeholder="Firma adı"><input placeholder="Telefon"><button class="btn" onclick="toast('Demo site. Teklif talebi gönderilmez.')">Demo teklif iste</button></div>` : ""}<div class="pg ls">${ids.map(card).join("")}</div></div></section>`;
}

// Ürün sayfası
// Ölçü seçicideki küçük dikdörtgen halının gerçek oranını gösterir
const szIcon = (s) => {
  const [w, l] = SZ[s][0].split("×").map(Number),
    k = 26 / 290;
  return `<svg class="sz-i" viewBox="0 0 30 22" aria-hidden="true"><rect x="${(30 - l * k) / 2}" y="${(22 - w * k) / 2}" width="${l * k}" height="${w * k}" rx="1"/></svg>`;
};
function prod(i) {
  if (!P[i]) return home();
  if (ps.i != i) ps = { i, s: 2, q: 1 };
  const p = P[i],
    n = pz(i, ps.s),
    rel = P.map((_, j) => j)
      .filter((j) => j != i && P[j][1] == p[1])
      .slice(0, 4);
  return `<section class="sec pdp"><div class="pv">
<div class="vw" id="vw" data-mode="room">
  <div class="vw-frame">
    <div class="vw-stage"><canvas id="vc" role="img" aria-label="${p[0]} halısının oda içindeki 3D görünümü"></canvas><div class="vw-dims" id="vd" aria-hidden="true"></div><div class="vw-load" id="vl">Oda hazırlanıyor</div></div>
    <div class="vw-flat">${rug(p[4], ty(p[2]), i)}</div>
    <div class="vw-bar">
      <div class="seg" role="group" aria-label="Görünüm"><button class="on" data-m="room" aria-pressed="true" onclick="vMode('room')">Odada gör</button><button data-m="flat" aria-pressed="false" onclick="vMode('flat')">Yakından</button></div>
      <div class="seg cam" role="group" aria-label="Kamera açısı"><button class="on" data-c="persp" aria-pressed="true" onclick="vCam('persp')" aria-label="Perspektif bakış">${IC.persp}</button><button data-c="top" aria-pressed="false" onclick="vCam('top')" aria-label="Üstten bakış">${IC.top}</button></div>
    </div>
  </div>
  <p class="vw-note" id="vn">Oda 5 × 4 metre. Odayı çevirmek için sürükleyin.</p>
</div>
<div class="buy"><h1>${p[0]}</h1><p class="meta">${COLL[p[1]]} koleksiyonu. ${STY[p[2]]} tarz.</p><div class="pp" id="pp">${fm(n)} <s>${fm(old(n))}</s></div>
<div class="szh"><b>Ölçü</b><span>Seçtiğiniz ölçü odada canlı değişir.</span></div>
<div class="szs" role="group" aria-label="Ölçü seçimi">${SZ.map((z, j) => `<button class="${j == ps.s ? "on" : ""}" aria-pressed="${j == ps.s}" onclick="pick(${j})">${szIcon(j)}<span>${z[0].replace("×", " × ")} cm</span></button>`).join("")}</div>
<div class="qt" role="group" aria-label="Adet"><button onclick="qty(-1)" aria-label="Bir azalt">${IC.minus}</button><b id="qn" aria-live="polite">${ps.q}</b><button onclick="qty(1)" aria-label="Bir artır">${IC.plus}</button></div>
<div class="acts"><button class="btn o" onclick="add(${i})">Sepete ekle</button><button class="btn" onclick="add(${i},1)">Hemen al</button></div>
<p class="mut">Gaziantep’te kendi atölyemizde sizin için dokundu. Yoğun havı ayağınıza yumuşak bir dokunuş sunar. Leke tutmayan yapısıyla yıllarca ilk günkü gibi kalır. Kampanya boyunca %15 indirimle sizin.</p>
<ul class="sp"><li>Yün ve pamuk karışımı doğal iplik</li><li>Gaziantep’te elde dokundu</li><li>Ücretsiz kargo ve 14 gün iade</li><li>Beğenmezseniz halıyı kapınızdan alırız</li></ul></div></div>${rel.length ? `<div class="w rel"><h2>Aynı koleksiyondan</h2><div class="pg ls">${rel.map(card).join("")}</div></div>` : ""}</section>`;
}

// Satın alma sayfası (DEMO SATIN ALMA butonu burada)
const tot = () => cart.reduce((a, c) => a + pz(c.i, c.s) * c.q, 0);
function pay() {
  return `<section class="sec"><div class="pv" style="grid-template-columns:1fr 1fr"><div><h1>Satın Alma</h1><p class="mut">Teslimat bilgilerinizi girin. Bu bir demodur ve bilgileriniz kaydedilmez.</p><input placeholder="Ad soyad"><input placeholder="Telefon"><input placeholder="Adres"><input placeholder="Şehir"></div><div class="sum"><h3 style="font-size:32.5px">Sipariş özeti</h3>${cart.length ? cart.map((c) => `<div class="r"><span>${P[c.i][0]} ${SZ[c.s][0]} x ${c.q}</span><b>${fm(pz(c.i, c.s) * c.q)}</b></div>`).join("") + `<div class="r"><b>Toplam</b><b>${fm(tot())}</b></div><button class="btn big" onclick="toast('Bu bir demo sitedir. Ödeme alınmaz ve sipariş oluşturulmaz.')">DEMO SATIN ALMA</button>` : `<p class="mut" style="margin-top:12px">Sepetiniz boş. <a class="l" href="#liste-tum">Halılara göz atın</a></p>`}</div></div></section>`;
}
function show(v, top) {
  if (V) V.dispose();
  $("#m").innerHTML = v;
  if (top !== 0) scrollTo(0, 0);
  reveal();
  if ($("#vc")) viewer(ps.i);
  if ($("#h3")) heroInit();
}
// Sayfa geçişi: tarayıcı destekliyorsa yumuşak geçiş
let firstRoute = true;
function go(fn) {
  if (firstRoute || !document.startViewTransition || RM.matches) {
    firstRoute = false;
    return fn();
  }
  document.startViewTransition(fn);
}
// Kaydırdıkça öğeleri yumuşakça gösterir
function reveal() {
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.1 },
  );
  document.querySelectorAll(".pg .cd,.cl a,.tk").forEach((el, i) => {
    el.classList.add("rv");
    el.style.transitionDelay = (i % 4) * 60 + "ms";
    io.observe(el);
  });
  setTimeout(
    () => document.querySelectorAll(".rv:not(.in):not(.tk)").forEach((e) => e.classList.add("in")),
    4000,
  );
}
// Mobil menüyü aç kapat
function mm() {
  const o = document.body.classList.toggle("mopen");
  $("#sh").classList.toggle("on", o);
  $("#dr").classList.remove("on");
}

// Sayfa yönlendirme (adres çubuğundaki # kısmına göre)
function route() {
  const h = location.hash.slice(1);
  document.querySelectorAll("nav li").forEach((l) => l.classList.remove("open"));
  drawer(0);
  go(() => {
    if (h.startsWith("urun-")) show(prod(+h.slice(5)));
    else if (h.startsWith("liste-")) show(list(h.slice(6)));
    else if (h == "odeme") show(pay());
    else if (h == "hakkimizda") show(about());
    else if (h == "iletisim") show(contact());
    else if (h == "yardim") show(help());
    else show(home());
  });
}
function pick(s) {
  ps.s = s;
  document.querySelectorAll(".szs button").forEach((b, j) => {
    b.classList.toggle("on", j == s);
    b.setAttribute("aria-pressed", j == s);
  });
  const n = pz(ps.i, s),
    pp = $("#pp");
  if (pp) {
    pp.innerHTML = `${fm(n)} <s>${fm(old(n))}</s>`;
    pulse(pp);
  }
  if (V) V.size(s);
}
function qty(d) {
  ps.q = Math.max(1, ps.q + d);
  const q = $("#qn");
  if (q) {
    q.textContent = ps.q;
    pulse(q);
  }
}
// Değişen bir değeri kısa bir hareketle belli eder
function pulse(el) {
  el.classList.remove("bump");
  void el.offsetWidth;
  el.classList.add("bump");
}

// Sepet işlemleri
function add(i, go) {
  const k = cart.find((c) => c.i == i && c.s == ps.s);
  k ? (k.q += ps.q) : cart.push({ i, s: ps.s, q: ps.q });
  upd();
  pulse($("#cn"));
  go ? (location.hash = "odeme") : (drawer(1), toast("Sepete eklendi"));
}
function upd() {
  $("#cn").textContent = cart.reduce((a, c) => a + c.q, 0);
  $("#dl").innerHTML = cart.length
    ? cart
        .map(
          (c, j) =>
            `<div class="ln"><div class="im">${rug(P[c.i][4], ty(P[c.i][2]), c.i)}</div><div><b>${P[c.i][0]}</b><br>${SZ[c.s][0]} cm ${c.q} adet<br>${fm(pz(c.i, c.s) * c.q)}</div><button onclick="cart.splice(${j},1);upd()" aria-label="Sepetten çıkar">${IC.x}</button></div>`,
        )
        .join("")
    : `<p class="mut" style="margin-top:20px">Sepetiniz henüz boş.</p>`;
  $("#df").innerHTML = cart.length
    ? `<div class="r" style="display:flex;justify-content:space-between;margin-bottom:12px"><b>Toplam</b><b>${fm(tot())}</b></div><a class="btn big" style="display:block;margin:0" href="#odeme">Sepeti onayla</a>`
    : "";
}
function drawer(o) {
  document.body.classList.remove("mopen");
  $("#dr").classList.toggle("on", !!o);
  $("#sh").classList.toggle("on", !!o);
}
function toast(t) {
  const e = $("#ts");
  e.textContent = t;
  e.classList.add("on");
  clearTimeout(tt);
  tt = setTimeout(() => e.classList.remove("on"), 2800);
}
function demo() {
  toast("Demo site. Sosyal medya sayfası yok.");
  return false;
}
function ovX() {
  $("#ov").classList.remove("on");
}

// Arama ve kayıt penceresi
function ovS() {
  $("#ovc").innerHTML =
    `<h3>Halı ara</h3><input id="q" placeholder="Örn. kilim Zeugma mavi" oninput="sr(this.value)"><div id="rs"></div>`;
  $("#ov").classList.add("on");
  $("#q").focus();
  sr("");
}
function sr(v) {
  v = v.toLocaleLowerCase("tr");
  const r = P.map((_, i) => i)
    .filter((i) => (P[i][0] + COLL[P[i][1]] + STY[P[i][2]]).toLocaleLowerCase("tr").includes(v))
    .slice(0, 6);
  $("#rs").innerHTML = r.length
    ? r
        .map(
          (i) =>
            `<a class="rs" href="#urun-${i}" onclick="ovX()"><div class="im">${rug(P[i][4], ty(P[i][2]), i)}</div><span>${P[i][0]}<br><small>${COLL[P[i][1]]}</small></span><b class="pr">${fm(P[i][3])}</b></a>`,
        )
        .join("")
    : `<p class="mut">Sonuç bulunamadı.</p>`;
}
function ovR() {
  $("#ovc").innerHTML =
    `<h3>Kayıt ol</h3><input placeholder="Ad soyad"><input placeholder="Eposta"><input type="password" placeholder="Şifre"><button class="btn" onclick="ovX();toast('Demo site. Kayıt oluşturulmaz.')">Demo kayıt ol</button>`;
  $("#ov").classList.add("on");
}

// Üst menü açma kapama
function tg(b) {
  const l = b.parentNode,
    o = l.classList.contains("open");
  document.querySelectorAll("nav li").forEach((x) => x.classList.remove("open"));
  if (!o) l.classList.add("open");
}
document.addEventListener("click", (e) => {
  if (!e.target.closest("nav"))
    document.querySelectorAll("nav li").forEach((l) => l.classList.remove("open"));
});
document.addEventListener("keydown", (e) => {
  if (e.key == "Escape") {
    ovX();
    drawer(0);
  }
});
$("#mn").innerHTML = MN.map(
  (m) =>
    `<li><button class="b" onclick="tg(this)">${m[0]}</button><div class="mega"><div class="lt">${m[1].map((x, j) => `<a class="it ${j ? "" : "on"}" data-j="${j}" href="#${x[1]}" onmouseenter="hv(this)" onfocus="hv(this)">${x[0]}${IC.arrow}</a>`).join("")}</div><div class="rt">${m[1].map((x, j) => `<div class="pn ${j ? "" : "on"}" data-j="${j}"><h5>${x[0]}</h5><p>${x[2]}</p><div class="mp">${x[3].map((i) => `<a class="mc" href="#urun-${i}"><div class="im">${rug(P[i][4], ty(P[i][2]), i)}</div><span>${P[i][0]}</span><b>${fm(P[i][3])}</b></a>`).join("")}</div><a class="l" href="#${x[1]}">Hepsini gör</a></div>`).join("")}</div></div></li>`,
).join("");
$("#mn").insertAdjacentHTML(
  "beforeend",
  `<li class="mli"><a class="b" href="#hakkimizda">Hakkımızda</a></li><li class="mli"><a class="b" href="#iletisim">İletişim</a></li><li class="mli"><a class="b" href="#yardim">Yardım ve Destek</a></li><li class="mli"><button class="b" onclick="mm();ovR()">Kayıt Ol</button></li><li class="mli"><a class="b" href="#instagram" onclick="mm();return demo()">Instagram</a></li><li class="mli"><a class="b" href="#facebook" onclick="mm();return demo()">Facebook</a></li>`,
);
$("#lgo").innerHTML = logo();
$("#sp").innerHTML = logo("an");
setTimeout(() => {
  $("#sp").classList.add("off");
  document.body.classList.add("ready");
}, 2400);
function hv(e) {
  const j = e.dataset.j;
  e.closest(".mega")
    .querySelectorAll("[data-j]")
    .forEach((x) => x.classList.toggle("on", x.dataset.j == j));
}

// WhatsApp ve Trendyol DEMO kutusu
function fab(k) {
  const f = $("#fp");
  if (!k) {
    f.classList.remove("on");
    return;
  }
  $("#ft").textContent = "DEMO";
  f.classList.add("on");
}
// ===== 3D HAREKET =====
const RM = matchMedia("(prefers-reduced-motion: reduce)"),
  FINE = matchMedia("(hover: hover) and (pointer: fine)");

// Kartların üzerinde gezinince halı imleci takip ederek eğilir
let tiltIm = null,
  tiltRaf = 0,
  tiltEv = null;
document.addEventListener(
  "pointermove",
  (e) => {
    if (!FINE.matches) return;
    tiltEv = e;
    if (!tiltRaf) tiltRaf = requestAnimationFrame(tilt);
  },
  { passive: true },
);
function tilt() {
  tiltRaf = 0;
  const e = tiltEv,
    t = e.target instanceof Element ? e.target : null,
    host = t && t.closest(".cd, .cl a, .mc"),
    im = host && host.querySelector(".im");
  if (tiltIm && tiltIm !== im) {
    tiltIm.style.transform = "";
    tiltIm.classList.remove("tl3");
  }
  tiltIm = im;
  if (im) {
    const r = host.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    im.classList.add("tl3");
    im.style.transform = `perspective(800px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg)`;
    im.style.setProperty("--mx", ((x + 0.5) * 100).toFixed(1) + "%");
    im.style.setProperty("--my", ((y + 0.5) * 100).toFixed(1) + "%");
  }
  // Açılış bölümünde halılar imlece göre hafifçe döner
  const hero = t && t.closest(".hero, .h3");
  if (hero) {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    hero.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  }
}

// ===== AÇILIŞ: KAYDIRDIKÇA AÇILAN HALI =====
// Video kaydırmaya bağlı ilerler. Kullanıcı kaydırmadıkça hiçbir şey kendiliğinden oynamaz.
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
let H3 = null;
function heroInit() {
  const b = $("#bgv"),
    v = $("#hv");
  H3 = { b, v, end: $("#sss"), want: 0, cur: 0, raf: 0 };
  // Telefonlarda ilk kareyi hazırlamak için videoyu bir an oynatıp durdurur
  v.addEventListener(
    "loadedmetadata",
    () => {
      const pr = v.play();
      if (pr) pr.then(() => v.pause()).catch(() => {});
      heroTick();
    },
    { once: true },
  );
  document.querySelectorAll(".hc .cd").forEach(turnable);
  heroTick();
}
// Video sayfanın başından sıkça sorulan sorulara kadar kaydırmayla ilerler
function heroTick() {
  const st = H3;
  if (!st || !document.body.contains(st.b)) return (H3 = null);
  const y = scrollY,
    stop = st.end.getBoundingClientRect().top + y - innerHeight,
    p = clamp(y / Math.max(1, stop));
  // Başta eğik bir perde gibi durur, ilk kaydırmada düzleşir
  st.b.style.setProperty("--f", clamp(y / 380).toFixed(4));
  const d = st.v.duration || 10;
  st.want = p * (d - 0.05);
  if (!st.raf) st.raf = requestAnimationFrame(heroVideo);
}
// Video hedef zamana yumuşakça süzülür
function heroVideo() {
  const st = H3;
  if (!st) return;
  st.raf = 0;
  st.cur += (st.want - st.cur) * 0.22;
  if (Math.abs(st.want - st.cur) < 0.004) st.cur = st.want;
  if (st.v.readyState >= 1 && !st.v.seeking && Math.abs(st.v.currentTime - st.cur) > 0.02)
    st.v.currentTime = st.cur;
  if (st.cur !== st.want) st.raf = requestAnimationFrame(heroVideo);
}
let heroQ = 0;
addEventListener(
  "scroll",
  () => {
    if (H3 && !heroQ)
      heroQ = requestAnimationFrame(() => {
        heroQ = 0;
        heroTick();
      });
  },
  { passive: true },
);
addEventListener("resize", () => {
  setHeaderH();
  if (H3) heroTick();
});
// Yapışkan sahne başlığın altında başlasın diye başlık yüksekliğini ölçer
function setHeaderH() {
  const h = $(".hd");
  if (h) document.documentElement.style.setProperty("--hh", h.offsetHeight + "px");
}
setHeaderH();

// Açılıştaki halılar tutup sürüklenerek döndürülür, bırakınca yerine yaylanır
function turnable(c) {
  let drag = null;
  // Bağlantının tarayıcıdaki sürükle bırak davranışı dönmeyi kesmesin
  c.addEventListener("dragstart", (e) => e.preventDefault());
  c.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    drag = { x: e.clientX, y: e.clientY, moved: false };
  });
  c.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) > 6) {
      drag.moved = true;
      c.setPointerCapture(e.pointerId);
      c.classList.add("turn");
    }
    if (drag.moved)
      c.style.transform = `rotateY(${clamp(dx * 0.35, -38, 38).toFixed(1)}deg) rotateX(${clamp(-dy * 0.3, -30, 30).toFixed(1)}deg)`;
  });
  const up = () => {
    if (!drag) return;
    if (drag.moved) {
      c._dragged = true;
      setTimeout(() => (c._dragged = false), 0);
    }
    drag = null;
    c.classList.remove("turn");
    c.style.transform = "";
  };
  c.addEventListener("pointerup", up);
  c.addEventListener("pointercancel", up);
  c.addEventListener(
    "click",
    (e) => {
      if (c._dragged) e.preventDefault();
    },
    true,
  );
}

// ===== SIKÇA SORULAN SORULAR: YUMUŞAK AÇILIP KAPANMA =====
document.addEventListener("click", (e) => {
  const sm = e.target.closest && e.target.closest("details > summary");
  if (!sm) return;
  const d = sm.parentNode,
    a = d.querySelector(".ans");
  if (!a || !a.animate) return;
  e.preventDefault();
  if (d._anim) d._anim.cancel();
  const opening = !d.classList.contains("op");
  if (opening) d.open = true;
  const h = a.scrollHeight;
  d.classList.toggle("op", opening);
  d._anim = a.animate(
    opening
      ? [
          { height: "0px", opacity: 0, transform: "translateY(-8px)" },
          { height: h + "px", opacity: 1, transform: "none" },
        ]
      : [
          { height: h + "px", opacity: 1, transform: "none" },
          { height: "0px", opacity: 0, transform: "translateY(-6px)" },
        ],
    { duration: opening ? 420 : 260, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
  );
  d._anim.onfinish = () => {
    if (!opening) d.open = false;
    d._anim = null;
  };
});

// ===== ÜST MENÜ: AŞAĞI KAYDIRINCA SAKLANIR, YUKARI KAYDIRINCA GELİR =====
let lastY = scrollY;
addEventListener(
  "scroll",
  () => {
    const y = scrollY,
      d = y - lastY,
      busy = document.querySelector("nav li.open") || $("#dr").classList.contains("on");
    if (y < 160 || busy || d < -6) document.body.classList.remove("hd-hide");
    else if (d > 6) document.body.classList.add("hd-hide");
    if (Math.abs(d) > 6 || y < 160) lastY = y;
  },
  { passive: true },
);

// ===== 3D ODA GÖRÜNÜMÜ =====
let V = null;
function loadThree() {
  if (window.THREE) return Promise.resolve();
  if (!loadThree.p)
    loadThree.p = new Promise((ok, no) => {
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
      s.onload = ok;
      s.onerror = () => {
        loadThree.p = null;
        no();
      };
      document.head.appendChild(s);
    });
  return loadThree.p;
}
// Halı fotoğrafını dokuya çevirir
// 3D dokular doku/3d klasöründe küçük betik dosyaları olarak durur ve resmi içlerinde taşır.
// Site bilgisayardan dosya olarak açıldığında tarayıcı ayrı resim dosyalarını 3D sahneye vermez,
// gömülü resimleri ise verir. Böylece halı ve kanepe her durumda görünür.
const TEX = {};
window.__tex = (k, d) => (TEX[k] = d);
function texData(k) {
  if (TEX[k]) return Promise.resolve(TEX[k]);
  return new Promise((ok, no) => {
    const s = document.createElement("script");
    s.src = `doku/3d/${k}.js`;
    s.onload = () => (TEX[k] ? ok(TEX[k]) : no());
    s.onerror = no;
    document.head.appendChild(s);
  });
}
const imgFrom = (url) =>
  new Promise((ok, no) => {
    const im = new Image();
    im.onload = () => ok(im);
    im.onerror = no;
    im.src = url;
  });
const rugImage = (i) => texData(P[i][4]).then(imgFrom);
// Basit tekrarlanabilir rastgele sayı
const seeded = (n) => () => ((n = (n * 16807) % 2147483647) - 1) / 2147483646;
// Ahşap parke dokusu
function woodCanvas() {
  const c = document.createElement("canvas"),
    g = c.getContext("2d"),
    rnd = seeded(7),
    tones = ["#c9a77c", "#c39e71", "#cfae84", "#bd976a", "#c7a378"];
  c.width = c.height = 1024;
  const rows = 8,
    h = 1024 / rows;
  for (let r = 0; r < rows; r++) {
    let x = -rnd() * 300;
    while (x < 1024) {
      const w = 260 + rnd() * 320;
      g.fillStyle = tones[Math.floor(rnd() * tones.length)];
      g.fillRect(x, r * h, w, h);
      g.strokeStyle = "rgba(90,60,30,.10)";
      g.lineWidth = 1;
      for (let k = 0; k < 7; k++) {
        const y = r * h + 6 + rnd() * (h - 12);
        g.beginPath();
        g.moveTo(x, y);
        g.bezierCurveTo(x + w * 0.3, y + rnd() * 6 - 3, x + w * 0.7, y + rnd() * 6 - 3, x + w, y);
        g.stroke();
      }
      g.fillStyle = "rgba(70,45,20,.35)";
      g.fillRect(x, r * h, 2, h);
      x += w;
    }
    g.fillStyle = "rgba(70,45,20,.30)";
    g.fillRect(0, r * h, 1024, 2);
  }
  return c;
}
// Duvardaki tablo, sitenin sarı paletinden
function artCanvas() {
  const c = document.createElement("canvas"),
    g = c.getContext("2d");
  c.width = 500;
  c.height = 360;
  g.fillStyle = "#FFFFDD";
  g.fillRect(0, 0, 500, 360);
  g.fillStyle = "#FFD711";
  g.beginPath();
  g.arc(320, 170, 120, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#F9C909";
  g.fillRect(60, 210, 220, 90);
  g.fillStyle = "#2b2400";
  g.fillRect(90, 60, 26, 240);
  g.strokeStyle = "#2b2400";
  g.lineWidth = 6;
  g.beginPath();
  g.arc(320, 170, 70, Math.PI * 0.9, Math.PI * 1.9);
  g.stroke();
  return c;
}

async function viewer(i) {
  const cv = $("#vc");
  if (!cv) return;
  const stage = cv.parentNode,
    load = $("#vl"),
    dimsBox = $("#vd");
  try {
    await loadThree();
  } catch (e) {
    return vFail();
  }
  if (!document.body.contains(cv)) return;
  let R;
  try {
    R = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
  } catch (e) {
    return vFail();
  }
  const TH = THREE;
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  R.outputEncoding = TH.sRGBEncoding;
  R.shadowMap.enabled = true;
  R.shadowMap.type = TH.PCFSoftShadowMap;

  const S = new TH.Scene(),
    C = new TH.PerspectiveCamera(38, 1, 0.05, 60);
  S.background = new TH.Color("#fbf8ee");

  // Işıklar: pencereden giren gün ışığı ve yumuşak ortam ışığı
  S.add(new TH.HemisphereLight(0xfffbea, 0x9c8a6a, 0.75));
  const sun = new TH.DirectionalLight(0xfff0c4, 0.85);
  sun.position.set(-4.5, 4.2, 1.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 14 });
  sun.shadow.bias = -0.0006;
  sun.shadow.radius = 4;
  S.add(sun);
  const fill = new TH.DirectionalLight(0xffffff, 0.25);
  fill.position.set(3, 3, 4);
  S.add(fill);

  const mats = [],
    geos = [],
    texs = [];
  const M = (c, r = 0.85, extra) => {
    const m = new TH.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, extra));
    mats.push(m);
    return m;
  };
  // Kutu ekleme yardımcısı: y değeri kutunun alt yüzü
  const bx = (w, h, d, m, x, y, z, par = S) => {
    const g = new TH.BoxGeometry(w, h, d);
    geos.push(g);
    const o = new TH.Mesh(g, m);
    o.position.set(x, y + h / 2, z);
    o.castShadow = o.receiveShadow = true;
    par.add(o);
    return o;
  };
  const cyl = (rt, rb, h, m, x, y, z, seg = 28) => {
    const g = new TH.CylinderGeometry(rt, rb, h, seg);
    geos.push(g);
    const o = new TH.Mesh(g, m);
    o.position.set(x, y + h / 2, z);
    o.castShadow = o.receiveShadow = true;
    S.add(o);
    return o;
  };

  // Oda: 5 m genişlik, 4 m derinlik
  const woodTex = new TH.CanvasTexture(woodCanvas());
  woodTex.wrapS = woodTex.wrapT = TH.RepeatWrapping;
  woodTex.repeat.set(2.5, 2);
  woodTex.encoding = TH.sRGBEncoding;
  woodTex.anisotropy = R.capabilities.getMaxAnisotropy();
  texs.push(woodTex);
  bx(5, 0.06, 4, M("#ffffff", 0.7, { map: woodTex }), 0, -0.06, 0);
  bx(5, 2.7, 0.1, M("#f5f1e6", 0.95), 0, -0.06, -2.05);
  bx(0.1, 2.7, 4.1, M("#efe8d8", 0.95), -2.55, -0.06, -0.05);
  const trim = M("#e4dcc8", 0.6);
  bx(5, 0.09, 0.03, trim, 0, 0, -1.985);
  bx(0.03, 0.09, 4, trim, -2.485, 0, 0);

  // Pencere
  const glow = M("#fffbe0", 1, { emissive: new TH.Color("#fff6cc"), emissiveIntensity: 0.9 });
  bx(0.02, 1.35, 1.25, glow, -2.49, 0.75, -0.2);
  const winM = M("#ffffff", 0.5);
  [
    [0.06, 1.47, 0.06, -0.2 - 0.66],
    [0.06, 1.47, 0.06, -0.2 + 0.66],
  ].forEach(([w, h, d, z]) => bx(w, h, d, winM, -2.47, 0.69, z));
  bx(0.06, 0.06, 1.38, winM, -2.47, 0.69, -0.2);
  bx(0.06, 0.06, 1.38, winM, -2.47, 2.1, -0.2);
  bx(0.05, 0.04, 1.38, winM, -2.47, 1.42, -0.2);

  // Tablo
  const artTex = new TH.CanvasTexture(artCanvas());
  artTex.encoding = TH.sRGBEncoding;
  texs.push(artTex);
  bx(1.12, 0.82, 0.04, M("#2b2400", 0.5), 0, 1.25, -1.98);
  bx(1.02, 0.72, 0.02, M("#ffffff", 0.9, { map: artTex }), 0, 1.3, -1.955);

  // Kanepe
  // Kanepe kumaşı yüklenene kadar düz gri durur, yüklenince doku eklenir
  const sofaM = M("#b9bcc2", 0.95),
    fab2 = M("#d2d4d8", 0.95),
    legM = M("#3a2f22", 0.5);
  const sz = -1.5;
  bx(2.3, 0.28, 0.92, sofaM, 0, 0.1, sz);
  bx(2.3, 0.62, 0.22, sofaM, 0, 0.26, sz - 0.35);
  bx(0.2, 0.55, 0.92, sofaM, -1.05, 0.1, sz);
  bx(0.2, 0.55, 0.92, sofaM, 1.05, 0.1, sz);
  bx(0.93, 0.14, 0.68, fab2, -0.47, 0.38, sz + 0.08);
  bx(0.93, 0.14, 0.68, fab2, 0.47, 0.38, sz + 0.08);
  [
    [-1.08, -1.88],
    [1.08, -1.88],
    [-1.08, -1.12],
    [1.08, -1.12],
  ].forEach(([x, z]) => bx(0.05, 0.1, 0.05, legM, x, 0, z));
  // Yastık: sarı paletten
  const pil = bx(0.42, 0.36, 0.12, M("#FFD711", 0.9), -0.75, 0.48, sz - 0.18);
  pil.rotation.set(-0.2, 0.2, 0.08);
  const pil2 = bx(0.38, 0.32, 0.12, M("#2b2400", 0.9), 0.78, 0.48, sz - 0.18);
  pil2.rotation.set(-0.2, -0.25, -0.06);

  // Orta sehpa
  const wood = M("#6b4a2f", 0.55);
  bx(1.1, 0.045, 0.6, wood, 0, 0.38, -0.3);
  [
    [-0.5, -0.55],
    [0.5, -0.55],
    [-0.5, -0.05],
    [0.5, -0.05],
  ].forEach(([x, z]) => bx(0.04, 0.38, 0.04, wood, x, 0, z));
  bx(0.24, 0.05, 0.18, M("#FFFFDD", 0.8), 0.22, 0.425, -0.36);
  cyl(0.055, 0.045, 0.12, M("#F9C909", 0.4), -0.25, 0.425, -0.25);

  // Yan sehpa ve lamba
  cyl(0.24, 0.24, 0.04, wood, 1.55, 0.5, -1.55);
  cyl(0.03, 0.03, 0.5, legM, 1.55, 0, -1.55, 12);
  cyl(0.015, 0.015, 0.42, legM, 1.55, 0.54, -1.55, 10);
  cyl(
    0.12,
    0.2,
    0.24,
    M("#FFFFDD", 0.9, { emissive: new TH.Color("#fff3b0"), emissiveIntensity: 0.35 }),
    1.55,
    0.92,
    -1.55,
  );

  // Saksı bitkisi
  cyl(0.19, 0.15, 0.38, M("#2b2400", 0.7), -2.05, 0, -1.6);
  const leafM = M("#66804f", 0.9, { flatShading: true });
  [
    [0, 0.62, 0, 0.26],
    [0.13, 0.82, 0.05, 0.2],
    [-0.12, 0.78, -0.06, 0.21],
    [0.03, 1.0, -0.02, 0.17],
    [-0.08, 0.6, 0.12, 0.18],
  ].forEach(([x, y, z, r]) => {
    const g = new TH.IcosahedronGeometry(r, 0);
    geos.push(g);
    const o = new TH.Mesh(g, leafM);
    o.position.set(-2.05 + x, y, -1.6 + z);
    o.scale.y = 1.25;
    o.castShadow = true;
    S.add(o);
  });

  // Halı
  const rz = -0.35;
  let rugTex;
  try {
    rugTex = new TH.Texture(await rugImage(i));
  } catch (e) {
    R.dispose();
    return vFail();
  }
  if (!document.body.contains(cv)) {
    R.dispose();
    return;
  }
  rugTex.needsUpdate = true;
  rugTex.encoding = TH.sRGBEncoding;
  rugTex.anisotropy = R.capabilities.getMaxAnisotropy();
  // Desen halının uzun kenarı boyunca uzansın, saçaklar kısa kenarlarda kalsın
  rugTex.center.set(0.5, 0.5);
  rugTex.rotation = Math.PI / 2;
  texs.push(rugTex);
  const side = M(P[i][6], 1),
    top = M("#ffffff", 1, { map: rugTex, alphaTest: 0.5 });
  texData("kumas")
    .then(imgFrom)
    .then((im) => {
      if (!alive) return;
      const t = new TH.Texture(im);
      t.wrapS = t.wrapT = TH.RepeatWrapping;
      t.repeat.set(3, 3);
      t.encoding = TH.sRGBEncoding;
      t.needsUpdate = true;
      texs.push(t);
      sofaM.map = fab2.map = t;
      sofaM.needsUpdate = fab2.needsUpdate = true;
      kick();
    })
    .catch(() => {});
  const rg = new TH.BoxGeometry(1, 0.012, 1);
  geos.push(rg);
  const rugMesh = new TH.Mesh(rg, [side, side, top, side, side, side]);
  rugMesh.receiveShadow = true;
  const rugG = new TH.Group();
  rugG.position.set(0, 0.006, rz);
  rugG.rotation.y = Math.PI / 2;
  rugG.add(rugMesh);
  S.add(rugG);

  // Ölçü çizgileri
  const lineGeo = new TH.BufferGeometry();
  lineGeo.setAttribute("position", new TH.BufferAttribute(new Float32Array(12 * 3), 3));
  geos.push(lineGeo);
  const lineMat = new TH.LineBasicMaterial({ color: 0x2b2400 });
  mats.push(lineMat);
  S.add(new TH.LineSegments(lineGeo, lineMat));
  dimsBox.innerHTML = '<span class="dl" id="dlL"></span><span class="dl" id="dlW"></span>';
  const dlL = $("#dlL"),
    dlW = $("#dlW");

  const dimsOf = (s) => {
    const [w, l] = SZ[s][0].split("×").map(Number);
    return { W: w / 100, L: l / 100, w, l };
  };
  let cur = dimsOf(ps.s),
    lift = 0;
  const pL = new TH.Vector3(),
    pW = new TH.Vector3();
  function setRug() {
    rugMesh.scale.set(cur.W, 1, cur.L);
    rugG.position.y = 0.006 + lift;
    const f = rz + cur.W / 2 + 0.16,
      sx = cur.L / 2 + 0.16,
      y = 0.008,
      t = 0.06,
      a = lineGeo.attributes.position.array;
    const seg = [
      [-cur.L / 2, y, f, cur.L / 2, y, f],
      [-cur.L / 2, y, f - t, -cur.L / 2, y, f + t],
      [cur.L / 2, y, f - t, cur.L / 2, y, f + t],
      [sx, y, rz - cur.W / 2, sx, y, rz + cur.W / 2],
      [sx - t, y, rz - cur.W / 2, sx + t, y, rz - cur.W / 2],
      [sx - t, y, rz + cur.W / 2, sx + t, y, rz + cur.W / 2],
    ];
    seg.forEach((s, k) => a.set(s, k * 6));
    lineGeo.attributes.position.needsUpdate = true;
    pL.set(0, y, f + 0.14);
    pW.set(sx + 0.2, y, rz);
  }

  // Kamera: hedef etrafında döner
  const tgt = new TH.Vector3(-0.1, 0.55, -0.6),
    PRE = { persp: { th: 0.45, ph: 1.03, r: 6.1 }, top: { th: 0.0, ph: 0.06, r: 5.8 } };
  let cam = RM.matches ? { ...PRE.persp } : { th: 0.95, ph: 1.2, r: 7.4 };
  function place() {
    // Dar ekranlarda oda sığsın diye kamera biraz geri çekilir
    const s = Math.sin(cam.ph),
      r = cam.r * Math.max(1, Math.pow(1.33 / C.aspect, 0.75));
    C.position.set(
      tgt.x + r * s * Math.sin(cam.th),
      tgt.y + r * Math.cos(cam.ph),
      tgt.z + r * s * Math.cos(cam.th),
    );
    C.lookAt(tgt);
  }
  function labels() {
    const W = stage.clientWidth,
      H = stage.clientHeight;
    [
      [dlL, pL, cur.l],
      [dlW, pW, cur.w],
    ].forEach(([el, p, v]) => {
      const q = p.clone().project(C);
      el.textContent = v + " cm";
      el.style.transform = `translate(-50%,-50%) translate(${((q.x + 1) / 2) * W}px,${((1 - q.y) / 2) * H}px)`;
    });
  }

  // Sadece gerektiğinde çizer
  const anims = [];
  let raf = 0,
    alive = true;
  const ease = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  function tween(ms, fn) {
    if (ms <= 0 || RM.matches) {
      fn(1, 1);
      kick();
      return;
    }
    anims.push({ t0: performance.now(), ms, fn });
    kick();
  }
  function kick() {
    if (!raf && alive) raf = requestAnimationFrame(frame);
  }
  function frame(now) {
    raf = 0;
    for (let k = anims.length - 1; k >= 0; k--) {
      const a = anims[k],
        p = Math.min(1, (now - a.t0) / a.ms);
      a.fn(ease(p), p);
      if (p >= 1) anims.splice(k, 1);
    }
    setRug();
    place();
    R.render(S, C);
    labels();
    if (anims.length) kick();
  }

  // Boyut
  function fit() {
    const w = stage.clientWidth,
      h = stage.clientHeight;
    if (!w || !h) return;
    R.setSize(w, h, false);
    C.aspect = w / h;
    C.updateProjectionMatrix();
    kick();
  }
  const ro = new ResizeObserver(fit);
  ro.observe(stage);
  fit();

  // Sürükleyerek çevirme
  let drag = null;
  const onDown = (e) => {
    drag = { x: e.clientX, y: e.clientY, th: cam.th, ph: cam.ph };
    cv.setPointerCapture(e.pointerId);
    stage.classList.add("grab");
  };
  const onMove = (e) => {
    if (!drag) return;
    cam.th = Math.max(-0.2, Math.min(1.05, drag.th - (e.clientX - drag.x) * 0.006));
    cam.ph = Math.max(0.06, Math.min(1.3, drag.ph - (e.clientY - drag.y) * 0.004));
    kick();
  };
  const onUp = () => {
    drag = null;
    stage.classList.remove("grab");
  };
  cv.addEventListener("pointerdown", onDown);
  cv.addEventListener("pointermove", onMove);
  cv.addEventListener("pointerup", onUp);
  cv.addEventListener("pointercancel", onUp);

  // İlk görünüm: kamera odaya yaklaşır
  setRug();
  place();
  R.render(S, C);
  labels();
  load.classList.add("off");
  stage.classList.add("live");
  const from = { ...cam };
  tween(1600, (k) => {
    cam.th = from.th + (PRE.persp.th - from.th) * k;
    cam.ph = from.ph + (PRE.persp.ph - from.ph) * k;
    cam.r = from.r + (PRE.persp.r - from.r) * k;
  });

  V = {
    size(s) {
      const a = { ...cur },
        b = dimsOf(s);
      dimsBox.classList.remove("flash");
      void dimsBox.offsetWidth;
      dimsBox.classList.add("flash");
      tween(700, (k, p) => {
        cur = { W: a.W + (b.W - a.W) * k, L: a.L + (b.L - a.L) * k, w: b.w, l: b.l };
        lift = Math.sin(Math.PI * p) * 0.05;
      });
    },
    cam(name) {
      const a = { ...cam },
        b = PRE[name];
      tween(900, (k) => {
        cam.th = a.th + (b.th - a.th) * k;
        cam.ph = a.ph + (b.ph - a.ph) * k;
        cam.r = a.r + (b.r - a.r) * k;
      });
    },
    redraw: kick,
    dispose() {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      texs.forEach((t) => t.dispose());
      R.dispose();
      V = null;
    },
  };
}
function vFail() {
  const w = $("#vw");
  if (!w) return;
  w.dataset.mode = "flat";
  w.classList.add("no3d");
  $("#vn").textContent = "3D oda görünümü bu cihazda açılamadı. Halıyı yakından görüyorsunuz.";
}
function vMode(m) {
  const w = $("#vw");
  w.dataset.mode = m;
  w.querySelectorAll("[data-m]").forEach((b) => {
    b.classList.toggle("on", b.dataset.m == m);
    b.setAttribute("aria-pressed", b.dataset.m == m);
  });
  if (m == "room" && V) V.redraw();
}
function vCam(c) {
  document.querySelectorAll("[data-c]").forEach((b) => {
    b.classList.toggle("on", b.dataset.c == c);
    b.setAttribute("aria-pressed", b.dataset.c == c);
  });
  if (V) V.cam(c);
}

addEventListener("hashchange", route);
route();
upd();

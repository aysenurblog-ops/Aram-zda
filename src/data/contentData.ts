export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    isCorrect: boolean;
  }[];
  explanation: string;
  source: string;
  sourceUrl?: string;
  category: string;
}

export interface ExpertArticleSection {
  heading?: string;
  paragraphs: string[];
  calloutQuote?: string;
  closingSlogan?: string;
}

export interface ExpertArticle {
  id: string;
  title: string;
  categoryLabel: string;
  contentType?: string;
  spotText: string;
  author: string;
  readTime: string;
  sections: ExpertArticleSection[];
  disclaimer?: string;
}

export interface ExpertShortVideo {
  id: string;
  title: string;
  platformLabel: string;
  url?: string;
  coverImage?: string;
}

export interface ExpertSEO {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

export interface ExpertInterview {
  id: string;
  slug: string;
  name: string;
  academicTitle?: string;
  title: string;
  institution?: string;
  category: 'enfeksiyon' | 'psikoloji' | 'hukuk' | 'danismanlik';
  categoryLabel: string;
  topicTags?: string[];
  contentType?: string;
  interviewTitle: string;
  duration?: string;
  coverImage: string;
  summary: string;
  keyPoints?: string[];
  transcriptExcerpt?: string;
  isExample: boolean;
  youtubeUrl?: string;
  youtubeThumbnail?: string;
  articles?: ExpertArticle[];
  shortVideos?: ExpertShortVideo[];
  seo?: ExpertSEO;
}

export interface LivingStory {
  id: string;
  pseudonym: string;
  age: number;
  diagnosisYears: number;
  location: string;
  title: string;
  excerpt: string;
  fullStory: string;
  keyMessage: string;
  readTime: string;
  tag: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: 'HIV ve AIDS' | 'Cinsel Sağlık' | 'Mitler ve Gerçekler' | 'Toplumsal Önyargılar' | 'Haklar ve Farkındalık' | 'Uzman Görüşleri';
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  excerpt: string;
  content: string[];
  sources: string[];
  featured?: boolean;
}

export interface TestingCenter {
  city: string;
  name: string;
  district: string;
  type: 'Belediye GDTM (Tamamen Anonim)' | 'Devlet Hastanesi Enfeksiyon Polikliniği';
  features: string[];
  phone: string;
  note: string;
}

// 1. MITLER VE GERÇEKLER - İNTERAKTİF TEST
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "HIV; sarılmak, tokalaşmak veya aynı bardaktan su içmekle bulaşır mı?",
    options: [
      { text: "Evet, günlük temasla bulaşabilir", isCorrect: false },
      { text: "Hayır, kesinlikle bulaşmaz", isCorrect: true },
    ],
    explanation: "HIV dış ortamda hızla canlılığını kaybeder. Tükürük, ter, gözyaşı, idrar veya ten temasıyla (sarılma, öpüşme, el sıkışma, aynı havuzu/tuvaleti kullanma) HIV bulaşması bilimsel olarak imkansızdır.",
    source: "Dünya Sağlık Örgütü (WHO) & UNAIDS Raporları",
    category: "Bulaşma Yolları"
  },
  {
    id: 2,
    question: "B=B (Belirlenemeyen = Bulaştırmayan) ne anlama gelir?",
    options: [
      { text: "HIV taşıyan herkes her zaman bulaştırıcıdır", isCorrect: false },
      { text: "Düzenli ilaç kullanan ve viral yükü kanda saptanamayan bireyler cinsel yolla HIV bulaştıramaz", isCorrect: true },
    ],
    explanation: "PARTNER 1, PARTNER 2 ve Opposites Attract klinik çalışmalarının kanıtladığı üzere; etkili ART (antiretroviral) tedavisi alarak kanda virüs seviyesi en az 6 ay 'belirlenemeyen' düzeyde olan bireyler, kondomsuz cinsel ilişkide dahi virüsü partnerlerine bulaştıramaz. Bulaş riski SIFIRDIR.",
    source: "The Lancet (PARTNER 2 Study) & CDC Guidelines",
    category: "Tedavi ve B=B"
  },
  {
    id: 3,
    question: "Şüpheli bir korunmasız temastan sonra acil korunma (PEP) için maksimum süre nedir?",
    options: [
      { text: "İlk 72 saat (3 gün)", isCorrect: true },
      { text: "İlk 30 gün", isCorrect: false },
      { text: "Herhangi bir zaman sınırı yoktur", isCorrect: false },
    ],
    explanation: "PEP (Temas Sonrası Profilaksi), olası HIV maruziyetinden sonra virüsün vücutta kalıcı enfeksiyon oluşturmasını engellemek için kullanılan acil ilaç rejimidir. Temastan sonra ne kadar erken (ideal olarak ilk 24 saat, en geç 72 saat içinde) başlanırsa o kadar etkilidir. 72 saat sonrasında etkinliği gösterilmemiştir.",
    source: "TC Sağlık Bakanlığı HIV/AIDS Tanı Tedavi Rehberi",
    category: "Korunma Yöntemleri"
  },
  {
    id: 4,
    question: "HIV pozitif olmak AIDS hastası olmak anlamına mı gelir?",
    options: [
      { text: "Evet, ikisi tamamen aynı şeydir", isCorrect: false },
      { text: "Hayır, HIV bir virüstür; AIDS ise tedavi alınmadığında gelişen ileri evredir", isCorrect: true },
    ],
    explanation: "HIV (İnsan Bağışıklık Yetmezliği Virüsü) bir virüstür. AIDS (Edinilmiş Bağışıklık Yetmezliği Sendromu) ise tedavi almayan kişilerde bağışıklık sisteminin ağır hasar gördüğü ileri evredir. Günümüzün modern tedavileriyle HIV pozitif bireyler AIDS evresine gelmeden, sağlıklı ve uzun bir yaşam sürerler.",
    source: "Türk Klinik Mikrobiyoloji ve İnfeksiyon Hastalıkları Derneği (KLİMİK)",
    category: "Temel Kavramlar"
  },
  {
    id: 5,
    question: "Sivrisinek veya böcek sokmasıyla HIV bulaşabilir mi?",
    options: [
      { text: "Evet, kan emdiği için bulaştırır", isCorrect: false },
      { text: "Hayır, sivrisinekler HIV taşıyamaz ve bulaştıramaz", isCorrect: true },
    ],
    explanation: "HIV sadece insandan insana özgüdür. Sivrisineklerin sindirim sisteminde virüs yaşayamaz ve sivrisinek bir sonraki kişiye önceki kişinin kanını enjekte etmez.",
    source: "CDC (Centers for Disease Control and Prevention)",
    category: "Mitler ve Gerçekler"
  },
  {
    id: 6,
    question: "HIV pozitif bir kişi doğal yolla sağlıklı ve HIV negatif bir bebek sahibi olabilir mi?",
    options: [
      { text: "Evet, modern tedavi ve tıbbi takip ile bebeğe geçiş riski %1'in altına iner", isCorrect: true },
      { text: "Hayır, virüs mutlaka bebeğe geçer", isCorrect: false },
    ],
    explanation: "Gebelikte uygun antiretroviral tedavi alan, viral yükü baskılanmış annelerde ve doğum sonrası bebeğe uygulanan profilaksi sayesinde bebeğe HIV geçişi neredeyse sıfırlanmaktadır. Binlerce HIV pozitif ebeveyn sağlıklı bebekler büyütmektedir.",
    source: "Dünya Sağlık Örgütü (WHO) Anne ve Çocuk Sağlığı Rehberi",
    category: "Yaşam ve Aile"
  }
];

// 2. UZMAN RÖPORTAJLARI
export const EXPERT_INTERVIEWS: ExpertInterview[] = [
  {
    id: "exp-pelin-irkoren",
    slug: "dr-pelin-irkoren",
    name: "Dr. Pelin İrkören",
    title: "Enfeksiyon Hastalıkları ve Klinik Mikrobiyoloji Uzmanı",
    category: "enfeksiyon",
    categoryLabel: "Toplum ve HIV",
    topicTags: ["Toplum ve HIV", "Enfeksiyon Hastalıkları"],
    contentType: "Uzman Röportajı ve Editoryal Makale",
    interviewTitle: "Önyargının Bedeli: HIV Hakkında Konuşmak Neden Hâlâ Zor?",
    coverImage: "/assets/aistudio/K_rm_z__Koltukta_Net_Gu_lu_mseme_476395c7.png",
    summary: "Dr. Pelin İrkören ile HIV'in tıbbi boyutunun ötesine geçerek toplumsal önyargıları, damgalanmayı, erken tanının önemini ve doğru bilgiye erişimi konuşuyoruz.",
    isExample: false,
    // YouTube video bağlantısı hazır olduğunda buraya ekleyin:
    youtubeUrl: "",
    youtubeThumbnail: "/assets/aistudio/K_rm_z__Koltukta_Net_Gu_lu_mseme_476395c7.png",
    articles: [
      {
        id: "article-pelin-onyargi",
        title: "Önyargının Bedeli: HIV Hakkında Konuşmak Neden Hâlâ Zor?",
        categoryLabel: "Toplum ve HIV",
        contentType: "Uzman Röportajı ve Editoryal Makale",
        spotText: "HIV alanında tıbbi gelişmeler önemli bir yol katetmiş olsa da toplumsal önyargılar varlığını sürdürüyor. Peki, yanlış inanışlar ve damgalanma bireylerin hayatını nasıl etkiliyor?",
        author: "ARAMIZDA Editör Ekibi",
        readTime: "4 dakika",
        sections: [
          {
            paragraphs: [
              "HIV denildiğinde aklımıza gelenler ne kadar bilimsel bilgiye, ne kadar geçmişten bugüne taşınan önyargılara dayanıyor?",
              "Günümüzde HIV, uygun tedaviyle kontrol altına alınabilen bir enfeksiyon. Ancak HIV ile yaşayan bireyler için karşılaşılan zorluklar yalnızca sağlıkla sınırlı değil. Toplumsal baskılar, ayrımcılık ve yanlış bilgiler de bu sürecin önemli bir parçasını oluşturuyor.",
              "ARAMIZDA olarak gerçekleştirdiğimiz röportajda Enfeksiyon Hastalıkları ve Klinik Mikrobiyoloji Uzmanı Dr. Pelin İrkören ile HIV'in hem tıbbi hem de toplumsal boyutlarını konuştuk."
            ]
          },
          {
            heading: "Test yaptırmanın önündeki görünmez engeller",
            paragraphs: [
              "HIV hakkında yeterli bilgiye sahip olmamak, bireylerin test yaptırma konusunda çekimser davranmasına neden olabiliyor. Ancak bu çekincenin arkasında yalnızca bilgi eksikliği bulunmuyor.",
              "Aile ve sosyal çevrenin vereceği tepkiler, işini kaybetme korkusu, dışlanma endişesi ve mahremiyet kaygısı da bireylerin sağlık hizmetlerine başvurma kararını etkileyebiliyor.",
              "Toplumsal damgalanmanın tanı sürecine olan etkisi de üzerinde durulması gereken önemli konulardan biri. Bireylerin yargılanma korkusu nedeniyle test yaptırmayı ertelemesi, erken tanı ve tedavi açısından önemli bir engel oluşturabiliyor."
            ]
          },
          {
            heading: "Tıp ilerledi, peki ya toplumsal algı?",
            paragraphs: [
              "HIV'e ilişkin toplumsal algının şekillenmesinde geçmiş yıllardan kalan korkuların ve yanlış bilgilerin etkisi hâlâ hissediliyor.",
              "Oysa HIV; sarılmak, tokalaşmak, aynı ortamda bulunmak veya ortak günlük eşyaları kullanmakla bulaşmıyor. Günümüzde antiretroviral tedavi sayesinde HIV ile yaşayan bireyler uzun ve sağlıklı bir yaşam sürdürebiliyor.",
              "Ayrıca düzenli tedaviyle viral yükü kalıcı olarak belirlenemeyen düzeye ulaşan bireyler HIV'i cinsel yolla aktarmıyor. Bu bilimsel gerçek, Belirlenemeyen = Bulaştırmayan (B=B) olarak ifade ediliyor.",
              "Bilimsel gelişmelerin toplumda yeterince karşılık bulmaması ise yanlış inanışların ve ayrımcı tutumların devam etmesine neden olabiliyor."
            ]
          },
          {
            heading: "Bir tanıdan çok daha fazlası",
            paragraphs: [
              "HIV ile yaşayan bir bireyi yalnızca aldığı tanı üzerinden değerlendirmek, onun sosyal yaşamını, duygularını ve ihtiyaçlarını göz ardı etmek anlamına geliyor.",
              "Sağlık hizmetlerinde güven, mahremiyet ve yargılayıcı olmayan bir yaklaşımın benimsenmesi bu nedenle büyük önem taşıyor. Bireylerin kendilerini güvende hissedebilecekleri bir ortamda sağlık hizmetlerine ulaşabilmeleri, tanı ve tedavi süreçlerini de destekliyor."
            ],
            calloutQuote: "HIV ile yaşamak, bir insanın kimliğini, değerini veya toplumdaki yerini belirlemiyor."
          },
          {
            heading: "Konuşmak, değişimin ilk adımı",
            paragraphs: [
              "HIV'e ilişkin önyargıların azalması için doğru bilginin yalnızca sağlık kuruluşlarında değil; eğitimde, medyada ve günlük yaşamda da daha görünür olması gerekiyor.",
              "ARAMIZDA olarak HIV hakkında konuşmanın, soru sormanın ve doğru bilgiye ulaşmanın normalleşmesi gerektiğine inanıyoruz. Çünkü toplumsal farkındalık, yalnızca bilgi edinmekle değil, öğrendiklerimizi davranışlarımıza yansıtmakla mümkün."
            ],
            closingSlogan: "Bazı şeyler aramızda kalmamalı."
          }
        ],
        disclaimer: "Bu içerik, ARAMIZDA projesi kapsamında gerçekleştirilen uzman röportajından hareketle hazırlanan editoryal bir çalışmadır. Genel bilgilendirme amaçlıdır ve kişisel tıbbi danışmanlık yerine geçmez."
      }
    ],
    // Dikey 9:16 Reels / Shorts kesitleri eklendikçe url ve coverImage alanlarını doldurun:
    shortVideos: [
      {
        id: "pelin-short-1",
        title: "Test yaptırmanın önündeki görünmez engeller",
        platformLabel: "Instagram Reels / YouTube Shorts",
        url: "",
        coverImage: ""
      },
      {
        id: "pelin-short-2",
        title: "B=B (Belirlenemeyen = Bulaştırmayan) neyi değiştirdi?",
        platformLabel: "Instagram Reels / YouTube Shorts",
        url: "",
        coverImage: ""
      },
      {
        id: "pelin-short-3",
        title: "Sağlık hizmetlerinde güven ve mahremiyet",
        platformLabel: "Instagram Reels / YouTube Shorts",
        url: "",
        coverImage: ""
      }
    ],
    seo: {
      title: "Dr. Pelin İrkören: Önyargının Bedeli | ARAMIZDA",
      description: "Dr. Pelin İrkören ile HIV'in tıbbi boyutunun ötesine geçerek toplumsal önyargıları, damgalanmayı, erken tanının önemini ve doğru bilgiye erişimi konuşuyoruz.",
      ogTitle: "Önyargının Bedeli: HIV Hakkında Konuşmak Neden Hâlâ Zor? | Dr. Pelin İrkören",
      ogDescription: "Dr. Pelin İrkören ile HIV'in tıbbi boyutunun ötesine geçerek toplumsal önyargıları, damgalanmayı, erken tanının önemini ve doğru bilgiye erişimi konuşuyoruz.",
      ogImage: "/assets/aistudio/K_rm_z__Koltukta_Net_Gu_lu_mseme_476395c7.png"
    }
  },
  {
    id: "exp-1",
    slug: "doc-dr-selin-erdem",
    name: "Doç. Dr. Selin Erdem",
    title: "Enfeksiyon Hastalıkları ve Klinik Mikrobiyoloji Uzmanı",
    institution: "Üniversite Hastanesi Enfeksiyon Anabilim Dalı",
    category: "enfeksiyon",
    categoryLabel: "Enfeksiyon Hastalıkları",
    interviewTitle: "B=B Devrimi: Neden Korku Değil, Bilim Kazanmalı?",
    duration: "14 dk",
    coverImage: "/src/assets/images/expert_infectious_dr_1792501315252.jpg",
    summary: "HIV tedavisindeki son 20 yıllık devrimsel gelişmeler, kanda saptanamayan virüs seviyesinin bulaşmayı nasıl sıfırladığı ve toplumdaki gereksiz panik algısının nasıl aşılacağı üzerine derinlikli bir konuşma.",
    keyPoints: [
      "Günde tek bir tablet ile viral yük 1-3 ay içinde baskılanabilir.",
      "B=B prensibi (Belirlenemeyen = Bulaştırmayan) tüm uluslararası tıp cemiyetlerince onaylanmıştır.",
      "Damgalama (stigma), test yaptırmayı ve erken tanıyı engelleyen en büyük etkendir."
    ],
    transcriptExcerpt: "Halk arasında HIV dendiğinde hala 1980'lerin filmlerindeki görüntüler akla geliyor. Oysa 2026 yılındayız. Bugün HIV, diyabet veya tansiyon gibi kontrol edilebilen, yaşam süresini ve kalitesini kısıtlamayan kronik bir durumdur...",
    isExample: true
  },
  {
    id: "exp-2",
    slug: "uzm-psk-caner-aydin",
    name: "Uzm. Psk. Caner Aydın",
    title: "Klinik Psikolog & Cinsel Sağlık Danışmanı",
    institution: "Cinsel Sağlık ve Psikolojik Danışmanlık Ağı",
    category: "psikoloji",
    categoryLabel: "Psikoloji & Dayanışma",
    interviewTitle: "Tanı Sonrası Duygusal Süreç: Suçluluktan Güçlenmeye",
    duration: "18 dk",
    coverImage: "/src/assets/images/community_dialogue_warm_1792501315887.jpg",
    summary: "HIV tanısı alan kişilerin ilk yaşadığı şok, yalnızlık hissi ve kendini suçlama döngüsünün nasıl kırılacağı; aileye ve partnerlere açılma süreçleri üzerine rehber niteliğinde görüşler.",
    keyPoints: [
      "Tanı anındaki ilk duygu genelde yanlış bilgi kaynaklı felaketleştirme senaryolarıdır.",
      "Psikolojik destek ve akran danışmanlığı kabullenme sürecini 3 kat hızlandırır.",
      "Cinsellik ve ilişkiler tanıdan sonra bitmez; tam aksine bilinçli ve güvenli biçimde devam eder."
    ],
    transcriptExcerpt: "Danışanlarım ilk odaya girdiklerinde 'Hayatım bitti mi?' diye soruyorlar. Onlara verdiğim ilk yanıt şu: 'Hayır, hayatın bitmedi; sadece yeni bir sağlık rutinini yönetmeyi öğreneceğin bir döneme adım atıyorsun.' Bilgi korkunun en etkili panzehiridir...",
    isExample: true
  },
  {
    id: "exp-3",
    slug: "av-deniz-kutlu",
    name: "Av. Deniz Kutlu",
    title: "İnsan Hakları ve Sağlık Hukuku Uzmanı",
    institution: "Hasta Hakları ve Eşitlik Hukuk Bürosu",
    category: "hukuk",
    categoryLabel: "Hukuk & Haklar",
    interviewTitle: "İş Yaşamında ve Sağlık Kuruluşlarında HIV ve Ayrımcılık Yasağı",
    duration: "12 dk",
    coverImage: "/src/assets/images/campaign_awareness_art_1792501315233.jpg",
    summary: "İşe girişlerde zorunlu HIV testi dayatması yasal mıdır? Sağlık personelinin gizlilik yükümlülüğü nedir? HIV pozitif bireylerin yasal hakları ve maruz kaldıkları ayrımcılığa karşı hukuk yolları.",
    keyPoints: [
      "İş Kanunu ve KVKK kapsamında işe alımlarda rıza dışı HIV testi talep edilemez.",
      "Sağlık çalışanlarının teşhisi başkalarıyla paylaşması TCK madde 136 uyarınca suçtur.",
      "HIV statüsü gerekçe gösterilerek işten çıkarılma haksız ve geçersiz fesihtir."
    ],
    transcriptExcerpt: "Türkiye'de en çok karşılaşılan sorunlardan biri, iş yerlerinin sağlık raporu adı altında gizlice HIV taraması yapmasıdır. Bu hem Anayasal özel hayatın gizliliğine hem de ulusal sağlık mevzuatına açıkça aykırıdır...",
    isExample: true
  },
  {
    id: "exp-4",
    slug: "dr-meric-yalcin",
    name: "Dr. Meriç Yalçın",
    title: "Halk Sağlığı Uzmanı & Gençlik Sağlığı Koordinatörü",
    institution: "Genç Cinsel Sağlık Bilgi Platformu",
    category: "danismanlik",
    categoryLabel: "Korunma & PrEP/PEP",
    interviewTitle: "Modern Korunma Araçları: PrEP ve PEP Nasıl Kullanılır?",
    duration: "16 dk",
    coverImage: "/src/assets/images/aramizda_hero_editorial_1792501314310.jpg",
    summary: "Pre-Exposure Prophylaxis (PrEP) ve Post-Exposure Prophylaxis (PEP) arasındaki farklar, Türkiye'deki erişim yolları ve kondom ile birlikte kombine korunma stratejisi.",
    keyPoints: [
      "PrEP, HIV bulaşma riski yüksek olan dönemlerde düzenli kullanılan koruyucu tedavidir.",
      "PEP acil durum frenidir; şüpheli temastan sonraki ilk 72 saatte acil servislere başvurulmalıdır.",
      "Kondom sadece HIV'i değil, diğer tüm cinsel yolla bulaşan enfeksiyonları (HPV, Sifiliz vb.) da engeller."
    ],
    transcriptExcerpt: "Cinsel sağlık yalnızca hastalıklardan kaçınmak değil; kişinin bedenine, sınırlarına ve haz hakkına saygı duyarak bilinçli kararlar alabilmesidir. PrEP ve PEP bu özgürlüğün bilimsel güvencesidir...",
    isExample: true
  }
];

// 3. HİKÂYELER (Gerçek deneyimler, anonimleştirilmiş, açık rıza ve hassasiyet ilkeleriyle)
export const LIVING_STORIES: LivingStory[] = [
  {
    id: "story-1",
    pseudonym: "Mert",
    age: 26,
    diagnosisYears: 4,
    location: "İstanbul",
    title: "Teşhis Masasında Başlayan Hayatım",
    excerpt: "22 yaşımdayken o zarfı açtığımda dünya başıma yıkıldı sanmıştım. Bugün her sabah tek bir hap alıp spora gidiyorum, mimarlık yapıyorum ve 3 yıldır süren harika bir ilişkim var.",
    fullStory: "İlk test sonucum 'pozitif' geldiğinde odadaki her şeyin sesi kısıldı sandım. Aklıma gelen ilk şey, 'Ben şimdi ne yapacağım, kimseyle evlenemeyecek miyim, erken mi öleceğim?' oldu. Çünkü okulda bize HIV hakkında öğretilen tek şey korkutucu uyarılardı.\n\nDoktorum bana oturup sakin bir ses tonuyla B=B gerçeğini anlattı. 'Mert, bu bir ölüm fermanı değil. Günlük tansiyon ilacı gibi bir ilaç alacaksın ve virüs kanında tespit edilemeyecek düzeye inecek. Kimseye de bulaştıramayacaksın.' dedi.\n\nİlacıma başladım. 2. ayın sonunda viral yüküm 'Belirlenemeyen' seviyeye indi. Şu an partnerimle açık, dürüst ve güvende bir ilişki yaşıyoruz. Aramızda kalmamalı çünkü suskunluk önyargıyı, önyargı ise korkuyu besliyor.",
    keyMessage: "Korktuğumuz şey virüs değil, insanların bilgisizliğidir.",
    readTime: "4 dk okuma",
    tag: "B=B ve İlişkiler"
  },
  {
    id: "story-2",
    pseudonym: "Ece",
    age: 29,
    diagnosisYears: 2,
    location: "Ankara",
    title: "Anne Olma Hayalim ve Sağlıklı Bebeğim",
    excerpt: "Pozitif olduğumu öğrendiğimde en çok anne olamayacağım diye ağlamıştım. 6 ay önce kızımı kucağıma aldım; o tamamen sağlıklı ve negatif.",
    fullStory: "Biyolog olarak bilime hep inandım ama söz konusu kendi bedeniniz olunca korkular mantığın önüne geçebiliyor. Eşimle evlenmeden önce test yaptırdığımızda benim sonucum reaktif çıktı.\n\nİlk soru 'Çocuk sahibi olamayacak mıyız?' oldu. Hekimimiz bize modern doğum ve gebelik protokollerini anlattı. Hamileliğim boyunca düzenli kontrollerimi yaptırdım, viral yüküm sıfır seviyesindeydi. Bebeğim doğduğunda koruyucu şurubunu aldı ve yapılan tüm PCR testleri negatif çıktı.\n\nBugün kızım kucağımda uyurken geriye dönüp baktığımda, o günlerde hissettiğim o ağır kederin sadece toplumsal bir yanılsama olduğunu anlıyorum. Kadınların cinsel sağlığı konuşulmadığı için bu kadar yalnızlaştırılıyoruz.",
    keyMessage: "Doğru tedaviyle HIV anne olmayı veya sağlıklı bir aile kurmayı engellemez.",
    readTime: "5 dk okuma",
    tag: "Aile ve Ebeveynlik"
  },
  {
    id: "story-3",
    pseudonym: "Arda",
    age: 24,
    diagnosisYears: 1,
    location: "İzmir",
    title: "Akran Dayanışması: Yalnız Değilmişim",
    excerpt: "Üniversitede okurken anonim test merkezine gitmiştim. Teşhis aldığımda beni ayağa kaldıran şey bir dernekteki akran danışmanının bir fincan çay eşliğindeki sohbeti oldu.",
    fullStory: "Test sonucumu Şişli'deki anonim merkezden aldım. Kimliğimi vermemiştim, bana bir kod verilmişti. Sonuç reaktif çıkınca oradaki psikolog ve akran danışmanı benimle 1 saat konuştu.\n\nBenzer yaşta bir gencin karşıma geçip 'Ben de 5 yıldır bu durumla yaşıyorum, bak buradayım, gülüyorum, çalışıyorum' demesi dünyadaki tüm tıp makalelerinden daha hızlı iyileştirdi ruhumu.\n\nŞimdi ben de gençlik kulüplerinde cinsel sağlık oturumları düzenliyorum. Gençler soru sormaktan utanmamalı. Kondom taşımak ayıp değil; test yaptırmak cesaret göstergesidir.",
    keyMessage: "Dayanışma, en az ilaçlar kadar hayati bir şifadır.",
    readTime: "3 dk okuma",
    tag: "Gençlik & Dayanışma"
  }
];

// 4. KORUNMA VE TEST REHBERİ
export const TESTING_CENTERS: TestingCenter[] = [
  {
    city: "İstanbul",
    district: "Şişli",
    name: "Şişli Belediyesi Gönüllü Danışmanlık ve Test Merkezi (GDTM)",
    type: "Belediye GDTM (Tamamen Anonim)",
    features: ["Ücretsiz", "Kimliksiz / Kod ile işlem", "Hızlı Parmak Ucu Testi", "Öncesi ve Sonrası Danışmanlık"],
    phone: "0212 234 48 31",
    note: "Hafta içi 09:00 - 17:00 arası randevusuz veya randevulu başvurulabilir."
  },
  {
    city: "İstanbul",
    district: "Beşiktaş",
    name: "Beşiktaş Belediyesi Sağlık İşleri GDTM",
    type: "Belediye GDTM (Tamamen Anonim)",
    features: ["Ücretsiz", "Anonim", "Cinsel Yolla Bulaşan Enfeksiyonlar Danışmanlığı"],
    phone: "0212 265 21 87",
    note: "Kimlik bilgisi kaydedilmez, sadece istatistiki yaş grubu alınır."
  },
  {
    city: "Ankara",
    district: "Çankaya",
    name: "Çankaya Belediyesi Gönüllü Test Merkezi",
    type: "Belediye GDTM (Tamamen Anonim)",
    features: ["Ücretsiz", "Güvenli ve Yargısız Alan", "Hekim Danışmanlığı"],
    phone: "0312 458 89 00",
    note: "Gizlilik esastır, test öncesi bilgilendirme yapılır."
  },
  {
    city: "İzmir",
    district: "Konak",
    name: "Konak Belediyesi Sağlık İşleri Danışma Birimi",
    type: "Belediye GDTM (Tamamen Anonim)",
    features: ["Ücretsiz Danışmanlık", "Yönlendirme", "Güvenli Cinsellik Kitleri"],
    phone: "0232 484 53 00",
    note: "Genç dostu danışmanlık hizmeti sunar."
  },
  {
    city: "Tüm Türkiye",
    district: "81 İl",
    name: "T.C. Sağlık Bakanlığı Devlet ve Şehir Hastaneleri Enfeksiyon Hastalıkları Polikliniği",
    type: "Devlet Hastanesi Enfeksiyon Polikliniği",
    features: ["ELISA 4. Kuşak Ag/Ab Testi", "Doğrulama (Western Blot / PCR)", "SGK Kapsamında Ücretsiz"],
    phone: "Alo 182 / MHRS",
    note: "Herhangi bir devlet hastanesinde Enfeksiyon Hastalıkları bölümüne başvurarak kan tahlili istenebilir."
  }
];

// 5. BLOG VE EDİTORYAL YAZILAR
export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "B=B (Belirlenemeyen = Bulaştırmayan) Neyi Değiştirdi? Bilimsel Bir Bakış",
    slug: "belirlenemeyen-bulastirmayan-bilimsel-bakis",
    category: "HIV ve AIDS",
    readTime: "5 dk okuma",
    date: "12 Mart 2026",
    author: "Dr. Selin Erdem",
    authorRole: "Enfeksiyon Hastalıkları Uzmanı",
    featured: true,
    excerpt: "PARTNER çalışmalarından bu yana tıp dünyasında kabul gören B=B gerçeği, HIV ile yaşayanların ilişkilerini, aile planlamasını ve toplum algısını kökten dönüştürdü.",
    content: [
      "2016 yılında tıp dünyası tarihi bir dönüm noktasına tanıklık etti. PARTNER 1 ve ardından gelen PARTNER 2 çalışmaları, binlerce farklı serodiskordan (biri HIV pozitif, biri HIV negatif) çifti yıllarca takip etti.",
      "Bu çalışmalarda çiftler toplamda 76.000'den fazla kez kondomsuz cinsel ilişkiye girdi. Sonuç ne oldu? HIV pozitif partnerin viral yükü kanda saptanamayan seviyedeyken (200 kopya/ml'nin altında) gerçekleşen tek bir bulaş dahi yaşanmadı. Risk: TAM OLARAK SIFIR.",
      "Bu gerçek, HIV pozitif bireylerin üzerindeki 'bulaştırıcı olma' kaygısını ortadan kaldırmakta ve güvenle sevebilmelerini sağlamaktadır.",
      "Ancak toplumun büyük bir kısmı hala bu bilimsel gerçeği bilmiyor. B=B bilgisinin yaygınlaşması, HIV ile ilişkili utanç ve damgalamayı bitirmenin en güçlü anahtarıdır."
    ],
    sources: [
      "Rodger AJ, et al. Risk of HIV transmission through condomless sex in serodifferent gay couples with the HIV-positive partner taking suppressive antiretroviral therapy (PARTNER): final results of a multicentre, prospective, observational study. The Lancet 2019.",
      "UNAIDS Explanatory Note on Undetectable = Untransmittable (U=U)."
    ]
  },
  {
    id: "blog-2",
    title: "Korunmasız Temastan Sonraki İlk 72 Saat: PEP Hayat Kurtarır",
    slug: "korunmasiz-temastan-sonraki-ilk-72-saat-pep",
    category: "Cinsel Sağlık",
    readTime: "4 dk okuma",
    date: "28 Şubat 2026",
    author: "Dr. Meriç Yalçın",
    authorRole: "Halk Sağlığı Uzmanı",
    excerpt: "Kondom yırtıldı, kaydı ya da korunmasız bir cinsel temas gerçekleşti. Panik yapmak yerine zamanla yarışmak gerek: Temas Sonrası Profilaksi (PEP) nedir ve nasıl alınır?",
    content: [
      "Cinsel yaşamda kazalar veya beklenmeyen durumlar yaşanabilir. Burada en kritik kural: Korkudan donup kalmak yerine hızlıca harekete geçmektir.",
      "PEP (Post-Exposure Prophylaxis), şüpheli temastan sonra virüsün bağışıklık hücrelerine yerleşip çoğalmasını önleyen 28 günlük bir antiretroviral ilaç tedavisidir.",
      "Zaman kısıtı: İdeal olarak ilk 24 saat içinde, en geç ise 72 saat içinde başlanmalıdır. 72 saat geçtikten sonra başlanan tedavinin etkinliği kanıtlanmamıştır.",
      "Nereye başvurmalı? Büyük kamu hastanelerinin Acil Servisleri veya Enfeksiyon Hastalıkları kliniklerine başvurarak 'HIV şüpheli temas sonrası profilaksi' talep edebilirsiniz."
    ],
    sources: [
      "CDC: Post-Exposure Prophylaxis (PEP) Clinical Guidance.",
      "Sağlık Bakanlığı HIV/AIDS Tanı ve Tedavi Rehberi 2024 Güncellemesi."
    ]
  },
  {
    id: "blog-3",
    title: "10 Yaygın Yanlış: HIV Hakkında Bildiğinizi Sandığınız Mitler",
    slug: "10-yaygin-yanlis-hiv-mitler",
    category: "Mitler ve Gerçekler",
    readTime: "6 dk okuma",
    date: "15 Şubat 2026",
    author: "ARAMIZDA Editoryal Ekip",
    authorRole: "İçerik Kurulu",
    excerpt: "Sivrisinek sokması, ortak tuvalet, öpüşme ve tırnak makası... Kulaktan kulağa yayılan ve gereksiz anksiyete yaratan efsaneleri tıp bilimiyle çürütüyoruz.",
    content: [
      "Mit 1: HIV öpüşmekle bulaşır. Gerçek: Tükürükte bulaşa yol açabilecek miktarda virüs bulunmaz. Tükürükteki enzimler virüsü etkisizleştirir.",
      "Mit 2: HIV pozitif birinin kullandığı çatalı yıkamadan kullansam virüs kaparım. Gerçek: HIV hava ile temas ettiğinde saniyeler içinde inaktive olur. Ortak mutfak eşyalarından bulaşma vakası tıp tarihinde yoktur.",
      "Mit 3: HIV pozitif insanların ömrü kısadır. Gerçek: Günümüz tedavileriyle HIV pozitif bir bireyin beklenen yaşam süresi, genel popülasyonla aynıdır.",
      "Mit 4: Test yaptırırsam adım her yere yayılır. Gerçek: Anonim Test Merkezlerinde kimlik bile sorulmaz. Hastanelerde ise sağlık verileri yasa ve meslek etiğiyle sıkı şekilde korunur."
    ],
    sources: [
      "European Centre for Disease Prevention and Control (ECDC) Mythbusters.",
      "Türk Tabipleri Birliği (TTB) Cinsel Sağlık ve Üreme Sağlığı Bülteni."
    ]
  },
  {
    id: "blog-4",
    title: "Damgalamanın Dili: 'AİDS'li' Demek Neden Zararlıdır?",
    slug: "damgalamanin-dili-stigma",
    category: "Toplumsal Önyargılar",
    readTime: "4 dk okuma",
    date: "02 Şubat 2026",
    author: "Uzm. Psk. Caner Aydın",
    authorRole: "Klinik Psikolog",
    excerpt: "Kelimeler sadece dünyayı tarif etmez, onu inşa eder. Bir bireyi bir virüsle etiketlemek yerine insan odaklı dil kullanmak neden hayatidir?",
    content: [
      "Tıbbi terminolojide bir insanı bir hastalığın sıfatı haline getirmek (örneğin 'AIDS'li' demek) kişiyi virüsten ibaret görmek demektir.",
      "Doğru kullanım: 'HIV ile yaşayan birey' veya 'HIV pozitif kişi'dir. Çünkü HIV, bir insanın kimliği değil; yönettiği bir sağlık durumudur.",
      "Toplumdaki ayrımcı ve suçlayıcı dil, insanların test yaptırmaktan korkmasına sebep oluyor. İnsanlar virüsten değil, etiketlenmekten korkuyor. Dili iyileştirdiğimizde toplumsal sağlığı da korumuş oluyoruz."
    ],
    sources: [
      "UNAIDS Terminology Guidelines.",
      "Kırmızı Kurdele İstanbul & Pozitif Yaşam Derneği Dilde Eşitlik Kılavuzu."
    ]
  },
  {
    id: "blog-5",
    title: "İş Yaşamında Haklarınız: İşveren HIV Testi İsteyebilir mi?",
    slug: "is-yasaminda-haklariniz-hukuk",
    category: "Haklar ve Farkındalık",
    readTime: "5 dk okuma",
    date: "20 Ocak 2026",
    author: "Av. Deniz Kutlu",
    authorRole: "Sağlık Hukuku Danışmanı",
    excerpt: "İşe giriş sağlık muayenelerinde rutin dışı test dayatmaları, gizli taramalar ve yasal koruma kalkanınız.",
    content: [
      "Türkiye Cumhuriyeti Anayasası'nın 17. ve 20. maddeleri kişisel dokunulmazlığı ve özel hayatın gizliliğini teminat altına alır.",
      "İşyeri hekimi veya işveren, yapılan işin niteliği doğrudan gerektirmediği sürece (ki hiçbir genel meslekte HIV riski yoktur) işe giriş muayenesinde HIV testi zorunlu kılamaz.",
      "Test yapılsa dahi hekimin bu sonucu işverene ifşa etmesi meslek sırrı ihlalidir ve cezai yaptırıma tabidir."
    ],
    sources: [
      "Türkiye İnsan Hakları ve Eşitlik Kurumu (TİHEK) Kararları.",
      "TCK Madde 136 - Kişisel Verileri Hukuka Aykırı Olarak Verme veya Ele Geçirme."
    ]
  }
];

// 6. AFİŞ VE KAMPANYA SLOGANLARI
export const CAMPAIGN_CAROUSEL_ITEMS = [
  {
    title: "Bilmek ayıp değil. Sormak serbest.",
    description: "Cinsel sağlık tabu değildir. Sorularını gizleme, bilimsel yanıtlarla güvende hisset.",
    color: "#7A1E2B",
    textColor: "#F2F0EC",
    badge: "KAMPANYA 01"
  },
  {
    title: "B=B: Belirlenemeyen = Bulaştırmayan",
    description: "Viral yük saptanamıyorsa bulaşma riski SIFIR. Sevgiye ve dokunmaya engel yok.",
    color: "#C04A4A",
    textColor: "#F2F0EC",
    badge: "BİLİMSEL GERÇEK"
  },
  {
    title: "Önyargıyı değil, kondomu tak.",
    description: "Kendini ve partnerini korumanın en pratik, en erişilebilir ve güvenli yolu.",
    color: "#F08A5D",
    textColor: "#241418",
    badge: "KORUNMA"
  },
  {
    title: "Virüs değil, önyargı hasta eder.",
    description: "Damgalama tanı almayı geciktirir. Yargılamayan, kapsayıcı bir toplum için buradayız.",
    color: "#B7A7C9",
    textColor: "#241418",
    badge: "DAYANIŞMA"
  }
];

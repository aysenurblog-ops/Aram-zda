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

export interface WrittenInterviewQA {
  questionNumber: number;
  sectionTitle?: string;
  question: string;
  answer: string;
  pullQuote?: string;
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
  format?: 'video' | 'written';
  contentType?: string;
  interviewTitle: string;
  duration?: string;
  coverImage: string;
  summary: string;
  keyPoints?: string[];
  transcriptExcerpt?: string;
  isExample: boolean;
  isEditorialGuide?: boolean;
  youtubeUrl?: string;
  youtubeEmbedUrl?: string;
  youtubeThumbnail?: string;
  writtenInterview?: {
    introNote?: string;
    draftNotice?: string;
    questions: WrittenInterviewQA[];
    closingQuote?: string;
    awaitingAssetsNote?: string;
  };
  articles?: ExpertArticle[];
  shortVideos?: ExpertShortVideo[];
  seo?: ExpertSEO;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  highlight?: string;
}

export const SOCIAL_LINKS = {
  instagram: {
    handle: '@aramizdaco',
    url: 'https://www.instagram.com/aramizdaco/',
    label: "Instagram'da Takip Et",
  },
  youtube: {
    url: 'https://youtu.be/boKupwUlpzk',
    embedUrl: 'https://www.youtube.com/embed/boKupwUlpzk',
    label: "YouTube'da İzle",
  },
};

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '1981',
    title: 'İlk resmî vaka bildirimleri',
    description: 'Daha sonra AIDS olarak tanımlanacak klinik vakalar tıp literatüründe bildirildi.',
  },
  {
    year: '1983',
    title: "HIV'in keşfi",
    description: 'Bilim insanları AIDS’e neden olan virüsü izole etti.',
  },
  {
    year: '1985',
    title: 'İlk HIV testi',
    description: 'İlk HIV antikor testinin onaylanmasıyla tanı alanında önemli bir adım atıldı.',
  },
  {
    year: '1987',
    title: 'İlk tedavi',
    description: "HIV'e karşı geliştirilen ilk antiretroviral ilaç onaylandı.",
  },
  {
    year: '1988',
    title: 'Dünya AIDS Günü',
    description: '1 Aralık, HIV ve AIDS konusunda toplumsal farkındalık ve dayanışmayı güçlendirmek amacıyla Dünya AIDS Günü olarak anılmaya başlandı.',
  },
  {
    year: '1991',
    title: 'Kırmızı kurdele',
    description: 'Kırmızı kurdele, HIV ile yaşayan bireylerle dayanışmanın uluslararası simgelerinden biri oldu.',
  },
  {
    year: '1996',
    title: 'Tedavide dönüm noktası',
    description: 'Kombine antiretroviral tedaviler, HIV ile yaşayan bireylerin yaşam beklentisini önemli ölçüde değiştirdi.',
  },
  {
    year: '2012',
    title: 'Korunmada yeni bir dönem',
    description: "HIV edinme olasılığını azaltmaya yönelik ilk PrEP ilacı ABD'de onaylandı.",
  },
  {
    year: 'Günümüz',
    title: 'Bilim ilerlemeye devam ediyor',
    description: "Etkili tedaviler sayesinde HIV ile yaşayan bireyler uzun ve sağlıklı bir yaşam sürdürebiliyor. Tedaviyle viral yükü kalıcı olarak belirlenemeyen düzeyde olan bireyler HIV'i cinsel yolla aktarmıyor. Bu bilimsel gerçek B=B, yani Belirlenemeyen = Bulaştırmayan olarak ifade ediliyor.",
    highlight: 'B=B — Belirlenemeyen = Bulaştırmayan',
  },
];

export const TIMELINE_SOURCES = [
  {
    label: 'HIV.gov — HIV and AIDS Timeline',
    url: 'https://www.hiv.gov/hiv-basics/overview/history/hiv-and-aids-timeline',
  },
  {
    label: 'WHO — Why the HIV Epidemic is Not Over',
    url: 'https://www.who.int/news-room/spotlight/why-the-hiv-epidemic-is-not-over',
  },
  {
    label: 'WHO — HIV and AIDS Questions and Answers',
    url: 'https://www.who.int/news-room/questions-and-answers/item/hiv-aids',
  },
];

export const PUBLICATIONS = {
  magazine: {
    id: 'aramizda-dergi-01',
    title: 'ARAMIZDA Dergi – Sayı 01 / 2027',
    subtitle: 'HIV, Yaşam ve Toplum',
    description:
      'Uzman röportajlarından toplumsal önyargılara, doğru bilinen yanlışlardan sinema ve dizilerde HIV temsiline kadar pek çok konuyu bir araya getirdiğimiz farkındalık dergimiz.',
    pageCount: 16,
    pdfFileName: 'aramızda. Sinemada ve dizilerde HIV.pdf',
    // Orijinal 16 sayfalık PDF projeye eklendiğinde bu yolu güncelleyin:
    pdfUrl: '',
    coverImage: '/assets/publications/aramizda-on-kapak.png',
    leftSpreadImage: '/assets/publications/aramizda-04-hiv-ve-aids.png',
    rightSpreadImage: '/assets/publications/aramizda-05-mit-mi-gercek-mi.png',
    previewPages: [
      {
        pageNumber: 1,
        label: 'Ön Kapak',
        src: '/assets/publications/aramizda-on-kapak.png',
        alt: 'ARAMIZDA Dergi Sayı 01 / 2027 — Ön Kapak',
      },
      {
        pageNumber: 4,
        label: 'Sayfa 04 · HIV ve AIDS Arasındaki Fark',
        src: '/assets/publications/aramizda-04-hiv-ve-aids.png',
        alt: 'ARAMIZDA Dergi Sayfa 04 — HIV ve AIDS Arasındaki Fark',
      },
      {
        pageNumber: 5,
        label: 'Sayfa 05 · Mit Mi, Gerçek Mi?',
        src: '/assets/publications/aramizda-05-mit-mi-gercek-mi.png',
        alt: 'ARAMIZDA Dergi Sayfa 05 — Mit Mi, Gerçek Mi?',
      },
      {
        pageNumber: 6,
        label: 'Sayfa 06 · HIV Tanısı ve Tedavi',
        src: '/assets/publications/aramizda-06-hiv-tanisi-ve-tedavi.png',
        alt: 'ARAMIZDA Dergi Sayfa 06 — HIV Tanısı ve Tedavi (Uzm. Dr. Pelin İrkören)',
      },
      {
        pageNumber: 7,
        label: 'Sayfa 07 · Önce İnsan.',
        src: '/assets/publications/aramizda-07-once-insan.png',
        alt: 'ARAMIZDA Dergi Sayfa 07 — Önce İnsan.',
      },
      {
        pageNumber: 8,
        label: 'Sayfa 08 · Önyargıyı Nerede Öğreniyoruz?',
        src: '/assets/publications/aramizda-08-onyargi.png',
        alt: 'ARAMIZDA Dergi Sayfa 08 — Önyargıyı Nerede Öğreniyoruz? (Celal Gündoğdu)',
      },
      {
        pageNumber: 9,
        label: 'Sayfa 09 · Olası Temastan Sonra',
        src: '/assets/publications/aramizda-09-olasi-temas.png',
        alt: 'ARAMIZDA Dergi Sayfa 09 — Olası Temastan Sonra',
      },
      {
        pageNumber: 12,
        label: 'Sayfa 12 · “İyi Ki Anlattın.”',
        src: '/assets/publications/aramizda-12-iyi-ki-anlattin.png',
        alt: 'ARAMIZDA Dergi Sayfa 12 — İyi Ki Anlattın.',
      },
      {
        pageNumber: 13,
        label: 'Sayfa 13 · Ekranda HIV Temsilleri',
        src: '/assets/publications/aramizda-13-ekranda-hiv.png',
        alt: 'ARAMIZDA Dergi Sayfa 13 — Ekranda HIV Temsilleri',
      },
      {
        pageNumber: 16,
        label: 'Arka Kapak',
        src: '/assets/publications/aramizda-arka-kapak.png',
        alt: 'ARAMIZDA Dergi Sayı 01 / 2027 — Arka Kapak',
      },
    ],
  },
  brochure: {
    id: 'aramizda-brosur',
    title: 'ARAMIZDA Broşür',
    description:
      'HIV hakkında temel bilgilere hızlı ve kolay bir şekilde ulaşmayı sağlayan, anlaşılır ve kapsayıcı bir bilgilendirme rehberi.',
    image: '/assets/publications/aramizda-brosur.png',
    downloadFileName: 'ARAMIZDA_Brosur.png',
  },
};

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
  isIllustrative?: boolean;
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
  coverImage?: string;
  coverAlt?: string;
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
    name: "Uzm. Dr. Pelin İrkören",
    title: "Enfeksiyon Hastalıkları ve Klinik Mikrobiyoloji Uzmanı",
    category: "enfeksiyon",
    categoryLabel: "Toplum ve HIV",
    topicTags: ["Toplum ve HIV", "Enfeksiyon Hastalıkları"],
    format: "video",
    contentType: "Video ve Yazılı Röportaj",
    interviewTitle: "HIV'i Konuşmanın Tam Zamanı",
    coverImage: "/assets/aistudio/K_rm_z__Koltukta_Net_Gu_lu_mseme_476395c7.png",
    summary: "HIV hakkında ne kadar doğru bilgiye sahibiz? Tanı ve tedavi süreçlerinden korunma yöntemlerine, erken tanının öneminden toplumdaki önyargılara kadar HIV hakkında merak edilenleri Uzm. Dr. Pelin İrkören ile konuştuk.",
    isExample: false,
    youtubeUrl: "https://youtu.be/boKupwUlpzk",
    youtubeEmbedUrl: "https://www.youtube.com/embed/boKupwUlpzk",
    youtubeThumbnail: "/assets/aistudio/K_rm_z__Koltukta_Net_Gu_lu_mseme_476395c7.png",
    writtenInterview: {
      introNote: "HIV hakkında ne kadar doğru bilgiye sahibiz? Tanı ve tedavi süreçlerinden korunma yöntemlerine, erken tanının öneminden toplumdaki önyargılara kadar HIV hakkında merak edilenleri Uzm. Dr. Pelin İrkören ile konuştuk.",
      draftNotice: "ARAMIZDA — Yazılı röportaj (editoryal çalışma taslağı)",
      questions: [
        {
          questionNumber: 1,
          sectionTitle: "HIV ve AIDS: Tanıdan Tedaviye",
          question: "HIV nedir? HIV ve AIDS arasındaki farkı açıklayabilir misiniz?",
          answer: `HIV, insan immün bağışıklık yetmezlik virüsü olarak bilinir. AIDS dediğimiz kavram ise edinilmiş immün yetmezlik ve HIV enfeksiyonunun çok daha ileri evrelerinde, bağışıklığın gerçekten kötüleştiği ve bağışıklık yetmezliğine gelindiği durumda isimlendirdiğimiz bir durumdur.`
        },
        {
          questionNumber: 2,
          sectionTitle: "HIV ve AIDS: Tanıdan Tedaviye",
          question: "Günümüzde HIV tanısı alan bir kişiyi nasıl bir tedavi süreci bekliyor?",
          answer: `HIV ile yaşayan kişilerde tedavi artık oldukça kolay. Tek tablet rejimlerin bulunduğu, düzenli tedaviler kullanıldığı şekilde viral yükün baskılandığı durumlar söz konusu.

Yurt dışında, Amerika'da daha farklı uzun dönemli enjeksiyon tedavileri de mümkün olmakla birlikte bu süreç tedaviler çerçevesinde sürdürülebiliyor.

Tabii ki hastaların kullandığı diğer ilaç tedavileriyle etkileşimleri, metabolik sorunlar, kardiyovasküler hastalıklar ve diğer ek problemler göz önünde bulundurularak her hasta ve her birey özelinde o kişiye özel en uygun tedavi seçilerek tedavi düzenleniyor.`
        },
        {
          questionNumber: 3,
          sectionTitle: "HIV ve AIDS: Tanıdan Tedaviye",
          question: "HIV enfeksiyonunun AIDS evresine ilerlemesinde hangi faktörler etkili olabilir? Erken tanı ve tedavi bu süreci nasıl etkiler?",
          answer: `Erken tanı ve tedavi, HIV enfeksiyonunun ilerlemesini ve bağışıklık yetmezliği gelişmesini kesinlikle önlemekte. Çünkü sizin HIV virüsüyle beraber geçirdiğiniz her dakika, her saniye, her sene sizin bağışıklığınızın giderek çökmesine ve vücutta genel bir tükenmişlik sendromuna yol açmakta.

Bu nedenle erken tanıyla beraber daha henüz lenfosit grupları ve diğer organlarda hasar gelişmeden virüsün baskılanması ve virolojik baskılanma elde edilmesi çok önemli.`
        },
        {
          questionNumber: 4,
          sectionTitle: "HIV ve AIDS: Tanıdan Tedaviye",
          question: "HIV ile yaşayan bir kişiyi dış görünüşünden veya belirtilerinden anlamak mümkün müdür? HIV enfeksiyonunda görülebilen belirtiler nelerdir?",
          answer: `HIV ile yaşayan bireyler bazen hiç semptom vermeyebilirler. Normal grip benzeri semptomlar dediğimiz ateş, öksürük, halsizlik, genel vücutta yaygın döküntüler olabilecek nonspesifik semptomlarla kendini gösterebilirler.

Bu evreyi atlattıktan sonra bazı kişilerin bağışıklık sistemi o kadar güçlüdür ki başka herhangi bir bulgu vermeden veya belirti göstermeden hastalar kendi yaşamlarına devam edebilirler.

Bazı kişilerde de, özellikle bu AIDS evresine ilerlediği durumlarda, gerçekten aşırı kilo kaybı, gece terlemeleri, yüksek ateş, tükenmiş bir vücut ve solgun bir suratla karşımıza gelebiliyorlar. İleri merkezlerde, üçüncü basamak kuruluşlarda takip ve tedavileri gerekiyor bu hastaların.`
        },
        {
          questionNumber: 5,
          sectionTitle: "HIV ve AIDS: Tanıdan Tedaviye",
          question: "Türkiye'de HIV tanısının gecikmesine yol açan başlıca etkenler sizce nelerdir?",
          answer: `Öncelikle ayrımcılık ve damgalanma olduğunu düşünüyorum. Çünkü insanlar her ne kadar korunmasız cinsel ilişki veya riskli davranışlarda bulunsalar da aile baskısı, iş yerinden atılma korkusu veya çevresindeki başka kişilerden alacağı tepkilerden korktukları için test sürecini giderek öteleyebiliyorlar ve bize çok daha ileri evrede ve gerçekten geri döndürülemez durumlarda gelebiliyorlar.`
        },
        {
          questionNumber: 6,
          sectionTitle: "HIV ve AIDS: Tanıdan Tedaviye",
          question: "B=B (Belirlenemeyen = Bulaştırmayan) kavramı ne anlama geliyor? Toplumun bu kavramı doğru anlaması neden önemli?",
          answer: `Belirlenemeyen eşittir bulaştırmayan, HIV tedavisinde ve takibinde gerçekten çığır açan noktalardan biri.

Çünkü belirlenemeyen eşittir bulaştırmayan, biraz önce bahsetmiş olduğum ayrımcılık ve damgalanma konusuna önemli ket vuran basamaklardan biri.

Uygun tedavi altında düzenli tedavi kullanan bir kişinin altı aydan uzun süre boyunca kandaki HIV RNA seviyesi ölçülemez, yani belirlenemez duruma geldiğinde korunmasız cinsel yolla partnerine HIV virüsü bulaştırma riskinin olmadığı gösterilmiştir. Bu, HIV takibinde ve HIV sürecinde ayrımcılık ve damgalanmaya engel olacak en büyük basamaklardan biridir.

Toplumun bu kavramı doğru anlaması önemli çünkü bu kavramla birlikte korunmasız cinsel ilişkilerin ve çocuk yapabilmenin de önü açılıyor.

HIV ile yaşayan bir kişi uygun tedavi altında çocuk sahibi olabilecek. HIV ile yaşamayan bir kişiyle hemen hemen aynı yaşam standartlarına, aynı kaliteye ve aynı olanaklara sahip olabilecekler.

Bu aşamada ayrımcılık ve damgalanma bir yana, hayat kalitesini artırmak ve toplum bilincini sağlamak konusunda çok önemli bir terim olduğunu düşünüyorum.`
        },
        {
          questionNumber: 7,
          sectionTitle: "HIV ve AIDS: Tanıdan Tedaviye",
          question: "HIV'in günümüzde tedaviyle kontrol altında tutulabilmesine rağmen hâlâ korkuyla anılmasını nasıl değerlendiriyorsunuz?",
          answer: `1980'lerde ilk başta tanılar ve bu AIDS kavramı karşımıza çıkıyor. Ondan sonra da belli başlı ünlüler, özellikle Freddie Mercury gibi, hayatı film olmuş, sanatsal alanlarda da gördüğümüz ve insanların genellikle belki kanserden daha çok korktuğu, güncel tedavi ve takip yöntemlerini bilmeden tamamen yıllar öncesinin bizde bıraktığı korku ve ön yargılarla yaklaştığımız için belki de şu an hâlâ bu şekilde korkuluyor.`
        },
        {
          questionNumber: 8,
          sectionTitle: "HIV ile Yaşamak",
          question: "Araştırmacıları arasında yer aldığınız “Kronik İnflamatuar Bir Durum Olarak HIV İnfeksiyonu: Tedavi Sonuçlarımız” başlıklı çalışmanızdan hareketle, HIV tedaviyle baskılandığında bile bağışıklık sisteminde ne gibi değişiklikler devam edebilir?",
          answer: `HIV'in yarattığı da bir stres var tabii ki vücutta. Bir kronik enflamasyon süreci ve immün yaşlanmaya neden olmakta.

O yüzden her ne kadar tedavi altında HIV virüsünü baskılasak da özellikle geç tanı almış veya geç tedavi başlanmış kişilerde vücutta gelen hasarı, özellikle yaş ilerledikçe rejenere etmek, yenilemek çok zor oluyor.

Yaşlanmanın getirdiği bir kronik enflamasyon, üzerine enfeksiyonun bir kronik yükü, hastalar çok farklı şekillerde karşımıza gelebiliyorlar.`
        },
        {
          questionNumber: 9,
          sectionTitle: "HIV ile Yaşamak",
          question: "HIV ile yaşayan bireylerin uzun dönem sağlık takibinde yalnızca viral yükün kontrol altında olması yeterli midir? Başka hangi sağlık göstergeleri önem taşır?",
          answer: `HIV ile yaşayan bir bireyi gerçekten multidisipliner olarak ele almak zorundayız. Çünkü bu kişinin kalp ve damar hastalığı, endokrin ve metabolik hastalıkları, mental sağlığı ve psikolojisi dahil çok yönlü bir şekilde belli alanlarda uzmanlaşmış ekipler tarafından takip edilmesi gerekiyor.

Çünkü hasta bir bütün. Hastanın sadece HIV enfeksiyonu yok veya hastanın sadece kullandığı belli bir tedavi yok.

Özellikle yaşam süresi de uzuyor. Normal popülasyonun ortalama yaşam süresi ne kadar uzuyorsa bu kişilerin de yaşam süreleri uzuyor ve HIV tedavisi alıyor olsalar bile bu hastaların takipte tansiyon problemleri, şeker problemleri, kendi işleriyle alakalı psikolojik problemleri her zaman karşımıza çıkabilecek.

O yüzden kişiyi bir bütün olarak ele almalı ve gerektiği takdirde multidisipliner bir şekilde sadece enfeksiyon hastalıkları ve klinik mikrobiyoloji uzmanları değil, bütün uzmanlık alanlarını da konuya dahil ederek hastayı takip etmek gerekiyor.`
        },
        {
          questionNumber: 10,
          sectionTitle: "HIV ile Yaşamak",
          question: "HIV ile yaşayan bireylerin uzun dönemde yaşam kalitesini etkileyebilecek sağlık sorunları nelerdir?",
          answer: `Uzun dönemde özellikle ilaç etkileşimlerinden kaçınmaya çalışıyoruz. Bu geriatri popülasyonu olabilir. Onun dışında eklenen diğer yaşla ilgili kanserler, romatizmal hastalıklar, aklımıza gelmeyecek bir sürü ek problem karşımıza çıkabilir.

Bazı kanserleri tetikleyebiliyor. Genellikle bu tedavisiz HIV ile yaşayan kişilerde gördüğümüz problemler. Fırsatçı enfeksiyonlar ve belli bazı kanser türleri için çok önemli ve takip edilmesi gerekiyor.

Özellikle bu HIV virüsünün tutunduğu CD4 lenfositler dediğimiz sayı belli bir sayının altında olduğu takdirde çeşitli lenfoma, lösemi, Kaposi sarkomu dediğimiz cildi veya iç organları tutabilen başka bir kanser türü karşımıza çıkabiliyor.

Aynı şekilde CD4 sayısı dediğimiz lenfosit alt grup sayısı belli bir sayının altında olduğu zaman bu hastalar verem ve fırsatçı enfeksiyonlar için açık ve korunmasız hâle geliyorlar. Sadece tanıyıp tedavi başlamak önemli değil. Takip edilmesi önemli.`
        },
        {
          questionNumber: 11,
          sectionTitle: "HIV ile Yaşamak",
          question: "Düzenli tedavi ve takip, kişinin genel sağlığının korunmasında nasıl bir rol oynar?",
          answer: `Düzenli tedavi ve takip hastaların sağlıklı yaşlanması, olası etkenlere karşı korunmasında oldukça önemli.

HIV ile yaşayan bir bireyin takibi sadece ilaçlarının yazılması veya belli kan tetkiklerinin yapılması değil, eş zamanlı olarak mevsimsel veya dönemsel olarak aşılarının planlanması, taramalarının yapılması, mental ve psikiyatrik sağlığının değerlendirilmesi, kanser taramaları ve aklınıza gelebilecek her türlü alanda normal bir bireyin takip edilmesi gerektiği gibi izlenmesi gerekiyor.

Antiretroviral tedavi kür sağlayan bir tedavi değil. Ne yazık ki HIV enfeksiyonuyla ilgili böyle bir kür şansımız henüz mevcut değil. Baskılayabiliyoruz ancak lenfositlerin içinden, yani o rezervuar dokudan veya diğer lenfoid organlardan geri virüsün kana çıktığı durumlar gelişebiliyor. Baskıyı kaldırdığımız zaman hem viral yük artıyor hem de daha önce kullanmış olduğumuz ilaçlara karşı direnç gelişme riski ortaya çıkıyor.

O yüzden başlanan bir tedavinin mümkün olduğunca ömür boyu kullanılması öneriliyor. Tedavi kesinlikle tanı aldıktan sonra kesilmemesi gerekiyor.

Zaten ilaçları da üçer aylık yazıyoruz. En kötü üç ayda bir hastayı, herhangi bir tetkik yapmasanız da bir görüp doğru içiyor musun, başka bir şey kullanıyor musun, hayatında başka giden ters bir şey var mı gibi sorgulamak gerekiyor. O yüzden tedavi altındaki bir hasta üç ayda bir kesin size geliyor.`
        },
        {
          questionNumber: 12,
          sectionTitle: "HIV ile Yaşamak",
          question: "Klinik deneyimlerinizden yola çıkarak HIV ile yaşayan bireylerin sağlık hizmetlerine erişimini nasıl değerlendiriyorsunuz? Bu süreçte karşılaşılan zorluklar veya sunulan destekler nelerdir?",
          answer: `Tanı aldıktan sonra tedaviye erişimleri çok kolay. Devlet, enfeksiyon hastalıkları uzmanının çıkardığı raporla beraber HIV ile yaşayan kişilerin tedavilerini tamamen karşılıyor.

Asıl önemli nokta kişilerin tanı alma süreci. Kişilerin tanı alma sürecinde hastanelerde ve belli sağlık kuruluşlarında, aile hekimliklerinde bile bu testler yapılıyor, tarama testleri yapılıyor. Ancak ayrımcılık ve damgalanmayla birlikte toplumdaki korku ve önyargı hastaların tanı almasını geciktiriyor.

Bu bağlamda da sivil toplum kuruluşları ve bu kuruluşlarla birlikte görev yapan anonim test merkezleri var. İstanbul, Ankara, İzmir, Mersin, Diyarbakır gibi bazı büyük şehirlerde tamamen herhangi bir kimlik numarası verilmeden sadece sıra numarası alarak anonim bir şekilde test yaptırıp tanı almak mümkün.

Ancak tabii ki halkın bu konuda bilgilendirilmesi ve böyle bir şeyin varlığından haberdar olması gerekiyor.

Bir şekilde bu önyargılar veya toplum baskısı kırılabilirse tedavi süreçleri devlet tarafından destekleniyor ve çok da başarılı sonuçlar elde ediyoruz.`
        },
        {
          questionNumber: 13,
          sectionTitle: "HIV ile Yaşamak",
          question: "Söz konusu araştırmanızdan, toplumun HIV ile uzun süreli yaşam hakkında bilmesini istediğiniz en önemli bulgu nedir?",
          answer: `HIV kontrol edilebilir bir hastalıktır. Tanı aldıktan sonra uygun tedavi ve bireyselleştirilmiş yöntemlerle birlikte HIV ile yaşayan kişilerin HIV ile yaşamayan bir kişiden herhangi bir farkı yoktur.

Bunun bilinmesi hem bulaştırıcılığın kırılması hem de kişilerin daha sağlıklı ve mental olarak daha iyi bir hayat sürmesi için çok önemlidir.`
        },
        {
          questionNumber: 14,
          sectionTitle: "HIV'den Korkmak mı, Bilgi Sahibi Olmak mı?",
          question: "Gençlerin HIV ve diğer cinsel yolla bulaşan enfeksiyonlar konusunda en sık yanlış bildiği konular nelerdir?",
          answer: `Toplumda şöyle bir algı var: HIV virüsü sadece belli bir popülasyonda belli riskli davranışlarla bulaşır düşüncesi. Bu aslında tamamen doğru bir düşünce değil.

HIV virüsü ve diğer hepatitler dediğimiz veya bazı başka cinsel yolla bulaşan hastalıklar, evet, korunmasız cinsel ilişkiyle bulaşabilir ama bunun dışında kan ve kan ürünleriyle veya uygunsuz enjektör kullanımıyla, damar içi uyuşturucu kullanımıyla da geçmektedir.

Ama onun dışında aynı evde yaşayan kişilerin aynı masada yemek yemesi, sarılması, öpüşmesi, tokalaşması gibi herhangi bir cinsel yol olmadan veya kan veya herhangi bir vücut sıvısı alışverişi olmadan geçmesi mümkün değildir.

Cinsel ve kan yolunun dışında anneden bebeğe geçebilir, emzirme yoluyla bebeğe geçebilir.

Ancak hem ayrımcılık hem de damgalanma noktasında önemli ki aynı evde yaşayan kişiler aynı tuvaleti kullanmakla, aynı masada yemek yemekle, aynı odada çay içmekle bulaş yaşamıyorlar.`
        },
        {
          questionNumber: 15,
          sectionTitle: "HIV'den Korkmak mı, Bilgi Sahibi Olmak mı?",
          question: "HIV'den korunmak için günümüzde hangi yöntemler kullanılabiliyor?",
          answer: `En etkili yol korunmak, yani kondom kullanmak. Kondom kullanmak hem HIV'e hem de diğer cinsel yolla bulaşan hastalıklara karşı koruyor ve güvenli cinsel ilişki dediğimiz tanımı karşılıyor.

O yüzden özellikle çok partnerli veya riskli davranışlarda bulunabilecek kişilerin korunarak cinsel ilişkiye girmesi, HIV dahil bütün enfeksiyon etkenleri açısından oldukça koruyucu bir yöntem.

Onun dışında koruma tedavilerine alakalı temas öncesi profilaksi ve temas sonrası profilaksi kavramlarımız var.

Temas sonrası profilaksiye gelecek olursak temasın ne yöntemle olduğu önemli. İlk 72 saat içinde başlanan koruyucu tedavi hastalarda çok ciddi sıkıntıların gelişmesine engel oluyor ve bu tedaviyi yaklaşık bir ay kadar devam ettiriyoruz.

Ancak özellikle sağlık çalışanları çerçevesinden baktığımız zaman kan yoluyla enjektör batması veya aynı enjektör kullanımıyla gelişebilecek enfeksiyonları önlemek istediğimizde saatler içinde temas sonrası koruma profilaksi tedavilerini başlayıp hastalarda enfeksiyon gelişmesini önleyebiliyoruz.`
        },
        {
          questionNumber: 16,
          sectionTitle: "HIV'den Korkmak mı, Bilgi Sahibi Olmak mı?",
          question: "HIV açısından riskli bir temas yaşadığını düşünen birey ilk olarak ne yapmalıdır?",
          answer: `Riskli temas yaşadığını düşünen birey eğer adli bir olguysa, istenmeyen bir cinsel ilişki ise, karşı tarafın durumu bilinmiyorsa veya karşı taraf HIV ile yaşayan kişi ise cinsel ilişki bağlamında ilk 72 saat içinde bir sağlık kuruluşuna başvurmalı ve koruyucu tedavileri almalı.

Ama şöyle durumlar da oluyor: Bir dönem korunmasız cinsel ilişkim oldu ama üstünden de 72 saat geçti. Bende de hafif ateş, kırgınlık, nonspesifik semptomlar başladı. Ne yapmalıyım, derse burada tarama testleri devreye giriyor.

Şu an ülkemizde dördüncü kuşak antijen-antikor kombine tarama testleri mevcut. Takriben üçüncü hafta, yani ilişki sonrası üçüncü hafta itibariyle pozitifleşmeye başlıyorlar. Negatif olursa biz hastaları üç ay sonra kadar tekrar çağırıp bir kere daha test edelim diyoruz.`
        },
        {
          questionNumber: 17,
          sectionTitle: "HIV'den Korkmak mı, Bilgi Sahibi Olmak mı?",
          question: "HIV testinde pencere dönemi nedir? Test zamanlaması ve sonuçların değerlendirilmesi açısından neden önemlidir?",
          answer: `Pencere dönemi ilişkiyle beraber HIV virüsünün vücuda alınması ve vücudun bu sırada tespit edilebilir düzeyde antikorların oluşmaya başladığı döneme kadar geçen süredir.

Bu neden bizim için önemli? Çünkü virüsü ilk aldığımızda vücudumuzda ve periferik kanımızda bu virüsü tespit edecek kadar bir virüs veya bağışıklık hücresi veya antikor partikülü tespit edemiyoruz.

Korunmasız cinsel ilişki sonrasında en az üç hafta sonra hastaları test etmeye çağırıyoruz ki eğer herhangi bir antijen-antikor kompleksi oluştuysa, tespit edilebilir düzeye geldiyse biz bunu o zaman tespit edelim diye.

Test zamanlaması şu açıdan önemlidir: Ne kadar erken tanı koyarsak o kadar vücudu ve lenfosit alt gruplarını koruyabiliriz. Virüsün vücutta yarattığı hasar kontrol edilemez düzeye gelmeden eğer antiviral tedavi başlanırsa o zaman çok daha sağlıklı ve uzun dönem sonuçlar elde edebileceğimiz için hastaları erken test etmeye çağırıyoruz.`
        },
        {
          questionNumber: 18,
          sectionTitle: "HIV'den Korkmak mı, Bilgi Sahibi Olmak mı?",
          question: "PrEP ve PEP arasındaki fark nedir? Hangi durumlarda kullanılırlar?",
          answer: `PrEP ve PEP medikal koruyucu tedavilerdir. Bunlar pre-exposure profilaksi, yani temas öncesi profilaksi ve post-exposure profilaksi dediğimiz temas sonrası profilaksi tanımlarıdır. Riskli davranış öncesinde veya sonrasında uygulanan rejimlerdir.

PrEP'te cinsel ilişkiye girmeden önce eğer karşı tarafın HIV ile yaşayan biri olduğunu biliyorsak tek tablet rejim belli aralıklarla cinsel ilişki sıklığına göre önerilebiliyor. Avrupa ve Amerika'da daha yaygın ve geri ödemede de olan bir sistem ancak bizim ülkemizde henüz resmi bir şekilde geri ödemede değil.

Bunun şöyle bir handikapı var. Bu hastalarda biraz da yalancı bir güvene neden oluyor ve hastaların kondom kullanmasını birazcık daha engelliyor. Çünkü nasılsa HIV'den korunuyorum düşüncesiyle, sanki başka hiçbir cinsel yolla bulaşan hastalık yokmuş gibi, sahip olduğu güvenle beraber diğer enfeksiyonlara karşı açık hâle geliyorlar.

O yüzden kondom ve korunmalı ilişki bizim için en önemli ve en güvenilir olanı.

PEP tedavileri de değerlendirilebilir. Bunlarda genellikle 28 gün kadar tedaviye devam ediyoruz ve normal bir tedavi rejimi uyguluyoruz. Bu hastayı da serolojik ve bazı ileri tetkiklerle takip edip virüsün yerleşmediğini saptıyoruz.

Hap formunun dışında aylık veya belli süreli enjeksiyon tedavileri var. Ancak ülkemizde henüz bunlar ruhsatlandırılmadı. Beklenen tedaviler var.

Kişilerin sağlık kuruluşuna erken dönemde başvurup bu koruyucu tedavileri almaları ileride başka bir hastalık veya daha ileri bir durum gelişmemesi için çok daha değerli.`
        },
        {
          questionNumber: 19,
          sectionTitle: "HIV'den Korkmak mı, Bilgi Sahibi Olmak mı?",
          question: "HIV'e karşı geliştirilmiş bir aşı var mı? Bu alandaki bilimsel çalışmalar hangi aşamada?",
          answer: `Ruhsatlandırılmış bir aşı yok. Çalışmalar devam ediyor tabii ki ama bilimsel olarak örnek verebileceğim belki en değerli şeylerden biri, bazı indeks vakalarda kemik iliği nakliyle kür vakaları var.

Onun dışında yeni hematoloji alanında CAR-T hücre teknolojileri ve çalışmaları var. Bu lenfosit alt gruplarındaki reseptörlerin ve partiküllerin değişimiyle beraber HIV'in hiç tutunmayacağını sağlamak üzerine bazı çalışmalar var ama ruhsatlandırılmış, normal rutin pratiğimizde olan çalışmalar değiller.

Normal günlük tek tablet rejimlerini şu an bizim günlük pratiğimizde uygulayabileceğimiz en etkili ve bilimsel yöntem olarak belirtebiliriz.`
        },
        {
          questionNumber: 20,
          sectionTitle: "HIV'den Korkmak mı, Bilgi Sahibi Olmak mı?",
          question: "HIV dışında cinsel yolla bulaşabilen hangi enfeksiyonlara karşı aşıyla korunmak mümkün? Gençlerin özellikle HPV ve Hepatit B aşıları hakkında neleri bilmesi gerekiyor?",
          answer: `Aşılama gerçekten her anlamda çok önemli. Human papilloma virüsü, HPV ve hepatit B virüsünün aşıyla korunabilirliği kanıtlanmış bir şey.

1998 yılı sonrasında doğan kişilere hepatit B virüsü aşılaması devlet tarafından yenidoğan ve çocuk aşılaması programında var. O yüzden 1998 yılından sonra doğan kişiler genellikle aşılanmış. Ama yine de kişilerin en azından hayatında bir kere hepatit B antikoru baktırmasında fayda var ki vücudundaki antikor seviyesi koruyucu düzeyde mi diye.

Onun dışında human papilloma virüsü bu aralar çok da gündem. Medyadan da takip ediyorsunuzdur. Yine korunmasız cinsel ilişkilerde, riskli temaslarda kansere kadar yol açabilen sonuçlara neden oluyor. Bu açıdan çok önemli.

Özellikle istiyoruz ki biz bir genç insan cinsel aktif döneme gelmeden önce aşılarını olsun ki sağlıklı ve güvenli bir cinsel yaşam deneyimleyebilsin.

Ama tabii devletin karşılamadığı durumlarda bu biraz daha yüklü bir miktara sebep olabiliyor. Herkes karşılayamayabiliyor. Yanıtı alabilmek için 26 yaşına kadar veya ilk cinsel ilişkiyi yaşamadan yaptırılması öneriliyor. Kansere karşı önleyici etkisi var.`
        },
        {
          questionNumber: 21,
          sectionTitle: "HIV'den Korkmak mı, Bilgi Sahibi Olmak mı?",
          question: "İnsanların HIV testi yaptırmaktan çekinmesinde toplumsal yargıların nasıl bir etkisi olabilir?",
          answer: `Ailesel ilişkiler, iş ilişkileri, arkadaşlık ilişkilerinden tutun, genelde toplumda kabul görme kaygısı veya dışlanma korkusu hastaların tanı alma süreçlerini geciktiriyor.

Bunu önleyebilmenin en güzel yolu da halkın bilgilendirilmesi, farkındalık çalışmalarının devam ettirilmesi, sivil toplum kuruluşlarının belki biraz daha yüksek sesle konuşması ve tedavilerin gerçekten etkin olduğunu, belirlenemeyen eşittir bulaştırmayanın bir gerçek olarak kabul gördüğünün belirtilmesidir.`
        },
        {
          questionNumber: 22,
          sectionTitle: "HIV'den Korkmak mı, Bilgi Sahibi Olmak mı?",
          question: "Sağlık çalışanlarının kullandığı dil ve hastaya yaklaşımı, HIV ile yaşayan bireylerin tedaviye güvenini ve devamlılığını nasıl etkileyebilir?",
          answer: `Hasta güvenliği ve gizliliği en önemli konulardan biridir. Yeri geliyor ki bazı hastane sistemlerinde tanı bile görünmüyor. Bu aynı şey psikiyatrinin notlarında da vardır mesela. Başka insanların görüşüne veya izlemesine kapatılabilir.

Tamamen başvurduğunuz kişiyle olan frekans uyumu, enerji uyuşmasıyla alakalı olabilir. Ama her kime başvurursanız başvurun, özellikle bir enfeksiyon hastalıkları uzmanına başvurduğunuzda ve böyle bir durum olduğunda kesinlikle ben herhangi bir şekilde yargılayıcı, dışlayıcı veya sizi kötü hissettiren bir tavırla karşılaşacağınızı düşünmem.

Çünkü biz zaten bunun eğitimini almış ve bu noktada bu tarz riskli durumlarda olan kişilere karşı nasıl davranacağımızın da farkında olan insanlarız.

Ama bunun dışında hasta güvenliği ve gizliliğinin son derece önemli olduğunu, hastayla yaşanan ve paylaşılan durumların başka bir üçüncü kişiyle paylaşılmayacağının garantisini de vermek durumundayız.

Hastanın o anlamda konforlu olması ve size tamamen güvenmesi çok önemli ki hem tedavi uyumu artsın hem de takiplerine korkarak değil, heyecanla, belki severek veya hayatındaki bazı şeyleri paylaşmaya hevesli olarak gelsin istiyoruz.`
        },
        {
          questionNumber: 23,
          sectionTitle: "ARAMIZDA'ya Özel Kapanış Sorusu",
          question: "Projemizin sloganı “Bazı şeyler aramızda kalmamalı.” Sizce HIV konusunda artık aramızda kalmaması gereken en önemli bilgi nedir?",
          answer: `HIV enfeksiyonunun önlenebilir, tanı koyulabilir ve tedavi edilebilir enfeksiyon hastalığı olduğu, aynı zamanda uygun tedaviler altında neredeyse bulaştırıcılığının tamamen önlenebildiği aramızda kalsın.`
        }
      ]
    },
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
    seo: {
      title: "Uzm. Dr. Pelin İrkören: HIV'i Konuşmanın Tam Zamanı | ARAMIZDA",
      description: "HIV hakkında ne kadar doğru bilgiye sahibiz? Tanı ve tedavi süreçlerinden korunma yöntemlerine, erken tanının öneminden toplumdaki önyargılara kadar HIV hakkında merak edilenleri Uzm. Dr. Pelin İrkören ile konuştuk.",
      ogTitle: "HIV'i Konuşmanın Tam Zamanı | Uzm. Dr. Pelin İrkören",
      ogDescription: "HIV hakkında ne kadar doğru bilgiye sahibiz? Tanı ve tedavi süreçlerinden korunma yöntemlerine, erken tanının öneminden toplumdaki önyargılara kadar HIV hakkında merak edilenleri Uzm. Dr. Pelin İrkören ile konuştuk.",
      ogImage: "/assets/aistudio/K_rm_z__Koltukta_Net_Gu_lu_mseme_476395c7.png"
    }
  },
  {
    id: "exp-celal-gundogdu",
    slug: "celal-gundogdu",
    name: "Celal Gündoğdu",
    title: "Sosyolog",
    category: "psikoloji",
    categoryLabel: "Toplum ve HIV",
    topicTags: ["Toplum ve HIV", "Psikoloji & Dayanışma"],
    format: "written",
    contentType: "Yazılı Röportaj",
    interviewTitle: "HIV'in Ötesinde: Toplum, Önyargılar ve Sessizlik",
    coverImage: "/assets/aistudio/celal-gundogdu_af768da8.png",
    summary: "HIV ile yaşamak yalnızca tıbbi bir süreçten ibaret değil. Toplumsal önyargılar, ayrımcılık, mahremiyet ve bireylere yüklenen anlamlar da bu deneyimin önemli bir parçası. Sosyolog Celal Gündoğdu ile HIV'in toplumsal boyutunu, medyanın rolünü ve artık hangi sessizlikleri bozmamız gerektiğini konuştuk.",
    isExample: false,
    writtenInterview: {
      introNote: "HIV ile yaşamak yalnızca tıbbi bir süreçten ibaret değil. Toplumsal önyargılar, ayrımcılık, mahremiyet ve bireylere yüklenen anlamlar da bu deneyimin önemli bir parçası. Sosyolog Celal Gündoğdu ile HIV'in toplumsal boyutunu, medyanın rolünü ve artık hangi sessizlikleri bozmamız gerektiğini konuştuk.",
      questions: [
        {
          questionNumber: 1,
          question: "HIV ile yaşamak mı, HIV ile yaşayan biri olarak toplumda var olmak mı daha zor?",
          answer: `Aslında ikisi de zor, ancak aralarında önemli bir fark olduğunu düşünüyorum. HIV ile yaşamak bugün tıbbi açıdan yönetilebilir bir süreçken, HIV ile yaşayan bir birey olarak toplumda var olmak hâlâ ciddi güçlükler barındırıyor.

HIV ile yaşayan bireyler yalnızca bir virüsle değil, aynı zamanda toplumun o virüse yüklediği anlamlarla da mücadele etmek zorunda kalıyor. Damgalanma ve ayrımcılık, bireyin yaşamının birçok alanına sirayet ediyor. Goffman’ın damgalanma yaklaşımından hareketle söyleyecek olursak HIV, kişinin toplumsal kimliğinin önüne geçebilen bir etikete dönüşüyor. Birey artık yalnızca bir çalışan, arkadaş, partner, ebeveyn ya da yurttaş olarak değil, HIV statüsü üzerinden tanımlanmaya başlanıyor.

Burada toplumun bir öteki yaratma mekanizmasıyla karşı karşıyayız. HIV ile yaşayan bireyler, çoğunlukla görünmez kılınan, hakkında konuşulan ama kendisine söz hakkı tanınmayan bir gruba dönüşüyor.

Bunun en önemli nedenlerinden biri de HIV’in tarihsel olarak cinsellikle ilişkilendirilmesi. HIV’in cinsel yolla bulaşabilmesi, toplumda kişinin cinsel yaşamına ilişkin bir sorgulamanın başlamasına neden oluyor. Böylece sağlık durumuna ilişkin bir mesele, kişinin ahlakının, yaşam biçiminin ve hatta karakterinin sorgulandığı bir alana taşınıyor.

Dolayısıyla benim için asıl mesele şu: Bir insanın HIV ile yaşaması değil, toplumun o insanın nasıl yaşaması gerektiğine karar verme hakkını kendinde görmesi.`
        },
        {
          questionNumber: 2,
          question: "Neden bazı sağlık sorunları toplumda empatiyle karşılanırken HIV söz konusu olduğunda ahlaki sorgulamalar başlıyor?",
          answer: `Bunun önemli nedenlerinden birinin HIV’in tarihsel ve kültürel temsili olduğunu düşünüyorum.

HIV’in ilk ortaya çıktığı dönemlerde özellikle eşcinsel erkeklerle ve LGBTİ+ topluluklarıyla özdeşleştirilmesi, virüsün toplumsal algısının oluşmasında oldukça belirleyici oldu. Medya, siyaset ve dönemin sağlık politikaları aracılığıyla HIV, yalnızca bir sağlık meselesi olarak değil, belirli grupların yaşam biçimleriyle ilişkilendirilen bir mesele olarak sunuldu.

Burada hastalıkların toplumsal olarak nasıl anlamlandırıldığına bakmamız gerekiyor. Toplum bazı sağlık sorunlarını kişinin iradesi dışında gelişen talihsizlikler olarak görürken HIV söz konusu olduğunda kişinin geçmişini, cinsel yaşamını ve tercihlerini sorgulamaya başlıyor. Yani sağlık durumunun kendisinden çok, o sağlık durumunun nasıl edinilmiş olabileceği üzerinden bir ahlak yargısı kuruluyor.

Cinsel özgürlüğün hâlâ çeşitli toplumsal normlarla sınırlandırıldığı bir yerde, kişinin cinsel yaşamının HIV üzerinden sorgulanması bu ayrımcılığı daha da derinleştiriyor. Üstelik HIV yalnızca cinsel yolla bulaşmıyor; kan yoluyla ve gebelik, doğum ya da emzirme süreçlerinde anneden bebeğe geçiş de söz konusu olabiliyor.

Ancak burada daha temel bir noktayı vurgulamak istiyorum: HIV’in hangi yolla edinildiği, kişinin insan haklarına erişimini veya toplumsal saygınlığını belirleyemez.

Tek eşli ya da çok eşli olmak, heteroseksüel ya da eşcinsel olmak, bir kişinin HIV ile yaşayıp yaşamayacağını belirleyen ahlaki kategoriler değil. HIV’in kendisi de kişinin ahlakına, karakterine ya da cinsel yönelimine ilişkin hiçbir şey söylemez.

Toplumun HIV ile yaşayan bireylere yönelttiği ahlaki sorgulama, aslında cinselliği denetleme ve toplumsal normların dışına çıkan bireyleri cezalandırma mekanizmasının bir parçası. Burada sağlık üzerinden işleyen bir toplumsal kontrol biçiminden söz ediyoruz.

Bence sorulması gereken, bir insanın HIV’i nasıl edindiği değil, o insanın sağlık hizmetine, çalışma yaşamına ve toplumsal hayata neden eşit biçimde erişemediğidir.`
        },
        {
          questionNumber: 3,
          question: "HIV hakkında bilgi sahibi olmak, önyargısız olmak anlamına gelir mi? İnsanlar bulaş yollarını bilmelerine rağmen neden ayrımcı tutumlar sergileyebiliyor?",
          answer: `Kesinlikle gelmez. Çünkü bilgi sahibi olmak ile o bilgiyi toplumsal ilişkilerimizde uygulamak birbirinden farklı şeyler.

İnsanların HIV hakkında bilgi sahibi olması, yalnızca bulaş yollarını ezberlemesi anlamına gelmemeli. Aynı zamanda bilgilerini güncel tutmaları, yerleşik önyargılarını sorgulamaları ve öğrendikleri bilimsel gerçekleri gündelik yaşamlarında uygulayabilmeleri gerekiyor.

Örneğin bir insan HIV’in sarılmakla, aynı bardaktan su içmekle ya da aynı tuvaleti kullanmakla bulaşmadığını biliyor olabilir. Ancak HIV ile yaşayan bir insanla karşılaştığında mesafeli davranabiliyor, aynı ortamda bulunmaktan çekinebiliyor. Burada bilgi ile davranış arasında bir kopukluk ortaya çıkıyor.

Sosyolojik açıdan bunu içselleştirilmiş toplumsal normlarla açıklayabiliriz. İnsanlar bazen bilimsel olarak yanlış olduğunu bildikleri düşünceleri bile toplumsal öğrenme yoluyla sürdürmeye devam ediyorlar. Çünkü önyargılar yalnızca bireysel bilgisizlikten değil, aileden, eğitimden, medyadan ve kültürel çevreden edinilen kabullerden besleniyor.

Bunu toplumsal cinsiyet üzerinden basit bir örnekle de açıklayabiliriz. Kadınların araba kullanma becerilerinin erkeklerden daha düşük olduğunu düşünen bir insan, bunun bilimsel bir karşılığı olmadığını bilse bile bu düşünceyi sürdürebiliyor. Çünkü burada mesele yalnızca bilgi değil, yıllardır tekrar edilerek normalleştirilmiş bir toplumsal kabul.

HIV konusunda da benzer bir durum var. İnsanlar virüsün bulaş yollarını öğrenebilir ancak HIV ile yaşayan bireyleri hâlâ tehlikeli, uzak durulması gereken ya da farklı insanlar olarak görebilirler.

Bu nedenle yalnızca bilgilendirme kampanyalarının yeterli olduğunu düşünmüyorum. Bilginin yanı sıra temasın, temsilin ve karşılıklı deneyimin de önemli olduğunu düşünüyorum. HIV ile yaşayan bireylerin kendi hikâyelerini anlatabildiği, görünür olabildiği ve yalnızca HIV statüleri üzerinden tanımlanmadığı bir toplumsal alan yaratmalıyız.

Çünkü önyargıyı kırmak, yalnızca yanlış bir bilgiyi düzeltmek değil, o bilginin arkasında duran toplumsal kabulleri de sorgulamaktır.`,
          pullQuote: "Çünkü önyargıyı kırmak, yalnızca yanlış bir bilgiyi düzeltmek değil, o bilginin arkasında duran toplumsal kabulleri de sorgulamaktır."
        },
        {
          questionNumber: 4,
          question: "Bir insanın sağlık durumunu gizlemek zorunda hissetmesi, toplum hakkında bize ne anlatıyor? Mahremiyet ile toplumsal baskının dayattığı sessizlik arasındaki fark nedir?",
          answer: `Öncelikle mahremiyet ile gizlenmek zorunda bırakılmak arasında çok önemli bir fark var.

Her birey sağlık durumunu kimlerle, ne zaman ve hangi koşullarda paylaşacağına kendisi karar verebilmelidir. HIV ile yaşayan bir bireyin statüsünü paylaşmak istememesi de en doğal haklarından biridir. Ancak burada asıl sorun, kişinin bu bilgiyi paylaşmama kararını özgürce vermesi değil, sağlık hizmetlerine, çalışma yaşamına veya sosyal ilişkilere erişebilmek için gizlemek zorunda hissetmesidir.

Bu durum bize toplumdaki ayrımcılığın yalnızca bireysel tutumlardan ibaret olmadığını gösteriyor. Ayrımcılık bazen kurumların işleyişinde, sağlık hizmetlerinin sunumunda ve çalışma yaşamındaki uygulamalarda da karşımıza çıkıyor.

Örneğin bir diş hekimi üzerinden düşünelim. Sağlık çalışanlarının standart enfeksiyon kontrol önlemlerini her hastaya aynı şekilde uygulaması gerekir. Eldiven, maske ve koruyucu gözlük gibi önlemler zaten sağlık hizmetinin olağan bir parçasıdır. Ancak kişi HIV ile yaşadığını söylediğinde bazı sağlık çalışanlarının gereksiz ek önlemler alması veya hizmet vermeyi reddetmesi söz konusu olabiliyor.

Burada iki ayrı sorun var: Birincisi, bilimsel bilginin sağlık çalışanları tarafından dahi doğru uygulanmaması. İkincisi ise kişinin sağlık hakkına erişiminin HIV statüsü nedeniyle engellenmesi.

Foucault’nun beden ve iktidar ilişkisine dair düşüncelerinden hareketle, bireyin bedeni ve sağlık durumunun nasıl toplumsal denetimin konusu hâline getirildiğini de görebiliriz. Kişi yalnızca sağlık durumuyla değil, bu durumu kime açıklaması gerektiğine dair toplumsal beklentilerle de karşı karşıya kalıyor.

Bence bir insanın mahremiyetini korumak istemesiyle toplumun ona sessiz kalmayı dayatması aynı şey değil. Mahremiyet bir haktır; ayrımcılık korkusuyla susmak ise eşitsizliğin bir sonucudur.

Bir insanın sağlık durumunu gizlemeden de güvenli, eşit ve onurlu bir yaşam sürdürebilmesi gerekiyor. Asıl hedefimiz de bu olmalı.`,
          pullQuote: "Mahremiyet bir haktır; ayrımcılık korkusuyla susmak ise eşitsizliğin bir sonucudur."
        },
        {
          questionNumber: 5,
          question: "HIV ile yaşayan bir kadın, aynı zamanda bir anne olduğunda toplumun ona yönelik bakış açısı nasıl değişiyor? Toplumsal cinsiyet ve annelik rolleri damgalanmayı nasıl etkiliyor?",
          answer: `Bu soruyu kesişimsellik kavramı üzerinden değerlendirmek gerektiğini düşünüyorum. Çünkü HIV ile yaşayan bir kadın yalnızca HIV statüsü nedeniyle değil, aynı zamanda kadın olması, annelik rolü ve toplumun kadın bedenine yüklediği anlamlar nedeniyle de farklı ayrımcılık biçimleriyle karşılaşabiliyor.

Kadınların cinselliği tarih boyunca toplumsal normlar aracılığıyla denetlenmiş. Kadınlardan belirli bir cinsel davranış biçimine sahip olmaları, bedenlerini belirli kurallar çerçevesinde yaşamaları ve annelik gibi rolleri toplumun beklentilerine uygun şekilde yerine getirmeleri bekleniyor.

HIV söz konusu olduğunda bu beklentiler daha da ağırlaşabiliyor. Çünkü HIV ile yaşayan kadın, yalnızca kendi sağlık durumu üzerinden değil, gelecekteki anneliği ve çocuğunun sağlığı üzerinden de sorgulanabiliyor.

Burada anneliğin kutsallaştırılması ve kadının toplumsal değerinin annelik rolüyle ilişkilendirilmesi önemli bir etken. Kadın, HIV ile yaşadığı için iyi bir anne olup olamayacağı üzerinden yargılanabiliyor. Hatta annelik hakkının kendisi bile sorgulanabiliyor.

Oysa HIV ile yaşayan kadınların anne olma, çocuk sahibi olma ve üreme sağlığı hizmetlerinden eşit biçimde yararlanma hakları vardır. Günümüzde etkili tedavi ve uygun sağlık takibiyle anneden bebeğe HIV geçişi önlenebiliyor.

Burada dikkat etmemiz gereken bir başka mesele de kadınların kendi bedenleri üzerindeki karar verme hakları. Bir kadının HIV statüsü, onun annelik kapasitesini, ebeveynlik becerisini veya toplumsal değerini belirleyemez.

Dolayısıyla HIV ile yaşayan kadınların deneyimini yalnızca sağlık başlığı altında değerlendiremeyiz. Bu deneyim aynı zamanda toplumsal cinsiyet eşitsizliği, beden politikaları, üreme hakları ve kadınların özerkliğiyle doğrudan ilişkili.

Bence asıl sorgulamamız gereken, HIV ile yaşayan kadınların annelik yapıp yapamayacağı değil, toplumun neden onların annelik hakkını diğer kadınlardan farklı değerlendirdiği.`
        },
        {
          questionNumber: 6,
          question: "Toplumun HIV ile yaşayan bireylere yönelik tutumu, onların eğitim, çalışma, sağlık hizmetleri ve sosyal yaşam gibi temel alanlardaki haklarını nasıl etkiliyor?",
          answer: `Toplumun HIV ile yaşayan bireylere yönelik tutumu, bireylerin yalnızca sosyal ilişkilerini değil, temel haklara erişimlerini de doğrudan etkiliyor.

Burada ayrımcılığın iki boyutundan söz edebiliriz: Bireyler arası ayrımcılık ve kurumsal ayrımcılık.

Bireyler arası ayrımcılığa baktığımızda HIV ile yaşayan bir insanın statüsünü paylaştığında arkadaşları tarafından dışlanması, aynı bardaktan su içmekten çekinilmesi, sarılmaktan kaçınılması ya da sosyal çevresinde farklı muamele görmesi gibi örneklerle karşılaşıyoruz. Oysa HIV gündelik sosyal temasla bulaşan bir virüs değil.

Kurumsal ayrımcılık ise çok daha ciddi sonuçlar doğurabiliyor. Kişiler HIV statüleri nedeniyle sağlık hizmetlerinden mahrum bırakılabiliyor, iş yaşamında ayrımcılığa uğrayabiliyor veya sağlık bilgilerinin gizliliğinin korunmaması nedeniyle işlerini kaybetme riskiyle karşı karşıya kalabiliyor.

Burada özellikle sağlık hakkı ve çalışma hakkı üzerinde durmak istiyorum. Bir insanın HIV statüsü, sağlık hizmetine erişiminin önünde engel oluşturamaz. Aynı şekilde kişinin sağlık bilgisi, işverenin veya iş arkadaşlarının merakını giderecek bir bilgi değildir. Sağlık verileri özel nitelikli kişisel verilerdir ve gizlilik ilkesi çerçevesinde korunmalıdır.

Sosyolojik açıdan baktığımızda bu durum bize yapısal ayrımcılığı gösteriyor. Çünkü kurumların, kuralların ve uygulamaların belirli grupları dezavantajlı konuma getirmesi de ayrımcılığın bir biçimi.

Üstelik bu ayrımcılık tek başına HIV statüsü üzerinden de işlemiyor. Kişinin ekonomik durumu, cinsiyet kimliği, cinsel yönelimi, mesleği ve sosyal çevresi de deneyimlediği ayrımcılığın boyutunu değiştirebiliyor.

Bu nedenle HIV ile yaşayan bireylerin haklarını konuşurken yalnızca sağlık hizmetlerine erişimden söz etmemeliyiz. Eğitim, istihdam, barınma, sosyal güvence, mahremiyet ve toplumsal yaşama katılımı da birlikte değerlendirmeliyiz.

Çünkü HIV ile yaşayan bireylerin ihtiyacı ayrıcalık değil, herkesle eşit koşullarda yaşayabilme hakkıdır.`,
          pullQuote: "Çünkü HIV ile yaşayan bireylerin ihtiyacı ayrıcalık değil, herkesle eşit koşullarda yaşayabilme hakkıdır."
        },
        {
          questionNumber: 7,
          question: "Medya, HIV’e yönelik önyargıları yeniden üreten bir araç mı, yoksa toplumsal dönüşümün bir parçası mı? Bu noktada medya ve içerik üreticilerine ne gibi sorumluluklar düşüyor?",
          answer: `Medya her iki işlevi de yerine getirebilir. Bir taraftan toplumsal önyargıları yeniden üretebilirken diğer taraftan bu önyargıların dönüşmesine katkı sağlayabilir.

Özellikle HIV’in ilk yıllarından itibaren medyada nasıl temsil edildiğine baktığımızda korku, ölüm, tehlike ve ahlaki yargılar üzerinden kurulan bir anlatıyla karşılaşıyoruz. HIV ile yaşayan bireyler çoğunlukla yaşamlarına devam eden insanlar olarak değil, hastalıkları üzerinden tanımlanan ve trajik hikâyelerin öznesi hâline getirilen kişiler olarak sunuldu.

Bunun toplumun HIV algısını şekillendirdiğini düşünüyorum. Örneğin İncir Reçeli gibi popüler kültür ürünleri üzerinden de HIV’in ölümle ve kaçınılmaz bir sonla ilişkilendirildiği anlatıların toplumsal hafızadaki etkisini tartışabiliriz. Burada sinema eserlerinin tek başına ayrımcılığın nedeni olduğunu söylemiyorum. Ancak popüler kültürün tekrar ettiği temsillerin toplumsal algıyı güçlendirme potansiyeli olduğunu düşünüyorum.

Medyanın en önemli sorumluluğu, HIV’i sansasyonel bir haber konusu olmaktan çıkarıp bilimsel ve hak temelli bir çerçevede ele almak olmalı.

Örneğin HIV ve AIDS arasındaki farkın doğru anlatılması, tedaviye erişimin ve güncel bilimsel gelişmelerin aktarılması, B=B bilgisinin görünür kılınması ve gündelik temasla bulaş olmadığına ilişkin bilgilendirmelerin yapılması oldukça önemli.

Bunun yanında HIV ile yaşayan bireylerin hikâyeleri anlatılırken kişilerin mahremiyetine ve kendi hikâyeleri üzerindeki söz haklarına saygı gösterilmeli. İnsanlar yalnızca HIV statülerinden ibaretmiş gibi temsil edilmemeli.

İçerik üreticilerine de önemli sorumluluklar düşüyor. Tıklanma almak veya etkileşim yaratmak adına korku ve yanlış bilgi üreten içerikler paylaşmak, var olan damgalanmayı daha da artırabiliyor.

Ben medyayı yalnızca bilgi aktaran bir araç olarak görmüyorum. Medya aynı zamanda neyin konuşulabilir, kimin görünür ve hangi hayatların toplumsal olarak kabul edilebilir olduğuna ilişkin sınırları da etkiliyor.

Bu nedenle HIV konusunda medyanın görevi yalnızca farkındalık yaratmak değil, toplumun HIV ile yaşayan bireylere bakışını dönüştürebilecek bir temsil alanı oluşturmak.`
        },
        {
          questionNumber: 8,
          question: "HIV’i normalleştirmek derken aslında neyi normalleştirmemiz gerekiyor? Bir sağlık durumunu mu, farklılıklarla birlikte yaşamayı mı?",
          answer: `Bence burada normalleştirmemiz gereken şey, HIV’in insanların yaşamlarında karşılaşabilecekleri bir sağlık durumu olduğunu kabul etmek ve bu durum üzerinden insanları birbirinden ayırmaktan vazgeçmek.

HIV’i normalleştirmek, virüsün varlığını önemsizleştirmek veya sağlık takibinin gerekliliğini görmezden gelmek anlamına gelmiyor. Tam tersine, HIV’in bilimsel gerçekler çerçevesinde ele alınmasını ve HIV ile yaşayan bireylerin hayatlarının yalnızca bu statü üzerinden tanımlanmamasını ifade ediyor.

Bugün antiretroviral tedaviler sayesinde HIV ile yaşayan bireyler uzun ve sağlıklı bir yaşam sürdürebiliyor. Düzenli tedaviyle virüs baskılanabiliyor ve belirlenemeyen viral yüke ulaşılabiliyor. Burada B=B, yani Belirlenemeyen = Bulaştırmayan ilkesinden söz ediyoruz. Tedavisini düzenli sürdüren ve viral yükü kalıcı olarak baskılanmış olan bireyler HIV’i cinsel yolla aktarmıyor. Bu, HIV ile yaşayan bireylerin hayatlarını nasıl sürdürebildiklerini anlamamız açısından çok önemli bir bilimsel gelişme. Ancak belirlenemeyen viral yüke ulaşmanın süresi kişiden kişiye değişebilir ve düzenli takip gerektirir.

Bence normalleştirmemiz gereken bir diğer şey de HIV ile yaşayan insanların gündelik hayatlarının sıradanlığını kabul etmek. Onlar da âşık oluyor, çalışıyor, seyahat ediyor, evleniyor, çocuk sahibi oluyor, arkadaşlık kuruyor ve gelecek planları yapıyorlar.

Ancak toplumda HIV ile yaşayan bireylerin hayatlarına ilişkin hâlâ büyük bir bilinmezlik var. Bu bilinmezlik de korkuyu, korku ise ayrımcılığı besliyor.

Burada farklılıklarla birlikte yaşamak kavramı önemli. Toplumsal yaşamın herkesin aynı sağlık durumuna, aynı bedensel özelliklere veya aynı yaşam deneyimlerine sahip olması üzerine kurulamayacağını kabul etmemiz gerekiyor.

Ben HIV’i normalleştirmek derken aslında HIV ile yaşayan insanları normalleştirmemiz gerektiğini değil, onları hiçbir zaman anormal olarak görmememiz gerektiğini söylüyorum.

Çünkü bir insanın sağlık durumu onun toplumsal yaşamdaki yerini, değerini ve haklarını belirlememeli.`,
          pullQuote: "Bir insanın sağlık durumu onun toplumsal yaşamdaki yerini, değerini ve haklarını belirlememeli."
        },
        {
          questionNumber: 9,
          question: "Biz ARAMIZDA olarak “Bazı şeyler aramızda kalmamalı.” diyoruz. Sizce HIV konusunda artık hangi sessizliği bozmamız gerekiyor?",
          answer: `Bence HIV konusunda bozmamız gereken ilk sessizlik, insanların HIV ile yaşadıklarını söylemekten korkmalarına neden olan toplumsal sessizlik.

Geçmişten bugüne HIV’in en büyük sorunlarından biri yalnızca virüsün kendisi değil, onun etrafında oluşturulan korku ve sessizlik kültürü oldu. İnsanlar HIV testi yaptırmaktan çekinebiliyor, sağlık durumlarını paylaşmak istemeyebiliyor veya ayrımcılığa uğrama endişesiyle tedavi süreçlerini çevrelerinden gizlemek zorunda hissedebiliyor.

Burada önemli bir çelişki var: Toplum HIV hakkında konuşmadıkça HIV’in görünmez olduğunu düşünüyor. Oysa HIV var, HIV ile yaşayan insanlar var ve bu insanların hayatları toplumun sessizliği nedeniyle daha da zorlaşabiliyor.

Bir diğer önemli mesele, cinsel sağlık hizmetlerine erişim. Kondom kullanımı hâlâ ahlaki tabularla karşılanabiliyor. Kondomun ekonomik olarak erişilebilir olmaması da önemli bir sorun. Cinsel sağlık eğitiminin yetersizliği, anonim ve ücretsiz test hizmetlerinin sınırlılığı ve koruyucu sağlık hizmetlerine erişimdeki eşitsizlikler de bu tabloyu ağırlaştırıyor.

Burada PrEP ve PEP gibi korunma yöntemlerinin de konuşulması gerekiyor. PrEP, HIV edinme olasılığını azaltmak amacıyla kullanılan temas öncesi korunma yöntemi; PEP ise olası bir HIV temasından sonra, zamanında başlandığında HIV edinilmesini önlemeye yardımcı olan temas sonrası korunma yöntemidir. Türkiye’de PrEP’e erişim ve geri ödeme konusunda önemli eksiklikler bulunuyor. PEP’in de toplum tarafından yeterince bilinmediğini düşünüyorum.

Bu noktada sorumluluğu yalnızca bireylere yükleyemeyiz. Devletin ve kamu kurumlarının da sorumlulukları var. Ücretsiz ve erişilebilir kondom desteği, kapsamlı cinsel sağlık eğitimi, anonim test merkezleri, PrEP ve PEP’e erişimin kolaylaştırılması ve ayrımcılığa karşı etkili mekanizmalar oluşturulması gerekiyor.

Ancak benim bozmak istediğim sessizlik bunların ötesinde. HIV ile yaşayan insanların sürekli kendilerini açıklamak, savunmak veya toplumun kabulünü kazanmak zorunda bırakılmasını normal karşılamamalıyız. Bir insanın HIV statüsünü açıklamadan da sağlık hizmetine erişebildiği, çalışabildiği, ilişki kurabildiği ve toplumsal yaşamın bir parçası olabildiği bir düzen kurmalıyız.

Çünkü HIV ile yaşayan bireylerin görünür olabilmesi için önce toplumun onları görmeye hazır olması gerekiyor.

Son olarak şunu söylemek istiyorum: HIV hakkında konuşmak, yalnızca HIV ile yaşayan bireylerin sorumluluğu değil. Bu hepimizin meselesi. Çünkü ayrımcılık yalnızca ayrımcılığa uğrayan insanları değil, birlikte yaşadığımız toplumsal düzeni de ilgilendiriyor.`,
          pullQuote: "Çünkü HIV ile yaşayan bireylerin görünür olabilmesi için önce toplumun onları görmeye hazır olması gerekiyor."
        }
      ],
      closingQuote: "Bazı şeyler gerçekten aramızda kalmamalı. Yanlış bilgiler, önyargılar, ayrımcılık ve sessizlik aramızda kalmamalı. Ama insanların sağlık bilgileri, mahremiyetleri ve kişisel hikâyeleri elbette kendi rızaları dışında açığa çıkarılmamalı."
    },
    seo: {
      title: "Celal Gündoğdu: HIV'in Ötesinde: Toplum, Önyargılar ve Sessizlik | ARAMIZDA",
      description: "HIV ile yaşamak yalnızca tıbbi bir süreçten ibaret değil. Sosyolog Celal Gündoğdu ile HIV'in toplumsal boyutunu, medyanın rolünü ve artık hangi sessizlikleri bozmamız gerektiğini konuştuk.",
      ogTitle: "HIV'in Ötesinde: Toplum, Önyargılar ve Sessizlik | Celal Gündoğdu",
      ogDescription: "Sosyolog Celal Gündoğdu ile HIV'in toplumsal boyutunu, önyargıları, mahremiyeti, ayrımcılığı ve medyanın rolünü konuştuk.",
      ogImage: "/assets/aistudio/celal-gundogdu_af768da8.png"
    }
  },
  {
    id: "guide-bb",
    slug: "bb-bilgilendirme-rehberi",
    name: "ARAMIZDA Editoryal Ekip",
    title: "Bilimsel Kaynak Derlemesi",
    category: "enfeksiyon",
    categoryLabel: "B=B ve Bilimsel Bilgi",
    contentType: "Editoryal Bilgilendirme",
    interviewTitle: "B=B İlkesi: Belirlenemeyen = Bulaştırmayan Neden Önemli?",
    coverImage: "/assets/illustrations/aramizda-bb.png",
    summary: "Düzenli antiretroviral tedavi ile viral yükün baskılanmasının cinsel yolla bulaşmayı nasıl önlediğini ve toplumsal önyargıların neden bilgiyle dönüşmesi gerektiğini özetleyen bilgilendirme rehberi.",
    keyPoints: [
      "Düzenli tedavi altında viral yükün kalıcı olarak belirlenemeyen düzeye inmesi cinsel yolla bulaşmayı önler.",
      "B=B (Belirlenemeyen = Bulaştırmayan) ilkesi uluslararası sağlık kuruluşları ve geniş ölçekli klinik araştırmalarla doğrulanmıştır.",
      "Damgalama (stigma), bireylerin test yaptırmasını ve erken tedaviye erişimini geciktiren en önemli engellerdendir."
    ],
    articles: [
      {
        id: "art-guide-bb",
        title: "B=B İlkesi: Belirlenemeyen = Bulaştırmayan",
        categoryLabel: "B=B ve Bilimsel Bilgi",
        contentType: "Editoryal Bilgilendirme",
        spotText: "Uluslararası bilimsel araştırmaların ortaya koyduğu B=B gerçeği, HIV ile yaşayan bireylerin yaşam kalitesi ve toplumsal algının dönüşümü açısından kritik bir dönüm noktasıdır.",
        author: "ARAMIZDA Editoryal Ekip",
        readTime: "3 dk",
        sections: [
          {
            paragraphs: [
              "Antiretroviral tedaviler (ART) sayesinde HIV günümüzde düzenli takip altında yönetilebilen kronik bir sağlık durumudur. Tedavisini düzenli sürdüren ve kanındaki viral yükü belirlenemeyen düzeyde tutan bireyler HIV'i cinsel yolla partnerlerine bulaştırmaz.",
              "Dünya Sağlık Örgütü (DSÖ), UNAIDS ve The Lancet'te yayımlanan PARTNER çalışmaları bu bilimsel gerçeği açık biçimde ortaya koymuştur. B=B bilgisinin toplumda doğru anlaşılması, hem korku ve yanlış bilgileri azaltır hem de test yaptırmaya yönelik çekincelerin kırılmasına katkı sağlar."
            ]
          },
          {
            heading: "Neleri Aklımızda Tutmalıyız?",
            paragraphs: [
              "Belirlenemeyen viral yüke ulaşma süresi kişiden kişiye değişiklik gösterebilir ve düzenli hekim takibi gerektirir. B=B ilkesi HIV'in cinsel yolla aktarımını kapsar; diğer cinsel yolla bulaşan enfeksiyonlara karşı kondom kullanımı koruyucu olmaya devam eder."
            ]
          }
        ],
        disclaimer: "Bu sayfa, doğrulanmamış bir uzman röportajı değil; uluslararası bilimsel kaynaklar temel alınarak hazırlanmış ARAMIZDA editoryal bilgilendirme içeriğidir. Bireysel tıbbi değerlendirme için bir Enfeksiyon Hastalıkları uzmanına başvurunuz."
      }
    ],
    isExample: false,
    isEditorialGuide: true
  },
  {
    id: "guide-psikoloji",
    slug: "psikoloji-ve-dayanisma-rehberi",
    name: "ARAMIZDA Editoryal Ekip",
    title: "Bilimsel Kaynak Derlemesi",
    category: "psikoloji",
    categoryLabel: "Psikoloji & Dayanışma",
    contentType: "Editoryal Bilgilendirme",
    interviewTitle: "Psikoloji ve Dayanışma: Tanı Sürecinde Duygusal Destek",
    coverImage: "/assets/illustrations/aramizda-psikoloji.png",
    summary: "Tanı sonrasında ortaya çıkabilen kaygı, yalnızlık ve damgalanma korkusuyla baş etmede doğru bilginin, psikolojik desteğin ve akran dayanışmasının rolü üzerine bilgilendirme içeriği.",
    keyPoints: [
      "Tanı anındaki kaygı çoğu zaman geçmişten gelen yanlış bilgiler ve toplumsal önyargılarla ilişkilidir.",
      "Güvenilir psikolojik destek ve akran dayanışması, uyum ve iyilik hâlini güçlendirmede önemli bir yere sahiptir.",
      "HIV statüsü bireyin kimliğini, ilişkilerini veya gelecek planlarını tek başına belirlemez."
    ],
    articles: [
      {
        id: "art-guide-psikoloji",
        title: "Psikoloji ve Dayanışma: Yalnız Hissetmemek",
        categoryLabel: "Psikoloji & Dayanışma",
        contentType: "Editoryal Bilgilendirme",
        spotText: "HIV ile ilgili zorlukların önemli bir bölümü tıbbi süreçten değil, toplumsal sessizlik ve önyargıların yarattığı duygusal yükten kaynaklanır.",
        author: "ARAMIZDA Editoryal Ekip",
        readTime: "3 dk",
        sections: [
          {
            paragraphs: [
              "HIV tanısı alan bireyler ilk dönemde şok, belirsizlik, kaygı veya paylaşma korkusu yaşayabilir. Bu duyguların temelinde çoğunlukla güncel tıbbi gerçeklerin yeterince bilinmemesi ve toplumda süregelen damgalayıcı ifadeler yer alır.",
              "Yargısız ve güvenli bir iletişim alanı, kişinin sağlık durumunu kime, ne zaman ve nasıl paylaşacağına kendi rızasıyla karar vermesini destekler. Ruh sağlığı uzmanlarıyla görüşmek ve hak temelli sivil toplum kuruluşlarının akran destek ağlarından yararlanmak süreci daha yönetilebilir kılar."
            ]
          },
          {
            heading: "Destekleyici Bir Dil Neden Önemlidir?",
            paragraphs: [
              "Çevredeki kişilerin empatik, sakin ve etiketleyici olmayan bir dil kullanması hem psikolojik iyilik hâlini korur hem de tedaviye uyumu ve sağlık hizmetlerine düzenli katılımı güçlendirir."
            ]
          }
        ],
        disclaimer: "Bu içerik herhangi bir kişiye atfedilmemiş bir ARAMIZDA editoryal bilgilendirme metnidir. Duygusal destek veya psikolojik danışmanlık ihtiyacı için ruh sağlığı uzmanlarına ve ilgili destek ağlarına başvurabilirsiniz."
      }
    ],
    isExample: false,
    isEditorialGuide: true
  },
  {
    id: "guide-haklar",
    slug: "insan-haklari-ve-saglik-hukuku-rehberi",
    name: "ARAMIZDA Editoryal Ekip",
    title: "Haklar ve Mevzuat Derlemesi",
    category: "hukuk",
    categoryLabel: "İnsan Hakları & Sağlık Hukuku",
    contentType: "Editoryal Bilgilendirme",
    interviewTitle: "İnsan Hakları ve Sağlık Hukuku: Mahremiyet ve Eşitlik",
    coverImage: "/assets/illustrations/aramizda-haklar.png",
    summary: "HIV ile yaşayan bireylerin sağlık hizmetlerine erişimi, kişisel sağlık verilerinin gizliliği ve çalışma yaşamında ayrımcılık yasağına ilişkin temel hak çerçevesi.",
    keyPoints: [
      "Sağlık verileri özel nitelikli kişisel verilerdir ve gizlilik ilkesi kapsamında korunur.",
      "İşe alım ve çalışma yaşamında kişinin rızası ve hukuki gereklilik olmadan HIV testi dayatılamaz.",
      "HIV statüsü sağlık hizmetine, eğitime veya toplumsal yaşama eşit erişimin önünde engel oluşturamaz."
    ],
    articles: [
      {
        id: "art-guide-haklar",
        title: "İnsan Hakları ve Sağlık Hukuku Çerçevesinde HIV",
        categoryLabel: "İnsan Hakları & Sağlık Hukuku",
        contentType: "Editoryal Bilgilendirme",
        spotText: "Sağlık durumuna ilişkin gizlilik ve ayrımcılıktan korunma hakkı, herkes için geçerli temel insan hakları arasındadır.",
        author: "ARAMIZDA Editoryal Ekip",
        readTime: "3 dk",
        sections: [
          {
            paragraphs: [
              "Türkiye Cumhuriyeti Anayasası özel hayatın gizliliğini ve kişisel dokunulmazlığı güvence altına alır. Sağlık durumu bilgisi özel nitelikli kişisel veri niteliğindedir ve hukuki istisnalar dışında üçüncü kişilerle veya işverenlerle paylaşılamaz.",
              "Genel mesleklerde HIV statüsünün işe engel oluşturduğuna dair bilimsel bir dayanak yoktur. Sağlık kuruluşlarında ise standart enfeksiyon kontrol önlemleri tüm hastalara eşit şekilde uygulanmalıdır; HIV statüsü gerekçesiyle hizmet reddi kabul edilemez."
            ]
          },
          {
            heading: "Hak İhlali Durumunda Başvuru Kanalları",
            paragraphs: [
              "Ayrımcılık veya gizlilik ihlali şüphesinde bireyler Türkiye İnsan Hakları ve Eşitlik Kurumu (TİHEK), hasta hakları birimleri, baroların ilgili komisyonları veya hak temelli sivil toplum kuruluşlarından hukuki bilgilendirme talep edebilir."
            ]
          }
        ],
        disclaimer: "Bu sayfa genel bilgilendirme amaçlı bir ARAMIZDA editoryal rehberidir; somut hukuki danışmanlık yerine geçmez. Özel durumunuz için bir avukata veya yetkili kurumlara başvurunuz."
      }
    ],
    isExample: false,
    isEditorialGuide: true
  },
  {
    id: "guide-halk-sagligi",
    slug: "halk-sagligi-ve-korunma-rehberi",
    name: "ARAMIZDA Editoryal Ekip",
    title: "Bilimsel Kaynak Derlemesi",
    category: "danismanlik",
    categoryLabel: "Halk Sağlığı & Korunma",
    contentType: "Editoryal Bilgilendirme",
    interviewTitle: "Halk Sağlığı ve Gençlik: Korunma Yöntemleri ve Test Erişimi",
    coverImage: "/assets/illustrations/aramizda-genclik.png",
    summary: "Kondom kullanımı, temas öncesi (PrEP) ve temas sonrası (PEP) korunma yaklaşımları ile genç dostu anonim test hizmetlerine dair genel halk sağlığı özeti.",
    keyPoints: [
      "Düzenli kondom kullanımı HIV'in yanı sıra pek çok cinsel yolla bulaşan enfeksiyona karşı koruma sağlar.",
      "PEP, olası riskli temasın ardından ilk 72 saat içinde hekim değerlendirmesiyle başlanan acil korunma yöntemidir.",
      "PrEP, HIV edinme olasılığını azaltmaya yönelik temas öncesi korunma yaklaşımıdır."
    ],
    articles: [
      {
        id: "art-guide-halk-sagligi",
        title: "Halk Sağlığı Perspektifinden Korunma ve Test",
        categoryLabel: "Halk Sağlığı & Korunma",
        contentType: "Editoryal Bilgilendirme",
        spotText: "Kapsamlı cinsel sağlık bilgisi, erişilebilir korunma araçları ve yargısız test ortamları gençlerin ve toplumun genel sağlığını güçlendirir.",
        author: "ARAMIZDA Editoryal Ekip",
        readTime: "3 dk",
        sections: [
          {
            paragraphs: [
              "Korunma yöntemleri tek bir araçla sınırlı değildir. Kondom, doğru ve düzenli kullanıldığında hem HIV hem de diğer cinsel yolla bulaşan enfeksiyonlara karşı etkili bir bariyer sunar.",
              "Tıbbi korunma seçenekleri arasında yer alan PrEP (temas öncesi profilaksi) ve PEP (temas sonrası profilaksi) ise risk değerlendirmesi çerçevesinde hekim takibiyle kullanılan bilimsel yöntemlerdir. Olası bir temas durumunda vakit kaybetmeden sağlık kuruluşuna başvurmak önemlidir."
            ]
          },
          {
            heading: "Anonim ve Ücretsiz Test",
            paragraphs: [
              "Düzenli test yaptırmak bireysel sağlığın olağan bir parçasıdır. Türkiye'de belirli belediyelerin Gönüllü Danışmanlık ve Test Merkezleri (GDTM) anonim ve ücretsiz hizmet sunarken, devlet hastanelerinin enfeksiyon hastalıkları polikliniklerinde de test yaptırılabilir."
            ]
          }
        ],
        disclaimer: "Bu içerik doğrulanmamış bir uzman röportajı değil, ARAMIZDA editoryal ekibinin kamuya açık halk sağlığı kaynaklarından derlediği bilgilendirme rehberidir. Tıbbi öneri ve reçete için hekiminize danışınız."
      }
    ],
    isExample: false,
    isEditorialGuide: true
  }
];

// 3. HİKÂYELER (Temsili editoryal anlatılar — onaylanmış gerçek tanıklıklar eklendiğinde güncellenir)
export const LIVING_STORIES: LivingStory[] = [
  {
    id: "story-1",
    pseudonym: "Temsili Anlatı 01",
    age: 26,
    diagnosisYears: 4,
    location: "İstanbul",
    title: "Teşhis Sonrası Bilgiyle Güçlenmek",
    excerpt: "Tanı anındaki belirsizliği doğru bilgiyle aşan ve düzenli tedaviyle gündelik yaşamını, işini ve ilişkilerini sürdüren genç bir yetişkinin temsili deneyimi.",
    fullStory: "Bu metin, HIV tanısı sonrasında yaşanan yaygın duygusal ve toplumsal süreçleri aktarmak üzere hazırlanmış temsili bir editoryal anlatıdır.\n\nİlk test sonucu pozitif geldiğinde birçok kişi geçmişten gelen korkular ve yanlış bilgiler nedeniyle hayatının tamamen değişeceği kaygısına kapılabilir. Oysa hekimle kurulan açık iletişim ve B=B (Belirlenemeyen = Bulaştırmayan) gibi güncel bilimsel gerçekler bu kaygıyı hafifletebilir.\n\nDüzenli tedavi ve takip altında yaşam beklentisi genel nüfusla benzerlik gösterir; kişi eğitimine, iş yaşamına, arkadaşlıklarına ve ilişkilerine devam edebilir.",
    keyMessage: "Bilgi, belirsizliğin ve toplumsal önyargıların yarattığı korkuyu azaltır.",
    readTime: "3 dk okuma",
    tag: "Temsili Senaryo · B=B ve İlişkiler",
    isIllustrative: true
  },
  {
    id: "story-2",
    pseudonym: "Temsili Anlatı 02",
    age: 29,
    diagnosisYears: 2,
    location: "Ankara",
    title: "Ebeveynlik Hakkı ve Sağlıklı Gebelik Süreci",
    excerpt: "HIV ile yaşayan kadınların gebelik, doğum ve üreme sağlığı hizmetlerinden eşit biçimde yararlanma haklarını ele alan temsili bir senaryo.",
    fullStory: "Bu metin, HIV ile yaşayan bireylerin aile kurma ve üreme haklarına dair doğru bilgiyi görünür kılmak amacıyla hazırlanmış temsili bir editoryal anlatıdır.\n\nToplumda HIV ile yaşayan kadınların anne olma hakkı sıklıkla önyargılarla sorgulanır. Ancak günümüzde düzenli antiretroviral tedavi ve uygun hekim takibiyle gebelik ve doğum süreçlerinde anneden bebeğe geçiş önlenebilmektedir.\n\nÖnemli olan, bireylerin yargılanmadan sağlık hizmetine erişebilmesi ve kendi bedenleri hakkında bilimsel bilgiye dayalı karar alabilmesidir.",
    keyMessage: "Uygun tedavi ve düzenli takip altında HIV, aile kurmanın önünde bir engel değildir.",
    readTime: "3 dk okuma",
    tag: "Temsili Senaryo · Aile ve Ebeveynlik",
    isIllustrative: true
  },
  {
    id: "story-3",
    pseudonym: "Temsili Anlatı 03",
    age: 24,
    diagnosisYears: 1,
    location: "İzmir",
    title: "Akran Dayanışması ve Güvenli Alanın Gücü",
    excerpt: "Anonim test süreci ve yargısız danışmanlık ortamlarının yalnızlık hissini nasıl azalttığını anlatan temsili bir editoryal anlatı.",
    fullStory: "Bu metin, akran desteğinin ve güvenli alanların önemini vurgulamak amacıyla oluşturulmuş temsili bir editoryal anlatıdır.\n\nTest yaptırma kararını çoğu zaman hastalık korkusundan çok çevresel yargılanma endişesi geciktirir. Kimlik bilgisi paylaşmadan başvurulabilen anonim test merkezleri ve empatik danışmanlık süreçleri bu engelin aşılmasına yardımcı olur.\n\nBenzer deneyimlerden geçmiş bireylerin oluşturduğu dayanışma ağları, kişinin kendini yalnız hissetmemesini ve doğru bilgiye güvenle ulaşmasını sağlar.",
    keyMessage: "Dayanışma ve yargısız dinleme, yalnızlık hissini dönüştürür.",
    readTime: "3 dk okuma",
    tag: "Temsili Senaryo · Gençlik & Dayanışma",
    isIllustrative: true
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
    author: "ARAMIZDA Editoryal Ekip",
    authorRole: "Bilimsel Kaynak Derlemesi",
    coverImage: "/assets/illustrations/aramizda-bb.png",
    coverAlt: "B=B (Belirlenemeyen = Bulaştırmayan) kavramını anlatan ARAMIZDA illüstrasyonu",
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
    author: "ARAMIZDA Editoryal Ekip",
    authorRole: "Bilimsel Kaynak Derlemesi",
    coverImage: "/assets/illustrations/aramizda-pep-korunma.png",
    coverAlt: "Korunma yöntemleri, kondom, PrEP ve 72 saatlik PEP sürecini temsil eden illüstrasyon",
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
    coverImage: "/assets/illustrations/aramizda-mit-gercek.png",
    coverAlt: "HIV hakkında yaygın yanlışları ve bilimsel doğruları anlatan illüstrasyon",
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
    author: "ARAMIZDA Editoryal Ekip",
    authorRole: "Dil ve Farkındalık Kurulu",
    coverImage: "/assets/illustrations/aramizda-damgalama.png",
    coverAlt: "Damgalamanın dilini ve önyargıların dönüşümünü simgeleyen illüstrasyon",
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
    author: "ARAMIZDA Editoryal Ekip",
    authorRole: "Haklar ve Farkındalık Derlemesi",
    coverImage: "/assets/illustrations/aramizda-haklar.png",
    coverAlt: "Çalışma yaşamında eşitlik, gizlilik ve sağlık haklarını anlatan illüstrasyon",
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

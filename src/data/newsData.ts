export type NewsCategory =
  | 'Sempozyum'
  | 'Etkinlik'
  | 'Atölye'
  | 'Proje Gelişmesi';

export interface NewsImage {
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: string;
}

export type NewsBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'image'; image: NewsImage }
  | { type: 'quote'; text: string; attribution?: string }
  | { type: 'highlight'; title?: string; text: string };

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  spot: string;
  category: NewsCategory;
  dateLabel: string;
  isoDate: string;
  location?: string;
  author: string;
  coverImage: NewsImage;
  blocks: NewsBlock[];
  closingImage?: NewsImage;
  seo?: {
    title: string;
    description: string;
    ogImage?: string;
  };
}

export const NEWS_CATEGORIES: Array<'Tümü' | NewsCategory> = [
  'Tümü',
  'Sempozyum',
  'Etkinlik',
  'Atölye',
  'Proje Gelişmesi',
];

/**
 * ARAMIZDA Haberler arşivi.
 * Yeni etkinlik, sempozyum, atölye veya proje gelişmesi eklemek için
 * bu diziye aynı şemaya uygun yeni bir NewsItem nesnesi ekleyebilirsiniz.
 */
export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-uskudar-hiv-sempozyumu-2026',
    slug: 'aramizda-hiv-aids-farkindaligi-sempozyumunda-ogrencilerle-bulustu',
    title: "ARAMIZDA, HIV/AIDS Farkındalığı Sempozyumu'nda öğrencilerle buluştu",
    spot: "Üsküdar Üniversitesi Görsel İletişim Tasarımı Bölümü son sınıf öğrencileri Ayşenur Özdemir ve Sıla Nur Aydoğan, HIV hakkında doğru bilgiyi yaygınlaştırmayı ve toplumsal önyargıları azaltmayı amaçlayan mezuniyet projeleri ARAMIZDA'yı, VI. Üreme Sağlığı Sergisi ve HIV/AIDS Farkındalığı Sempozyumu'nda katılımcılara tanıttı.",
    category: 'Sempozyum',
    dateLabel: '11–12 Aralık 2026',
    isoDate: '2026-12-11',
    location: 'Üsküdar Üniversitesi',
    author: 'ARAMIZDA Haber Ekibi',
    coverImage: {
      src: '/assets/aistudio/aram_zda_genel__6ed3fee9.JPG',
      alt: "Üsküdar Üniversitesi VI. Üreme Sağlığı Sergisi ve HIV/AIDS Farkındalığı Sempozyumu'nda ARAMIZDA sunumu",
      objectPosition: '50% 50%',
    },
    blocks: [
      {
        type: 'paragraph',
        text: 'Üsküdar Üniversitesi Mucizeye İlk Dokunuş Kulübü tarafından 11–12 Aralık 2026 tarihlerinde düzenlenen VI. Üreme Sağlığı Sergisi ve HIV/AIDS Farkındalığı Sempozyumu, HIV ve üreme sağlığı konusunda farkındalık oluşturmak amacıyla farklı disiplinlerden katılımcıları bir araya getirdi.',
      },
      {
        type: 'paragraph',
        text: "Üsküdar Üniversitesi Görsel İletişim Tasarımı Bölümü son sınıf öğrencileri Ayşenur Özdemir ve Sıla Nur Aydoğan, etkinlik kapsamında mezuniyet projeleri olan ARAMIZDA'yı tanıtarak HIV konusunda doğru bilginin yaygınlaştırılması ve toplumsal önyargıların azaltılması üzerine yürüttükleri çalışmaları anlattı.",
      },
      {
        type: 'heading',
        text: "Ayşenur Özdemir: HIV'e yönelik toplumsal bakış açısını değiştirmek",
      },
      {
        type: 'image',
        image: {
          src: '/assets/aistudio/ayse_1e2ee392.JPG',
          alt: "Ayşenur Özdemir, HIV/AIDS Farkındalığı Sempozyumu'nda ARAMIZDA projesini sunarken",
          objectPosition: '50% 18%',
        },
      },
      {
        type: 'paragraph',
        text: 'Sunumun açılış konuşmasını gerçekleştiren Ayşenur Özdemir, ARAMIZDA projesinin ortaya çıkışına ve vizyonuna değindi.',
      },
      {
        type: 'paragraph',
        text: 'HIV hakkında toplumda ve medyada doğru bilgilerin yanı sıra pek çok yanlış inanışın dolaştığına dikkat çeken Ayşenur Özdemir, HIV ile yaşayan bireylere yönelik önyargıların ve damgalanmanın önemli bir toplumsal sorun olduğunu vurguladı.',
      },
      {
        type: 'paragraph',
        text: "ARAMIZDA'nın yalnızca HIV hakkında bilgi veren bir proje olarak değil, insanların HIV'e yönelik bakış açılarını sorgulamalarına katkı sağlayan bir farkındalık çalışması olarak geliştirildiğini aktardı.",
      },
      {
        type: 'paragraph',
        text: 'Projenin vizyonunun, bilimsel bilgiyi gençlere anlaşılır bir iletişim diliyle ulaştırmak ve HIV ile yaşayan bireylerin önyargılardan uzak, daha kapsayıcı bir toplumsal ortamda yaşamalarına katkı sağlamak olduğu ifade edildi.',
      },
      {
        type: 'heading',
        text: 'Sıla Nur Aydoğan: Görsel iletişim ve medya aracılığıyla farkındalık oluşturmak',
      },
      {
        type: 'image',
        image: {
          src: '/assets/aistudio/s_la_ae459933.JPG',
          alt: "Sıla Nur Aydoğan, HIV/AIDS Farkındalığı Sempozyumu'nda ARAMIZDA projesini sunarken",
          objectPosition: '50% 18%',
        },
      },
      {
        type: 'paragraph',
        text: "Sunumun devamında söz alan Sıla Nur Aydoğan, ARAMIZDA'nın misyonunu ve proje kapsamında geliştirilen iletişim çalışmalarını katılımcılarla paylaştı.",
      },
      {
        type: 'paragraph',
        text: 'HIV hakkında doğru ve güvenilir bilgilerin farklı iletişim kanalları aracılığıyla erişilebilir hâle getirilmesini amaçladıklarını belirten Sıla Nur Aydoğan, proje kapsamında yürütülen sosyal medya içerikleri, uzman röportajları, web sitesi, dergi ve bilgilendirme broşürü çalışmalarından bahsetti.',
      },
      {
        type: 'paragraph',
        text: 'Görsel iletişim tasarımının yalnızca estetik bir üretim alanı olmadığını, toplumsal konularda farkındalık oluşturmak ve bilginin daha geniş kitlelere ulaşmasını sağlamak için de kullanılabileceğini aktardı.',
      },
      {
        type: 'paragraph',
        text: "ARAMIZDA kapsamında geliştirilen dijital ve basılı yayınlarla HIV'in hem tıbbi hem de toplumsal boyutunun ele alınması hedefleniyor.",
      },
      {
        type: 'heading',
        text: 'Bazı şeyler aramızda kalmamalı',
      },
      {
        type: 'paragraph',
        text: 'ARAMIZDA ekibi, proje sloganıyla HIV hakkında doğru bilgilerin paylaşılmasının, yanlış inanışların sorgulanmasının ve toplumsal önyargılarla mücadele edilmesinin önemine dikkat çekti.',
      },
      {
        type: 'paragraph',
        text: "Proje ekibi, kendilerine bu etkinlikte çalışmalarını paylaşma fırsatı sunan Doç. Dr. Ayça Demir Yıldırım'a, Mucizeye İlk Dokunuş Kulübü'ne ve etkinliğin gerçekleşmesinde emeği geçen herkese teşekkür etti.",
      },
    ],
    closingImage: {
      src: '/assets/aistudio/son_foto_ea030844.JPG',
      alt: "ARAMIZDA proje ekibi Ayşenur Özdemir ve Sıla Nur Aydoğan, HIV/AIDS Farkındalığı Sempozyumu'nda.",
      caption:
        "ARAMIZDA proje ekibi Ayşenur Özdemir ve Sıla Nur Aydoğan, HIV/AIDS Farkındalığı Sempozyumu'nda.",
      objectPosition: '50% 20%',
    },
    seo: {
      title: "ARAMIZDA, HIV/AIDS Farkındalığı Sempozyumu'nda öğrencilerle buluştu | ARAMIZDA",
      description:
        "Üsküdar Üniversitesi Görsel İletişim Tasarımı Bölümü son sınıf öğrencileri Ayşenur Özdemir ve Sıla Nur Aydoğan, HIV hakkında doğru bilgiyi yaygınlaştırmayı ve toplumsal önyargıları azaltmayı amaçlayan mezuniyet projeleri ARAMIZDA'yı, VI. Üreme Sağlığı Sergisi ve HIV/AIDS Farkındalığı Sempozyumu'nda katılımcılara tanıttı.",
      ogImage: '/assets/aistudio/aram_zda_genel__6ed3fee9.JPG',
    },
  },
];

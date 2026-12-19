import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  XCircle, 
  Heart, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Activity, 
  Pill, 
  Users 
} from 'lucide-react';

export const HivHealthPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState<'kavramlar' | 'bulasma' | 'bbb' | 'tedavi'>('kavramlar');

  const faqs = [
    {
      q: "HIV testi yaptırmak için ne kadar süre beklemeliyim (Pencereli Dönem)?",
      a: "Günümüzde Türkiye'deki devlet hastanelerinde ve laboratuvarlarda yaygın kullanılan 4. Kuşak Ag/Ab (p24 antijeni ve antikor) testleri, temastan sonraki 14. günden itibaren sinyal vermeye başlar. 28. günde güvenilirlik %95'in üzerindedir; 45. günde ise kesin sonuç kabul edilir. 90. gün testi ise klasik antikor testleri için uluslararası altın standart teyit süresidir."
    },
    {
      q: "HIV pozitif olduğumu öğrenirsem hayatım nasıl değişir?",
      a: "Tıbbi olarak günümüzün modern ART (Antiretroviral Tedavi) ilaçları sayesinde günde yalnızca bir tablet alarak kanda virüsü baskılayabilirsiniz. Virüs saptanamaz düzeye indiğinde (B=B) bağışıklık sisteminiz hasar görmez, ömrünüz genel popülasyonla aynı uzunlukta olur ve cinsel yolla partnerlerinize virüsü bulaştırmazsınız."
    },
    {
      q: "Partnerime HIV durumumu söylemek zorunda mıyım?",
      a: "B=B seviyesinde olan (viral yükü en az 6 aydır kanda saptanamayan) kişilerin cinsel yolla virüs bulaştırma riski bilimsel olarak sıfırdır. Ancak duygusal dürüstlük, karşılıklı güven ve tabuları birlikte aşmak adına açık iletişim her zaman önerilir. Açılma sürecinde psikolojik akran desteği almak süreci kolaylaştırır."
    },
    {
      q: "HIV pozitif bireyler çocuk sahibi olabilir mi?",
      a: "Kesinlikle evet. Viral yükü baskılanmış bir anne adayı gebeliği boyunca hekim takibinde kaldığında ve doğumda uygun protokoller uygulandığında bebeğe virüs geçiş riski %0.5'in altına iner. Baba adayının pozitif, annenin negatif olduğu durumlarda ise B=B sayesinde doğal yolla çocuk sahibi olunabilir."
    },
    {
      q: "Cinsel yolla bulaşan diğer enfeksiyonlar (CYBE) nelerdir?",
      a: "Klamidya, Gonore (Bel soğukluğu), Sifiliz (Frengi), HPV (Siğiller) ve HSV (Uçuk) gibi yaygın enfeksiyonlardır. Düzenli kondom kullanımı bunların birçoğuna karşı bariyer sağlar. Rutin yıllık cinsel sağlık taramaları erken teşhis ve kolay tedavi için şarttır."
    }
  ];

  return (
    <div className="py-10 lg:py-16 bg-[#F2F0EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7B0B3]/40 text-[#7A1E2B] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C04A4A]" />
            <span>Kapsamlı Bilgi Merkezi</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl text-[#7A1E2B] leading-tight">
            HIV ve Cinsel Sağlık Rehberi
          </h1>
          <p className="text-base sm:text-lg text-[#241418]/80 mt-3 leading-relaxed">
            Korku ve cehaletin yarattığı sis perdesini bilimsel gerçeklerle aralıyoruz. HIV nedir, nasıl bulaşmaz, B=B ne anlama gelir ve güncel tedavi olanakları nelerdir?
          </p>
        </div>

        {/* Navigation Sub-Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#E7B0B3]/25 rounded-2xl mb-10 max-w-2xl border border-[#E7B0B3]/40">
          <button
            onClick={() => setActiveTab('kavramlar')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'kavramlar'
                ? 'bg-[#7A1E2B] text-white shadow-sm'
                : 'text-[#241418]/70 hover:text-[#7A1E2B]'
            }`}
          >
            HIV vs AIDS Ayrımı
          </button>

          <button
            onClick={() => setActiveTab('bulasma')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'bulasma'
                ? 'bg-[#7A1E2B] text-white shadow-sm'
                : 'text-[#241418]/70 hover:text-[#7A1E2B]'
            }`}
          >
            Bulaşma & Bulaşmayanlar
          </button>

          <button
            onClick={() => setActiveTab('bbb')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'bbb'
                ? 'bg-[#7A1E2B] text-white shadow-sm'
                : 'text-[#241418]/70 hover:text-[#7A1E2B]'
            }`}
          >
            B=B Bilimsel Gerçeği
          </button>

          <button
            onClick={() => setActiveTab('tedavi')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'tedavi'
                ? 'bg-[#7A1E2B] text-white shadow-sm'
                : 'text-[#241418]/70 hover:text-[#7A1E2B]'
            }`}
          >
            Tedavi & Günlük Yaşam
          </button>
        </div>

        {/* Tab 1: HIV vs AIDS */}
        {activeTab === 'kavramlar' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-white rounded-3xl overflow-hidden border border-[#E7B0B3]/60 shadow-sm grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 aspect-video bg-[#F6E9E9] overflow-hidden">
                <img
                  src="/assets/illustrations/aramizda-hiv-bilgi.png"
                  alt="HIV ve AIDS kavramları arasındaki farkı temsil eden bilimsel illüstrasyon"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-2">
                  Temel Ayrım
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] mb-3">
                  HIV bir virüstür, AIDS ise ileri evre sendromudur.
                </h2>
                <p className="text-sm text-[#241418]/80 leading-relaxed">
                  Doğru kavramları kullanmak hem bilimsel bilgiyi güçlendirir hem de HIV ile yaşayan bireylere yönelik damgalayıcı dili azaltır.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              
              {/* HIV Card */}
              <div className="bg-white rounded-3xl p-8 border border-[#7A1E2B]/20 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#7A1E2B] bg-[#E7B0B3]/30 px-3 py-1 rounded-full">
                      VİRÜSÜN KENDİSİ
                    </span>
                    <Activity className="w-5 h-5 text-[#7A1E2B]" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-[#7A1E2B] mb-3">
                    HIV (İnsan Bağışıklık Yetmezliği Virüsü)
                  </h3>
                  <p className="text-sm text-[#241418]/80 leading-relaxed mb-4">
                    HIV, insan bağışıklık sisteminin temel savunma hücreleri olan CD4 T lenfositlerini hedef alan bir retrovirüstür.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#241418]/85">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C04A4A] shrink-0 mt-0.5" />
                      <span>HIV pozitif olmak, kişinin vücudunda bu virüsün var olduğunu gösterir.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C04A4A] shrink-0 mt-0.5" />
                      <span>Günümüz ilaçlarıyla virüs kanda saptanamaz seviyeye bastırılabilir.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C04A4A] shrink-0 mt-0.5" />
                      <span>HIV ile yaşayan bir kişi, sağlıklı ve uzun bir ömür sürer.</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E7B0B3]/40 text-xs text-[#241418]/60">
                  HIV bir kronik sağlık durumudur; ölümcül bir hastalık değildir.
                </div>
              </div>

              {/* AIDS Card */}
              <div className="bg-white rounded-3xl p-8 border border-[#C04A4A]/20 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C04A4A] bg-[#F6E9E9] px-3 py-1 rounded-full">
                      İLERİ EVRE SENDROMU
                    </span>
                    <AlertCircle className="w-5 h-5 text-[#C04A4A]" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-[#C04A4A] mb-3">
                    AIDS (Edinilmiş Bağışıklık Yetmezliği Sendromu)
                  </h3>
                  <p className="text-sm text-[#241418]/80 leading-relaxed mb-4">
                    HIV enfeksiyonu yıllarca hiç tedavi edilmediğinde bağışıklık hücrelerinin aşırı tükenmesiyle ortaya çıkan son klinik evredir.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#241418]/85">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C04A4A] shrink-0 mt-0.5" />
                      <span>AIDS bulaşıcı değildir; bulaşan şey HIV virüsüdür.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C04A4A] shrink-0 mt-0.5" />
                      <span>Modern tedaviye erişen bir HIV pozitif birey AIDS evresine ASLA gelmez.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C04A4A] shrink-0 mt-0.5" />
                      <span>AIDS evresinde teşhis alan biri bile tedaviyle bağışıklığını yeniden kazanabilir.</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E7B0B3]/40 text-xs text-[#241418]/60">
                  Bu yüzden bir kişiye "AIDS'li" demek tıbben ve insani olarak yanlıştır.
                </div>
              </div>

            </div>

            {/* Explanatory callout */}
            <div className="p-6 rounded-3xl bg-[#7A1E2B] text-white">
              <h4 className="font-display text-xl mb-2">
                Özetle: HIV ≠ AIDS
              </h4>
              <p className="text-sm text-[#F2F0EC]/90 leading-relaxed">
                HIV virüsün adı, AIDS ise tedavisiz geçen 8-10 yılın ardından bağışıklığın çökmesi halidir. 2026 tıp standartlarında erken test ve düzenli ilaç kullanan kimse AIDS evresine geçmez.
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: Transmission vs Non-transmission */}
        {activeTab === 'bulasma' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-white rounded-3xl overflow-hidden border border-[#E7B0B3]/60 shadow-sm grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 aspect-video bg-[#F6E9E9] overflow-hidden">
                <img
                  src="/assets/illustrations/aramizda-mit-gercek.png"
                  alt="Bulaşma yolları ve günlük temasla bulaşmama gerçeklerini temsil eden illüstrasyon"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-2">
                  Mitler ve Bilimsel Gerçekler
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] mb-3">
                  HIV gündelik sosyal temasla bulaşmaz.
                </h2>
                <p className="text-sm text-[#241418]/80 leading-relaxed">
                  Bulaşma yollarını net olarak bilmek gereksiz korkuları ortadan kaldırır ve etkili korunma yöntemlerine odaklanmayı sağlar.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* How it DOES transmit */}
              <div className="bg-white rounded-3xl p-8 border border-rose-200 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xl text-rose-950">
                      Bulaşma Yolları (Riskli Durumlar)
                    </h3>
                    <p className="text-xs text-rose-800">Yalnızca 3 temel yolla geçiş mümkündür</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100">
                    <p className="font-bold text-sm text-rose-900 mb-1">1. Korunmasız Cinsel İlişki</p>
                    <p className="text-xs text-rose-800 leading-relaxed">
                      Kondom veya PrEP kullanılmadan gerçekleşen vajinal ve anal ilişkiler (tedavi altında olmayan ve viral yükü yüksek bireylerden).
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100">
                    <p className="font-bold text-sm text-rose-900 mb-1">2. Kan ve Kan Ürünleri / Ortak Enjektör</p>
                    <p className="text-xs text-rose-800 leading-relaxed">
                      Doğrudan kan teması, damar içi madde kullanımında enjektör paylaşımı veya steril olmayan dövme/piercing aletleri.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100">
                    <p className="font-bold text-sm text-rose-900 mb-1">3. Tedavi Alınmayan Gebelik ve Doğum</p>
                    <p className="text-xs text-rose-800 leading-relaxed">
                      Tedavi almayan anneden bebeğe doğum sırasında veya emzirme yoluyla (Modern tedaviyle bu risk sıfırlanabilmektedir).
                    </p>
                  </div>
                </div>
              </div>

              {/* How it NEVER transmits */}
              <div className="bg-white rounded-3xl p-8 border border-emerald-200 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xl text-emerald-950">
                      BULAŞMAYAN Durumlar (Tamamen Güvenli)
                    </h3>
                    <p className="text-xs text-emerald-800">HIV günlük sosyal temaslarla asla bulaşmaz</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  {[
                    "Sarılmak, el sıkışmak, kucaklaşmak",
                    "Sosyal öpüşme veya yanaktan öpmek",
                    "Aynı tabak, çatal, bıçak, bardağı paylaşmak",
                    "Aynı tuvaleti veya banyoyu kullanmak",
                    "Yüzme havuzu, sauna, hamam",
                    "Sivrisinek, kene ve böcek sokmaları",
                    "Tükürük, gözyaşı, ter, hapşırma, öksürük",
                    "Spor salonunda aynı aletleri kullanmak"
                  ].map((safeItem, idx) => (
                    <div key={idx} className="flex items-start gap-2 p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 text-emerald-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-snug">{safeItem}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Tab 3: B=B Scientific Evidence */}
        {activeTab === 'bbb' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-white rounded-3xl overflow-hidden border border-[#7A1E2B]/20 shadow-md">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center border-b border-[#E7B0B3]/50">
                <div className="lg:col-span-6 aspect-video bg-[#F6E9E9] overflow-hidden">
                  <img
                    src="/assets/illustrations/aramizda-bb.png"
                    alt="B=B (Belirlenemeyen = Bulaştırmayan) bilimsel ilkesini temsil eden illüstrasyon"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-6 p-6 sm:p-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7B0B3]/30 text-[#7A1E2B] text-xs font-bold uppercase tracking-wider mb-4">
                    <Sparkles className="w-3.5 h-3.5 text-[#C04A4A]" />
                    <span>U=U (Undetectable = Untransmittable)</span>
                  </div>
                  
                  <h3 className="font-display text-3xl sm:text-4xl text-[#7A1E2B] mb-4">
                    B=B: Belirlenemeyen = Bulaştırmayan
                  </h3>

                  <p className="text-sm sm:text-base text-[#241418]/85 leading-relaxed">
                    Bir HIV pozitif birey, düzenli antiretroviral tedavi alarak kanındaki virüs miktarını (viral yük) en az 6 ay boyunca <strong className="text-[#7A1E2B]">"Belirlenemeyen" (kanda saptanamayan)</strong> seviyede tutuyorsa, cinsel yolla virüsü partnerine bulaştırma riski <strong>SIFIRDIR</strong>.
                  </p>
                </div>
              </div>

              <div className="p-8 sm:p-10">
                <div className="max-w-3xl">

                {/* Evidence Stats Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 rounded-2xl bg-[#F6E9E9] border border-[#E7B0B3] mb-8">
                  <div>
                    <p className="font-mono text-3xl font-bold text-[#7A1E2B]">76.000+</p>
                    <p className="text-xs text-[#241418]/70 mt-1">Kondomsuz Cinsel İlişki Takibi (PARTNER 1 & 2)</p>
                  </div>
                  <div>
                    <p className="font-mono text-3xl font-bold text-[#C04A4A]">0</p>
                    <p className="text-xs text-[#241418]/70 mt-1">Belirlenemeyen Seviyede Bulaşma Vakası</p>
                  </div>
                  <div>
                    <p className="font-mono text-3xl font-bold text-emerald-700">%100</p>
                    <p className="text-xs text-[#241418]/70 mt-1">DSÖ, CDC ve UNAIDS Tarafından Onaylı</p>
                  </div>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-[#241418]/80 leading-relaxed">
                  <p>
                    <strong>PARTNER Çalışması Nedir?</strong> Dünyanın en saygın tıp dergilerinden <em>The Lancet</em>'te yayımlanan PARTNER 1 ve PARTNER 2 çalışmaları, bir partnerin HIV pozitif ve viral yükünün saptanamaz olduğu, diğerinin ise HIV negatif olduğu binlerce çifti yıllarca takip etmiştir. Tek bir HIV bulaşı bile gerçekleşmemiştir.
                  </p>
                  <p>
                    <strong>Ne Gereklidir?</strong> Hekim kontrolünde ilaçları aksatmadan kullanmak ve 6 ayda bir kanda viral yük testini tekrarlamaktır.
                  </p>
                </div>

              </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Treatment & Life */}
        {activeTab === 'tedavi' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-white rounded-3xl overflow-hidden border border-[#E7B0B3]/60 shadow-sm grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 aspect-video bg-[#F6E9E9] overflow-hidden">
                <img
                  src="/assets/illustrations/aramizda-pep-korunma.png"
                  alt="Düzenli tedavi, korunma ve sağlık takibini temsil eden illüstrasyon"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-2">
                  Tedavi ve Korunma
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] mb-3">
                  Düzenli tedavi ve takip ile uzun, sağlıklı bir yaşam.
                </h2>
                <p className="text-sm text-[#241418]/80 leading-relaxed">
                  Güncel antiretroviral tedaviler virüsü etkili biçimde baskılar; korunma yöntemleri ve düzenli testler ise herkes için güvenli bir sağlık rutini sunar.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-white rounded-3xl p-7 border border-[#E7B0B3]/50 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-[#7A1E2B]/10 text-[#7A1E2B] flex items-center justify-center mb-4">
                  <Pill className="w-6 h-6" />
                </div>
                <h4 className="font-heading font-bold text-lg text-[#7A1E2B] mb-2">
                  Günde 1 Tablet Rejimi
                </h4>
                <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed">
                  Eski dönemlerdeki onlarca yan etkili hap yerini günde sadece tek bir tablete bıraktı. Rutin bir vitamin veya tansiyon ilacı gibi alınır.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-7 border border-[#E7B0B3]/50 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-[#C04A4A]/10 text-[#C04A4A] flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6" />
                </div>
                <h4 className="font-heading font-bold text-lg text-[#7A1E2B] mb-2">
                  Normal Yaşam Süresi
                </h4>
                <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed">
                  Tedaviye zamanında başlayan bir bireyin beklenen yaşam süresi, virüs taşımayan genel popülasyonla birebir aynıdır.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-7 border border-[#E7B0B3]/50 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-[#F08A5D]/15 text-[#F08A5D] flex items-center justify-center mb-4">
                  <Users className="w-6 h-6" />
                </div>
                <h4 className="font-heading font-bold text-lg text-[#7A1E2B] mb-2">
                  Aşk, Evlilik & Çocuk
                </h4>
                <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed">
                  HIV ile yaşamak aşık olmaya, evlenmeye, cinsel birlikteliğe ve sağlıklı çocuk sahibi olmaya engel değildir.
                </p>
              </div>

            </div>
          </div>
        )}

        {/* FAQ Accordion Section */}
        <div className="mt-16 pt-12 border-t border-[#E7B0B3]/40">
          <div className="max-w-3xl mb-8">
            <h3 className="font-display text-2xl sm:text-3xl text-[#7A1E2B]">
              Sıkça Sorulan Sorular
            </h3>
            <p className="text-xs sm:text-sm text-[#241418]/70 mt-1">
              Merak ettiğin en kritik tıbbi ve pratik soruların yanıtları
            </p>
          </div>

          <div className="space-y-3 max-w-4xl">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-[#E7B0B3]/50 overflow-hidden transition-all shadow-2xs"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F6E9E9]/40 transition-colors"
                  >
                    <span className="font-heading font-bold text-sm sm:text-base text-[#241418]">
                      {faq.q}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#F2F0EC] flex items-center justify-center shrink-0 text-[#7A1E2B]">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#241418]/80 leading-relaxed border-t border-[#E7B0B3]/20">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, Shield, HelpCircle, CheckCircle, ExternalLink, Sparkles } from 'lucide-react';

interface InfoCardsSectionProps {
  onNavigateTab: (tab: string) => void;
}

export const InfoCardsSection: React.FC<InfoCardsSectionProps> = ({ onNavigateTab }) => {
  const [activeCardModal, setActiveCardModal] = useState<string | null>(null);

  const cards = [
    {
      id: 'hiv-knowledge',
      tabId: 'hiv-health',
      badge: 'BİLGİ MERKEZİ',
      title: 'HIV Hakkında Bilmen Gerekenler',
      subtitle: 'Virüs vs Evre Ayrımı ve B=B Devrimi',
      description: 'HIV nedir, AIDS nedir? Günümüzün modern antiretroviral tedavileri (ART) nasıl çalışır ve virüsü nasıl saptanamaz hale getirir?',
      bullets: [
        'HIV bir virüstür; AIDS ise tedavi alınmadığında ulaşılan ileri evredir.',
        'Modern tek tablet tedavisiyle virüs tamamen baskılanır.',
        'B=B: Viral yük saptanamıyorsa cinsel yolla bulaş riski sıfırdır.'
      ],
      colorBg: 'from-[#7A1E2B]/10 to-[#E7B0B3]/20',
      borderColor: 'border-[#7A1E2B]/20',
      icon: BookOpen,
      iconColor: 'text-[#7A1E2B]',
      accentColor: '#7A1E2B',
      image: '/assets/illustrations/aramizda-hiv-bilgi.png',
      imageAlt: 'HIV ve AIDS hakkında bilimsel bilgiyi temsil eden mikroskop ve kitap illüstrasyonu'
    },
    {
      id: 'prevention-testing',
      tabId: 'prevention-test',
      badge: 'KORUNMA VE ERİŞİM',
      title: 'Korunma ve Test Rehberi',
      subtitle: 'Kondom, PrEP, 72 Saatlik PEP ve Anonim Test',
      description: 'Kendini ve sevdiklerini korumanın yolları. Olası bir risk sonrası acil 72 saatte ne yapılmalı ve kimlik vermeden nerede test olunur?',
      bullets: [
        'Düzenli kondom kullanımı hem HIV hem de tüm CYBE\'lere karşı korur.',
        'PEP: Şüpheli temastan sonraki 72 saat içinde hayat kurtaran acil tedavidir.',
        'GDTM merkezlerinde kimlik bildirmeden tamamen anonim ve ücretsiz test yaptırabilirsiniz.'
      ],
      colorBg: 'from-[#C04A4A]/10 to-[#F08A5D]/15',
      borderColor: 'border-[#C04A4A]/20',
      icon: Shield,
      iconColor: 'text-[#C04A4A]',
      accentColor: '#C04A4A',
      image: '/assets/illustrations/aramizda-pep-korunma.png',
      imageAlt: 'Kondom, ilaç ve 72 saatlik PEP korunma sürecini anlatan illüstrasyon'
    },
    {
      id: 'myths-facts',
      tabId: 'hiv-health',
      badge: 'TOPLUMSAL BİLİNÇ',
      title: 'Mitler ve Gerçekler',
      subtitle: 'Toplumsal Hurafeleri Bilimle Çürütüyoruz',
      description: 'Sarılmak, aynı çatalı kullanmak, sivrisinek sokması... Kulaktan kulağa yayılan ve insanları yalnızlaştıran mitlerin bilimsel gerçekleri.',
      bullets: [
        'HIV tükürük, ter, gözyaşı veya dokunmayla asla bulaşmaz.',
        'Sivrisinekler ve böcekler virüs taşıyamaz veya bulaştıramaz.',
        'HIV ile yaşayanlar herkes gibi aşık olabilir, evlenebilir ve çocuk sahibi olabilir.'
      ],
      colorBg: 'from-[#B7A7C9]/15 to-[#E7B0B3]/25',
      borderColor: 'border-[#B7A7C9]/40',
      icon: HelpCircle,
      iconColor: 'text-[#7A1E2B]',
      accentColor: '#B7A7C9',
      image: '/assets/illustrations/aramizda-mit-gercek.png',
      imageAlt: 'HIV hakkında yaygın yanlışları ve bilimsel gerçekleri temsil eden illüstrasyon'
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#F2F0EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C04A4A]">
              Temel Rehberler
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#7A1E2B] mt-2">
              Bilgi güçlendirir, önyargıyı dağıtır.
            </h2>
            <p className="text-sm sm:text-base text-[#241418]/75 mt-2">
              Sağlığın ve bedenin hakkında karar verirken en doğru bilimsel kaynaklara güven. Keşfetmek için kartlara tıkla.
            </p>
          </div>

          <div className="text-xs text-[#241418]/60 font-medium">
            Bilimsel Veri Kaynağı: DSÖ & UNAIDS
          </div>
        </div>

        {/* 3 Interactive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                onClick={() => onNavigateTab(card.tabId)}
                className={`group relative rounded-3xl overflow-hidden bg-gradient-to-b ${card.colorBg} bg-white border ${card.borderColor} shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between`}
              >
                <div>
                  {/* Clean 16:9 Illustration Header */}
                  <div className="aspect-video w-full overflow-hidden bg-[#F6E9E9] border-b border-[#E7B0B3]/35">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>

                  <div className="p-7 pb-0">
                    {/* Top Header */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-bold tracking-wider text-[#7A1E2B] uppercase">
                        {card.badge}
                      </span>
                      <div className="w-9 h-9 rounded-2xl bg-white shadow-2xs border border-[#E7B0B3]/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className={`w-4 h-4 ${card.iconColor}`} />
                      </div>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#241418] group-hover:text-[#7A1E2B] transition-colors leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#C04A4A] mt-1 mb-3">
                      {card.subtitle}
                    </p>
                    
                    <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed mb-6">
                      {card.description}
                    </p>

                    {/* Key Takeaways */}
                    <div className="space-y-2 pt-2 border-t border-[#E7B0B3]/40">
                      {card.bullets.map((b, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-[#241418]/80 leading-normal">
                          <CheckCircle className="w-3.5 h-3.5 text-[#C04A4A] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="mx-7 pb-7 pt-5 mt-6 border-t border-[#E7B0B3]/30 flex items-center justify-between text-xs font-bold text-[#7A1E2B] group-hover:text-[#C04A4A]">
                  <span>Detaylı Rehberi Oku</span>
                  <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-2xs group-hover:translate-x-1 group-hover:bg-[#7A1E2B] group-hover:text-white transition-all">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { CAMPAIGN_CAROUSEL_ITEMS } from '../data/contentData';
import { Share2, Download, Copy, Check, Eye, Sparkles, MessageSquareHeart } from 'lucide-react';

export const CampaignGallery: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [activePosterModal, setActivePosterModal] = useState<boolean>(false);

  const handleCopyText = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2200);
  };

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-[#F2F0EC] via-[#F6E9E9]/40 to-[#F2F0EC] border-b border-[#E7B0B3]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Large Typographic Campaign Banner Header */}
        <div className="bg-[#7A1E2B] rounded-3xl p-8 sm:p-12 lg:p-16 text-[#F2F0EC] shadow-xl relative overflow-hidden mb-14">
          
          {/* Subtle geometric circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#C04A4A]/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#F08A5D]/20 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7B0B3]/20 text-[#E7B0B3] text-xs font-bold uppercase tracking-wider mb-4 border border-[#E7B0B3]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#F08A5D]" />
              <span>ARAMIZDA Kampanya Serisi</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight mb-6">
              “Bilmek ayıp değil.<br />
              <span className="text-[#F08A5D]">Sormak serbest.”</span>
            </h2>

            <p className="text-base sm:text-lg text-[#F2F0EC]/85 leading-relaxed max-w-2xl font-light mb-8">
              Sessiz kalmak önyargıları büyütür. Doğru bilgi paylaşıldıkça tabular yıkılır, insanlar test yaptırmaktan ve kendilerini korumaktan çekinmez. Kampanya görsellerimizi sosyal medyada paylaşarak dayanışmaya katıl.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => setActivePosterModal(true)}
                className="px-6 py-3 rounded-xl bg-[#F08A5D] hover:bg-[#C04A4A] text-[#241418] hover:text-white font-bold text-xs sm:text-sm transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>Ana Kampanya Afişini İncele</span>
              </button>

              <div className="text-xs text-[#F2F0EC]/70 flex items-center gap-2">
                <span>Sosyal medya için yüksek çözünürlüklü paylaşım formatları</span>
              </div>
            </div>

          </div>
        </div>

        {/* Campaign Visuals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Visual Poster Column (5 cols) */}
          <div className="md:col-span-5 flex flex-col">
            <div 
              onClick={() => setActivePosterModal(true)}
              className="group relative rounded-3xl overflow-hidden shadow-lg border-2 border-white bg-white cursor-pointer h-full flex flex-col justify-between"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#7A1E2B]/10">
                <img
                  src="/src/assets/images/campaign_awareness_art_1792501315233.jpg"
                  alt="ARAMIZDA Kampanya Afişi - Breaking Silence, Connection and Compassion"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
                
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[#7A1E2B] text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  Resmi Farkındalık Afişi
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-display text-xl leading-tight">
                    Together, We Speak. Together, We Heal.
                  </p>
                  <p className="text-xs text-white/80 mt-1">
                    Önyargı duvarlarını bilim ve sevgiyle aşıyoruz.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white flex items-center justify-between border-t border-[#E7B0B3]/30 text-xs">
                <span className="font-semibold text-[#7A1E2B]">Afişi Büyüt & İncele</span>
                <span className="text-[#C04A4A] group-hover:translate-x-1 transition-transform font-bold">Görüntüle →</span>
              </div>
            </div>
          </div>

          {/* Social Carousel & Slogan Cards Column (7 cols) */}
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CAMPAIGN_CAROUSEL_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-3xl p-6 flex flex-col justify-between border transition-all duration-300 hover:shadow-md"
                style={{ 
                  backgroundColor: `${item.color}10`,
                  borderColor: `${item.color}35`
                }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span 
                      className="text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-md"
                      style={{ 
                        backgroundColor: `${item.color}25`,
                        color: item.color === '#7A1E2B' ? '#7A1E2B' : '#241418'
                      }}
                    >
                      {item.badge}
                    </span>
                    <MessageSquareHeart className="w-4 h-4 text-[#7A1E2B]/50" />
                  </div>

                  <h3 className="font-heading font-bold text-lg sm:text-xl text-[#241418] leading-snug mb-3">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-black/5 flex items-center justify-between">
                  <button
                    onClick={() => handleCopyText(`"${item.title}" — ${item.description} #ARAMIZDA`, idx)}
                    className="text-xs font-semibold text-[#7A1E2B] hover:text-[#C04A4A] flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedIndex === idx ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Kopyalandı!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Sloganı Kopyala</span>
                      </>
                    )}
                  </button>

                  <span className="text-[10px] text-[#241418]/50">
                    Instagram & X uyumlu
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Poster Modal Dialog */}
      {activePosterModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
          onClick={() => setActivePosterModal(false)}
        >
          <div 
            className="bg-[#F2F0EC] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-white p-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-900 mb-4">
              <img
                src="/src/assets/images/campaign_awareness_art_1792501315233.jpg"
                alt="ARAMIZDA Kampanya Afişi"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-2">
              <h4 className="font-heading font-bold text-lg text-[#7A1E2B]">
                ARAMIZDA Sosyal Farkındalık Afişi
              </h4>
              <p className="text-xs text-[#241418]/70 mt-1">
                Farkındalık afişimizi üniversite kulüplerinizde, gençlik merkezlerinde ve dijital kanallarınızda serbestçe paylaşabilirsiniz.
              </p>

              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  onClick={() => {
                    handleCopyText("“Bilmek ayıp değil. Sormak serbest.” ARAMIZDA ile cinsel sağlık tabularını yıkıyoruz.", 99);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#7A1E2B] text-white text-xs font-semibold hover:bg-[#C04A4A] transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedIndex === 99 ? 'Metin Kopyalandı' : 'Kampanya Metnini Kopyala'}</span>
                </button>

                <button
                  onClick={() => setActivePosterModal(false)}
                  className="px-4 py-2 rounded-xl border border-[#E7B0B3] text-xs font-semibold text-[#241418] hover:bg-white cursor-pointer"
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

import React from 'react';
import { ArrowRight, Play, MessageCircle, Heart, Sparkles, ShieldCheck } from 'lucide-react';

interface HeroSectionProps {
  onExploreClick: () => void;
  onListenExpertsClick: () => void;
  onStartQuizClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onListenExpertsClick,
  onStartQuizClick
}) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-[#E7B0B3]/30">
      
      {/* Background organic decorative shapes */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#E7B0B3]/25 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#B7A7C9]/20 rounded-full blur-2xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-[#F08A5D]/15 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Editorial Typography + Intersecting Silhouettes Graphic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Top dialogue tag with official emblem icon */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#E7B0B3]/35 text-[#7A1E2B] text-xs font-semibold tracking-wide border border-[#E7B0B3]/60 shadow-2xs">
              <img
                src="/assets/aistudio/Untitled-3_66756a8a.jpg"
                alt="ARAMIZDA Amblem"
                className="w-4 h-4 rounded-full object-cover shrink-0"
              />
              <span>Sosyal Farkındalık ve Özgür Diyalog Platformu</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#7A1E2B] leading-[1.08] tracking-tight text-balance">
              Bazı şeyler aramızda <span className="text-[#C04A4A] italic underline decoration-[#F08A5D]/60 decoration-wavy decoration-2">kalmamalı.</span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-[#241418]/85 font-normal leading-relaxed max-w-2xl text-pretty">
              Cinsel sağlık hakkında doğru bilgiye ulaşmak, sorular sormak ve önyargıları birlikte aşmak için buradayız. Korku değil bilgi; damgalama değil empati.
            </p>

            {/* Dual CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white font-semibold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Bilgiyi Keşfet</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={onListenExpertsClick}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white border border-[#C04A4A]/30 hover:border-[#7A1E2B] text-[#7A1E2B] font-semibold text-sm transition-all hover:bg-[#F6E9E9] flex items-center justify-center gap-2 cursor-pointer group shadow-sm"
              >
                <div className="w-6 h-6 rounded-full bg-[#E7B0B3]/50 flex items-center justify-center text-[#7A1E2B] group-hover:bg-[#F08A5D] group-hover:text-white transition-colors">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>Uzmanları Dinle</span>
              </button>

              <button
                onClick={onStartQuizClick}
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-[#F08A5D]/20 hover:bg-[#F08A5D]/30 text-[#7A1E2B] font-medium text-xs sm:text-sm transition-colors border border-[#F08A5D]/40 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#F08A5D]" />
                <span>Mini Test: Doğru mu, Yanlış mı?</span>
              </button>
            </div>

            {/* Organic dialogue bubbles */}
            <div className="pt-4 flex flex-wrap items-center gap-3 text-xs text-[#241418]/70">
              <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-[#E7B0B3]/50 shadow-2xs">
                <MessageCircle className="w-3.5 h-3.5 text-[#C04A4A]" />
                <span>"HIV pozitif biriyle aynı tabaktan yemek yenir mi?"</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-[#E7B0B3]/50 shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F08A5D]" />
                <span>"B=B ne demek?"</span>
              </div>
            </div>

          </div>

          {/* Right Column: Editorial Hero Composition with Generated Silhouette Art */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Layered organic graphic frame */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-white shadow-xl bg-gradient-to-br from-[#E7B0B3]/40 via-[#F6E9E9] to-[#B7A7C9]/30 p-2">
                <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-2xl overflow-hidden bg-[#E7B0B3]/20">
                  <img
                    src="/src/assets/images/aramizda_hero_editorial_1792501314310.jpg"
                    alt="ARAMIZDA - Birbirini anlayan insan figürleri ve kesişen silüetler editoryal sanatı"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Subtle contrast gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#241418]/70 via-transparent to-transparent" />
                  
                  {/* Overlay Quote Badge */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="font-display text-lg tracking-wide leading-tight">
                      “Bilmek ayıp değil. Sormak serbest.”
                    </p>
                    <p className="text-xs text-[#F2F0EC]/80 mt-1 font-sans">
                      Önyargıların yerine bilimi, korkunun yerine empatiyi koyuyoruz.
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating speech bubble 1 */}
              <div className="absolute -top-4 -left-6 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-lg border border-[#E7B0B3]/60 max-w-[210px] hidden sm:block animate-bounce-subtle">
                <p className="text-xs font-semibold text-[#7A1E2B] leading-snug">
                  💬 “B=B sayesinde risk sıfır.”
                </p>
                <p className="text-[10px] text-[#241418]/60 mt-0.5">
                  Belirlenemeyen = Bulaştırmayan
                </p>
              </div>

              {/* Floating speech bubble 2 */}
              <div className="absolute -bottom-5 -right-4 bg-[#7A1E2B] text-white rounded-2xl p-3.5 shadow-lg border border-[#C04A4A] max-w-[220px] hidden sm:block">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-[#F08A5D] fill-current" />
                  <p className="text-xs font-bold leading-snug">
                    72 Saatlik Acil Pencere
                  </p>
                </div>
                <p className="text-[10px] text-[#F2F0EC]/80 mt-0.5">
                  Şüpheli temasta PEP koruyucudur.
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* 3 Full-Width Editorial Stat/Truth Points Strip below hero split */}
        <div className="mt-14 pt-8 border-t border-[#E7B0B3]/40 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/60 border border-[#E7B0B3]/40">
            <div className="w-10 h-10 rounded-xl bg-[#7A1E2B]/10 text-[#7A1E2B] flex items-center justify-center font-display text-lg shrink-0">
              01
            </div>
            <div>
              <h4 className="font-bold text-sm text-[#7A1E2B]">B=B: Bulaşma Riski Sıfır</h4>
              <p className="text-xs text-[#241418]/75 mt-0.5 leading-relaxed">
                Viral yükü belirlenemeyen seviyedeki bireyler virüsü cinsel yolla partnerlerine bulaştıramaz.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/60 border border-[#E7B0B3]/40">
            <div className="w-10 h-10 rounded-xl bg-[#C04A4A]/10 text-[#C04A4A] flex items-center justify-center font-display text-lg shrink-0">
              02
            </div>
            <div>
              <h4 className="font-bold text-sm text-[#7A1E2B]">Sosyal Temasla Bulaşmaz</h4>
              <p className="text-xs text-[#241418]/75 mt-0.5 leading-relaxed">
                Sarılmak, el sıkışmak, aynı tabaktan yemek yemek, havuz veya tuvaleti paylaşmak risk oluşturmaz.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/60 border border-[#E7B0B3]/40">
            <div className="w-10 h-10 rounded-xl bg-[#F08A5D]/15 text-[#F08A5D] flex items-center justify-center font-display text-lg shrink-0">
              03
            </div>
            <div>
              <h4 className="font-bold text-sm text-[#7A1E2B]">Tamamen Anonim ve Ücretsiz</h4>
              <p className="text-xs text-[#241418]/75 mt-0.5 leading-relaxed">
                Gönüllü Danışmanlık ve Test Merkezlerinde (GDTM) kimlik vermeden ücretsiz test yaptırabilirsiniz.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

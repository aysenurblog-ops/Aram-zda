import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/contentData';

interface FooterProps {
  onNavigateTab: (tab: string) => void;
  onOpenEmergencyModal: () => void;
}

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YouTubeIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
  </svg>
);

export const Footer: React.FC<FooterProps> = ({ onNavigateTab, onOpenEmergencyModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#241418] text-[#F2F0EC] pt-16 pb-12 border-t-2 border-[#7A1E2B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand & Slogan Column (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#F2F0EC] px-4 py-2 rounded-2xl shadow-sm inline-flex items-center">
                <img
                  src="/assets/aistudio/aramizda-logo_96889d44.png"
                  alt="ARAMIZDA"
                  className="h-9 sm:h-10 w-auto object-contain"
                />
              </div>
            </div>

            <p className="font-heading font-medium text-lg text-[#F08A5D]">
              “Bazı şeyler aramızda kalmamalı.”
            </p>

            <p className="text-xs sm:text-sm text-[#F2F0EC]/70 leading-relaxed max-w-sm">
              HIV, cinsel yolla bulaşan enfeksiyonlar ve cinsel sağlık hakkında doğru bilgiye erişim, empatiyi yaygınlaştırma ve toplumsal ön yargıları kırma platformu.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={SOCIAL_LINKS.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-[#C04A4A] text-white text-xs font-semibold transition-colors"
                aria-label="Instagram'da Takip Et (@aramizdaco)"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>{SOCIAL_LINKS.instagram.handle}</span>
              </a>

              <a
                href={SOCIAL_LINKS.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-[#F08A5D] text-white text-xs font-semibold transition-colors"
                aria-label="YouTube'da İzle"
              >
                <YouTubeIcon className="w-4 h-4" />
                <span>YouTube</span>
              </a>
            </div>

            <div className="pt-1 flex items-center gap-2 text-xs text-[#E7B0B3]">
              <Heart className="w-3.5 h-3.5 text-[#F08A5D] fill-current" />
              <span>Yargısız, güvenli ve bilimsel diyalog alanı.</span>
            </div>
          </div>

          {/* Quick Navigation Links (4 cols) */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#E7B0B3] mb-4">
              Platform Menüsü
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#F2F0EC]/80">
              <li>
                <button
                  onClick={() => onNavigateTab('home')}
                  className="hover:text-[#F08A5D] transition-colors cursor-pointer"
                >
                  Ana Sayfa
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('hiv-health')}
                  className="hover:text-[#F08A5D] transition-colors cursor-pointer"
                >
                  HIV ve AIDS Bilgi Merkezi
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('timeline')}
                  className="hover:text-[#F08A5D] transition-colors cursor-pointer"
                >
                  Dünden Bugüne (HIV Tarihçesi)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('experts')}
                  className="hover:text-[#F08A5D] transition-colors cursor-pointer"
                >
                  Uzmanlarla Konuşuyoruz (Röportajlar)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('publications')}
                  className="hover:text-[#F08A5D] transition-colors cursor-pointer"
                >
                  Basılı Yayınlarımız (Dergi & Broşür)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('stories')}
                  className="hover:text-[#F08A5D] transition-colors cursor-pointer"
                >
                  Gerçek Hikâyeler ve Dayanışma
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('prevention-test')}
                  className="hover:text-[#F08A5D] transition-colors cursor-pointer"
                >
                  Korunma ve Anonim Test Rehberi (GDTM)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('blog')}
                  className="hover:text-[#F08A5D] transition-colors cursor-pointer"
                >
                  Editoryal Blog & Makaleler
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('news')}
                  className="hover:text-[#F08A5D] transition-colors cursor-pointer"
                >
                  Haberler (Etkinlik & Sempozyum)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('about')}
                  className="hover:text-[#F08A5D] transition-colors cursor-pointer"
                >
                  Hakkımızda & Anonim Soru Kutusu
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenEmergencyModal}
                  className="text-rose-300 font-semibold hover:text-rose-200 transition-colors cursor-pointer flex items-center gap-1.5 pt-1"
                >
                  <span>Acil Korunma Rehberi: PEP (İlk 72 Saat)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Scientific Sources & Verification (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#E7B0B3] mb-4">
              Bilimsel Referanslar
            </h4>
            <p className="text-xs text-[#F2F0EC]/60 leading-relaxed">
              İçeriklerimiz aşağıdaki bağımsız sağlık otoritelerinin kılavuzlarına dayanmaktadır:
            </p>
            <ul className="space-y-1.5 text-xs text-[#F2F0EC]/80 font-medium">
              <li>• Dünya Sağlık Örgütü (WHO)</li>
              <li>• UNAIDS (Birleşmiş Milletler HIV/AIDS Ortak Programı)</li>
              <li>• T.C. Sağlık Bakanlığı Halk Sağlığı GM</li>
              <li>• KLİMİK Derneği HIV/AIDS Çalışma Grubu</li>
              <li>• ECDC (Avrupa Hastalık Önleme ve Kontrol Merkezi)</li>
            </ul>
          </div>

        </div>

        {/* Medical & Legal Disclaimer Banner */}
        <div className="py-6 border-b border-white/10 text-xs text-[#F2F0EC]/60 leading-relaxed">
          <p>
            <strong className="text-[#E7B0B3]">Tıbbi ve Hukuki Sorumluluk Reddi:</strong> ARAMIZDA platformunda yer alan metinler, görseller ve video simülasyonları yalnızca kamuoyunu aydınlatma, sağlık okuryazarlığını artırma ve önyargıları azaltma gayesiyle hazırlanmıştır. Tıbbi tavsiye, kesin teşhis veya hekim konsültasyonu yerine geçmez. Cinsel sağlık durumunuz ve tedavi planınız için mutlaka yetkili bir Enfeksiyon Hastalıkları uzman hekimine danışınız.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F2F0EC]/50">
          <div>
            © 2026 ARAMIZDA. Bütünsel cinsel sağlık ve açık iletişim inisiyatifi.
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="text-[#E7B0B3] hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>Yukarı Dön</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

import React from 'react';
import { Heart, ShieldCheck, ExternalLink, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigateTab: (tab: string) => void;
  onOpenEmergencyModal: () => void;
}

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
                  src="/assets/aistudio/logo_33e4b1e4.png"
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

            <div className="pt-2 flex items-center gap-2 text-xs text-[#E7B0B3]">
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
                  onClick={() => onNavigateTab('hiv-health')}
                  className="hover:text-[#F08A5D] transition-colors cursor-pointer"
                >
                  HIV ve Cinsel Sağlık Bilgi Merkezi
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

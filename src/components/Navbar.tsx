import React, { useState } from 'react';
import { Menu, X, ShieldAlert, Sparkles, Heart } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenEmergencyModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onOpenEmergencyModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Ana Sayfa' },
    { id: 'hiv-health', label: 'HIV ve Cinsel Sağlık' },
    { id: 'experts', label: 'Uzmanlarla Konuşuyoruz' },
    { id: 'stories', label: 'Hikâyeler' },
    { id: 'prevention-test', label: 'Korunma ve Test' },
    { id: 'blog', label: 'Blog' },
    { id: 'about', label: 'Hakkımızda' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Banner Notice: Unstigmatized & Scientific */}
      <div className="bg-[#7A1E2B] text-[#F2F0EC] text-xs py-1.5 px-4 text-center tracking-wide font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <Heart className="w-3.5 h-3.5 text-[#F08A5D]" />
          <span>Yargısız, güvenli ve bilimsel cinsel sağlık platformu. Bilmek ayıp değil, sormak serbest.</span>
        </div>
      </div>

      {/* Strict 1-Row 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#F2F0EC]/95 backdrop-blur-md border-b border-[#E7B0B3]/40 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
          
          {/* Zone 1: Single brand logo wordmark */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left cursor-pointer group whitespace-nowrap shrink-0"
            aria-label="ARAMIZDA Ana Sayfa"
          >
            <img
              src="/assets/aistudio/logo_33e4b1e4.png"
              alt="ARAMIZDA"
              className="h-11 sm:h-12 w-auto object-contain group-hover:opacity-90 transition-opacity"
            />
          </button>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#241418]/80">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors relative cursor-pointer ${
                  activeTab === link.id
                    ? 'text-[#7A1E2B] font-bold'
                    : 'hover:text-[#C04A4A]'
                }`}
              >
                {link.label}
                {activeTab === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C04A4A] rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenEmergencyModal}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#7A1E2B] bg-[#E7B0B3]/40 border border-[#C04A4A]/30 rounded-lg hover:bg-[#E7B0B3]/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Şüpheli temastan sonra ilk 72 saat içinde acil korunma rehberi"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-[#C04A4A]" />
              <span>Acil Durum (PEP 72s)</span>
            </button>

            <button
              onClick={() => handleNavClick('prevention-test')}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#7A1E2B] rounded-lg hover:bg-[#C04A4A] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              Test ve Danışmanlık
            </button>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#7A1E2B] hover:bg-[#E7B0B3]/30 rounded-lg cursor-pointer"
              aria-label={mobileMenuOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F2F0EC] border-b border-[#E7B0B3]/50 px-4 pt-3 pb-6 shadow-lg animate-fadeIn">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === link.id
                      ? 'bg-[#7A1E2B] text-white font-semibold'
                      : 'text-[#241418] hover:bg-[#E7B0B3]/30'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              
              <div className="pt-3 border-t border-[#E7B0B3]/40 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenEmergencyModal?.();
                  }}
                  className="flex items-center justify-center gap-2 w-full py-2.5 text-xs font-semibold text-[#7A1E2B] bg-[#E7B0B3]/50 rounded-lg"
                >
                  <ShieldAlert className="w-4 h-4 text-[#C04A4A]" />
                  <span>Acil Durum Rehberi: PEP (İlk 72 Saat)</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

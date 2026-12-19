import React from 'react';
import { Heart, ShieldAlert } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/contentData';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenEmergencyModal?: () => void;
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

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenEmergencyModal,
}) => {
  const navLinks = [
    { id: 'home', label: 'Ana Sayfa' },
    { id: 'hiv-health', label: 'HIV ve AIDS' },
    { id: 'timeline', label: 'Dünden Bugüne' },
    { id: 'experts', label: 'Uzmanlarla Konuşuyoruz' },
    { id: 'publications', label: 'Basılı Yayınlarımız' },
    { id: 'news', label: 'Haberler' },
    { id: 'about', label: 'Hakkımızda' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Banner Notice */}
      <div className="bg-[#7A1E2B] text-[#F2F0EC] text-xs py-1.5 px-4 text-center tracking-wide font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <Heart className="w-3.5 h-3.5 text-[#F08A5D] shrink-0" />
          <span>Yargısız, güvenli ve bilimsel cinsel sağlık platformu. Bazı şeyler aramızda kalmamalı.</span>
        </div>
      </div>

      {/* Main Sticky Header — No Hamburger Menu */}
      <header className="sticky top-0 z-40 bg-[#F2F0EC]/95 backdrop-blur-md border-b border-[#E7B0B3]/50 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center text-left cursor-pointer group whitespace-nowrap shrink-0"
            aria-label="ARAMIZDA Ana Sayfa"
          >
            <img
              src="/assets/aistudio/aramizda-logo_96889d44.png"
              alt="ARAMIZDA"
              className="h-9 sm:h-11 w-auto object-contain group-hover:opacity-90 transition-opacity"
            />
          </button>

          {/* Desktop Navigation — All 7 items directly visible */}
          <nav
            aria-label="Ana menü"
            className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[12.5px] xl:text-[13.5px] font-medium text-[#241418]/85"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`whitespace-nowrap shrink-0 py-1.5 transition-colors relative cursor-pointer ${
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

          {/* Right Actions: Social Icons + Emergency PEP */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href={SOCIAL_LINKS.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ARAMIZDA Instagram (@aramizdaco)"
              title="Instagram'da Takip Et (@aramizdaco)"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#E7B0B3]/70 text-[#7A1E2B] hover:bg-[#7A1E2B] hover:text-white hover:border-[#7A1E2B] flex items-center justify-center transition-colors shrink-0"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>

            <a
              href={SOCIAL_LINKS.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ARAMIZDA YouTube"
              title="YouTube'da İzle"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#E7B0B3]/70 text-[#7A1E2B] hover:bg-[#C04A4A] hover:text-white hover:border-[#C04A4A] flex items-center justify-center transition-colors shrink-0"
            >
              <YouTubeIcon className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenEmergencyModal}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-[11px] sm:text-xs font-semibold text-[#7A1E2B] bg-[#E7B0B3]/40 border border-[#C04A4A]/30 rounded-lg hover:bg-[#E7B0B3]/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Şüpheli temastan sonra ilk 72 saat içinde acil korunma rehberi"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-[#C04A4A] shrink-0" />
              <span className="hidden sm:inline">PEP 72s</span>
              <span className="sm:hidden">PEP</span>
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Direct Navigation Row (No Hamburger, Zero Overflow) */}
        <nav
          aria-label="Mobil menü"
          className="lg:hidden border-t border-[#E7B0B3]/40 bg-[#F6E9E9]/85"
        >
          <div className="max-w-7xl mx-auto px-3 py-2 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === link.id
                    ? 'bg-[#7A1E2B] text-white'
                    : 'text-[#241418]/80 hover:bg-white/70 hover:text-[#7A1E2B]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
};

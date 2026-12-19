import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/contentData';

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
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

const YouTubeIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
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

export const SocialMediaSection: React.FC = () => {
  return (
    <section
      aria-label="Sosyal Medya"
      className="py-16 sm:py-20 bg-[#F6E9E9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#7A1E2B] via-[#8F2635] to-[#C04A4A] p-8 sm:p-12 lg:p-14 text-[#F2F0EC] relative overflow-hidden shadow-lg">
          {/* Decorative organic circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full bg-[#F08A5D]/25 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#E7B0B3]/20 blur-2xl"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F08A5D] mb-2.5">
                <Sparkles className="w-4 h-4" />
                <span>{SOCIAL_LINKS.instagram.handle}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] text-white leading-tight text-balance">
                Sosyal medyada da aramızdasın.
              </h2>

              <p className="text-sm sm:text-base lg:text-lg text-[#F2F0EC]/85 mt-3 leading-relaxed">
                HIV hakkında konuşmaya, öğrenmeye ve önyargıları birlikte değiştirmeye devam ediyoruz. İçeriklerimizi sosyal medya hesaplarımızdan takip edebilirsin.
              </p>

              <p className="text-xs font-semibold text-[#E7B0B3] mt-4">
                Bazı şeyler aramızda kalmamalı.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <a
                href={SOCIAL_LINKS.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#F2F0EC] hover:bg-white text-[#7A1E2B] text-sm font-bold transition-colors shadow-sm whitespace-nowrap"
              >
                <InstagramIcon className="w-5 h-5 text-[#C04A4A]" />
                <span>{SOCIAL_LINKS.instagram.label}</span>
                <ArrowUpRight className="w-4 h-4 opacity-70" />
              </a>

              <a
                href={SOCIAL_LINKS.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#F08A5D] hover:bg-[#e57849] text-white text-sm font-bold transition-colors shadow-sm whitespace-nowrap"
              >
                <YouTubeIcon className="w-5 h-5" />
                <span>{SOCIAL_LINKS.youtube.label}</span>
                <ArrowUpRight className="w-4 h-4 opacity-80" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

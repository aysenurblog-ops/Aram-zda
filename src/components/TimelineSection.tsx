import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  History,
  Sparkles,
} from 'lucide-react';
import { TIMELINE_EVENTS, TIMELINE_SOURCES } from '../data/contentData';

interface TimelineSectionProps {
  mode?: 'preview' | 'full';
  onOpenFullPage?: () => void;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  mode = 'full',
  onOpenFullPage,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(mode === 'preview' ? 0 : 0);
  const activeEvent = TIMELINE_EVENTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : TIMELINE_EVENTS.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < TIMELINE_EVENTS.length - 1 ? prev + 1 : 0));
  };

  // Subtle ribbon illustration SVG aligned with ARAMIZDA editorial aesthetic
  const RedRibbonMark = () => (
    <svg
      viewBox="0 0 36 44"
      className="w-7 h-9 text-[#C04A4A] shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18 4C11.5 4 8 8.5 8 14C8 20.5 14 27 25 40L29.5 36.2C20.2 25.5 13.5 19.3 13.5 14C13.5 11.2 15.2 9.2 18 9.2C20.8 9.2 22.5 11.2 22.5 14C22.5 19.3 15.8 25.5 6.5 36.2L11 40C22 27 28 20.5 28 14C28 8.5 24.5 4 18 4Z"
        fill="currentColor"
      />
    </svg>
  );

  return (
    <section
      id="dunden-bugune"
      className={`${
        mode === 'full' ? 'py-12 lg:py-20' : 'py-16 sm:py-20 border-b border-[#E7B0B3]/40'
      } bg-[#F6E9E9]/65 relative overflow-hidden`}
    >
      {/* Subtle organic background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#E7B0B3]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 w-80 h-80 rounded-full bg-[#B7A7C9]/25 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-2">
              <History className="w-4 h-4" />
              <span>HIV ve AIDS Tarihçesi</span>
            </div>

            {mode === 'full' ? (
              <h1 className="font-display text-4xl sm:text-5xl text-[#7A1E2B] leading-tight">
                Dünden Bugüne
              </h1>
            ) : (
              <h2 className="font-display text-3xl sm:text-4xl text-[#7A1E2B] leading-tight">
                Dünden Bugüne
              </h2>
            )}

            <p className="font-heading font-semibold text-lg sm:text-xl text-[#C04A4A] mt-2">
              HIV'in tarihine birlikte bakalım.
            </p>

            <p className="text-sm sm:text-base text-[#241418]/80 mt-3 leading-relaxed">
              HIV'in tarihi yalnızca tıbbi gelişmelerin değil; toplumsal mücadelelerin, dayanışmanın ve değişen bakış açılarının da tarihidir. İlk vakaların tanımlanmasından günümüzün gelişmiş tedavi yöntemlerine kadar uzanan bu yolculukta pek çok şey değişti.
            </p>

            {mode === 'preview' && onOpenFullPage && (
              <button
                onClick={onOpenFullPage}
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Tam Zaman Çizelgesini İncele</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <figure className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border-2 border-white shadow-md aspect-video bg-[#F6E9E9]">
              <img
                src="/assets/illustrations/aramizda-tarihce.png"
                alt="HIV ve AIDS tarihindeki bilimsel gelişmeleri ve toplumsal dayanışmayı simgeleyen illüstrasyon"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="text-[11px] text-[#241418]/60 mt-2 text-right italic">
              Editoryal illüstrasyon — tarihî arşiv fotoğrafı değildir.
            </figcaption>
          </figure>
        </div>

        {/* Desktop Interactive Horizontal Timeline */}
        <div className="hidden md:block mb-10">
          <div className="relative pt-4 pb-2">
            {/* Axis Line */}
            <div className="absolute top-[29px] left-0 right-0 h-[2px] bg-[#E7B0B3]" aria-hidden="true" />
            <div
              aria-hidden="true"
              className="absolute top-[29px] left-0 h-[2px] bg-[#7A1E2B] transition-all duration-500"
              style={{
                width: `${(activeIndex / (TIMELINE_EVENTS.length - 1)) * 100}%`,
              }}
            />

            <div className="relative grid grid-cols-9 gap-2">
              {TIMELINE_EVENTS.map((event, index) => {
                const isActive = index === activeIndex;
                const isPast = index < activeIndex;
                return (
                  <button
                    key={event.year}
                    onClick={() => setActiveIndex(index)}
                    className="group flex flex-col items-center text-center cursor-pointer focus-visible:outline-none"
                    aria-pressed={isActive}
                  >
                    <span
                      className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-300 z-10 ${
                        isActive
                          ? 'bg-[#7A1E2B] border-[#7A1E2B] scale-125 shadow-md'
                          : isPast
                          ? 'bg-[#C04A4A] border-[#C04A4A]'
                          : 'bg-[#F2F0EC] border-[#E7B0B3] group-hover:border-[#C04A4A]'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isActive || isPast ? 'bg-white' : 'bg-[#C04A4A]/40'
                        }`}
                      />
                    </span>

                    <span
                      className={`mt-3 font-heading font-bold text-xs lg:text-sm transition-colors ${
                        isActive
                          ? 'text-[#7A1E2B]'
                          : 'text-[#241418]/65 group-hover:text-[#7A1E2B]'
                      }`}
                    >
                      {event.year}
                    </span>

                    <span
                      className={`mt-1 text-[11px] leading-tight line-clamp-2 transition-colors ${
                        isActive ? 'text-[#241418] font-semibold' : 'text-[#241418]/50'
                      }`}
                    >
                      {event.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Milestone Spotlight Panel */}
          <div className="mt-8 bg-white rounded-3xl border border-[#E7B0B3]/70 shadow-sm p-8 lg:p-10 relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEvent.year}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="max-w-3xl"
                >
                  <div className="flex items-center gap-3 mb-3">
                    {activeEvent.year === '1991' && <RedRibbonMark />}
                    <span className="font-display text-4xl lg:text-5xl text-[#7A1E2B]">
                      {activeEvent.year}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C04A4A]">
                      · {activeIndex + 1} / {TIMELINE_EVENTS.length}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-2xl lg:text-3xl text-[#241418] mb-3">
                    {activeEvent.title}
                  </h3>

                  <p className="text-base lg:text-lg text-[#241418]/80 leading-relaxed">
                    {activeEvent.description}
                  </p>

                  {activeEvent.highlight && (
                    <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#7A1E2B] text-white text-xs sm:text-sm font-semibold">
                      <Sparkles className="w-4 h-4 text-[#F08A5D]" />
                      <span>{activeEvent.highlight}</span>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Step Controls */}
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  onClick={handlePrev}
                  className="w-11 h-11 rounded-full bg-[#F6E9E9] hover:bg-[#7A1E2B] text-[#7A1E2B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Önceki dönem"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-11 h-11 rounded-full bg-[#7A1E2B] hover:bg-[#C04A4A] text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Sonraki dönem"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full Chronological Vertical Timeline (Always on mobile, also shown below spotlight in full mode) */}
        <div className={`${mode === 'full' ? 'block mt-12' : 'md:hidden'}`}>
          {mode === 'full' && (
            <h2 className="hidden md:block font-heading font-bold text-xl text-[#7A1E2B] mb-6">
              Tüm Dönemler
            </h2>
          )}

          <div className="relative pl-6 sm:pl-8 space-y-5">
            {/* Vertical Line */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[11px] sm:left-[15px] w-[2px] bg-[#E7B0B3]"
            />

            {TIMELINE_EVENTS.map((event, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <motion.article
                  key={event.year}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.2) }}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative bg-white rounded-2xl p-5 sm:p-6 border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#7A1E2B]/60 shadow-md'
                      : 'border-[#E7B0B3]/60 hover:border-[#C04A4A]/60'
                  }`}
                >
                  {/* Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] sm:-left-[26px] top-6 w-4 h-4 rounded-full border-2 ${
                      event.year === 'Günümüz' || isSelected
                        ? 'bg-[#7A1E2B] border-[#7A1E2B]'
                        : 'bg-[#F2F0EC] border-[#C04A4A]'
                    }`}
                  />

                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                    <div className="flex items-center gap-2 shrink-0 sm:w-28">
                      <span className="font-display text-2xl sm:text-[26px] text-[#7A1E2B]">
                        {event.year}
                      </span>
                      {event.year === '1991' && <RedRibbonMark />}
                    </div>

                    <div className="flex-1">
                      <h3 className="font-heading font-bold text-lg text-[#241418]">
                        {event.title}
                      </h3>
                      <p className="text-sm text-[#241418]/80 mt-1.5 leading-relaxed">
                        {event.description}
                      </p>
                      {event.highlight && (
                        <p className="mt-2.5 text-xs font-bold text-[#7A1E2B] uppercase tracking-wider">
                          {event.highlight}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Closing Statement */}
        <div className="mt-12 sm:mt-14 pt-8 border-t border-[#E7B0B3]/70 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="font-display text-2xl sm:text-3xl text-[#7A1E2B] leading-snug text-balance">
              Bilim ilerledi. Şimdi sıra önyargılarımızı geride bırakmakta.
            </p>
            <p className="text-xs sm:text-sm font-medium text-[#C04A4A] mt-1">
              Bazı şeyler aramızda kalmamalı.
            </p>
          </div>

          {mode === 'preview' && onOpenFullPage && (
            <button
              onClick={onOpenFullPage}
              className="self-start lg:self-center inline-flex items-center gap-2 text-sm font-bold text-[#7A1E2B] hover:text-[#C04A4A] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              <span>Kaynakları ve Detaylı Tarihçeyi Gör</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sources (Always shown in full mode, compact links in preview) */}
        <div className="mt-8 pt-6 border-t border-[#E7B0B3]/50">
          <p className="text-xs font-bold uppercase tracking-wider text-[#241418]/60 mb-3">
            Kaynaklar
          </p>
          <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2">
            {TIMELINE_SOURCES.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#7A1E2B] hover:text-[#C04A4A] underline underline-offset-4 transition-colors break-all sm:break-normal"
                >
                  <span>{source.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

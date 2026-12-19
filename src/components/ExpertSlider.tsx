import React, { useRef, useState } from 'react';
import { EXPERT_INTERVIEWS, ExpertInterview } from '../data/contentData';
import { Play, ChevronLeft, ChevronRight, Clock, FileText } from 'lucide-react';

interface ExpertSliderProps {
  onSelectInterview: (interview: ExpertInterview) => void;
  onViewAllExperts: () => void;
}

export const ExpertSlider: React.FC<ExpertSliderProps> = ({ onSelectInterview, onViewAllExperts }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 360;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-[#F2F0EC] border-b border-[#E7B0B3]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Left/Right Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-1">
              <span>BİLİMSEL SESLER & DİYALOG</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-[#7A1E2B]">
              Uzmanlarla Konuşuyoruz
            </h2>
            <p className="text-sm sm:text-base text-[#241418]/75 mt-1 max-w-xl">
              Uzman röportajları ve bilimsel kaynaklara dayalı editoryal bilgilendirme rehberleri.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onViewAllExperts}
              className="text-xs font-bold text-[#7A1E2B] hover:text-[#C04A4A] underline underline-offset-4 mr-2 cursor-pointer"
            >
              Tüm Röportajları Gör
            </button>

            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-[#E7B0B3] bg-white text-[#7A1E2B] hover:bg-[#F6E9E9] flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
              aria-label="Sola Kaydır"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-[#E7B0B3] bg-white text-[#7A1E2B] hover:bg-[#F6E9E9] flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
              aria-label="Sağa Kaydır"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Carousel Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-4 pt-1 snap-x scrollbar-none no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {EXPERT_INTERVIEWS.map((interview) => {
            const isWritten = interview.format === 'written';
            const isGuide = Boolean(interview.isEditorialGuide);
            const hasPlayableVideo = Boolean(!isWritten && !isGuide && (interview.isExample || interview.youtubeUrl));
            const hasCover = Boolean(interview.coverImage && interview.coverImage.trim().length > 0);

            return (
              <div
                key={interview.id}
                onClick={() => onSelectInterview(interview)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectInterview(interview);
                  }
                }}
                className="min-w-[300px] sm:min-w-[360px] max-w-[360px] snap-start bg-white rounded-3xl overflow-hidden border border-[#E7B0B3]/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer"
              >
                {/* Image & Overlay */}
                <div className={`relative ${isGuide ? 'aspect-video' : 'aspect-[16/10]'} overflow-hidden bg-[#F6E9E9] group/cover`}>
                  {hasCover ? (
                    <>
                      <img
                        src={interview.coverImage}
                        alt={isGuide ? interview.interviewTitle : `${interview.name} - ${interview.title}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${isGuide ? 'object-center' : 'object-[50%_20%]'} group-hover/cover:scale-105 transition-transform duration-500`}
                      />
                      {isGuide ? null : interview.id === 'exp-pelin-irkoren' ? (
                        <div className="absolute inset-0 bg-black/35 opacity-0 group-hover/cover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 ease-out pointer-events-none" />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                      )}
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F6E9E9] to-[#E7B0B3]/45 text-[#7A1E2B]">
                      <FileText className="w-8 h-8 mb-1.5" />
                      <span className="text-[11px] font-bold uppercase tracking-wider">
                        Yazılı Röportaj
                      </span>
                    </div>
                  )}

                  {/* Format badge for real entries */}
                  {!isGuide && !interview.isExample && (
                    <div
                      className={`absolute top-3 left-3 text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow-sm ${
                        isWritten ? 'bg-[#F08A5D]' : 'bg-[#7A1E2B]'
                      }`}
                    >
                      {isWritten ? 'Yazılı Röportaj' : 'Video Röportaj'}
                    </div>
                  )}

                  {/* Duration Badge only if duration exists and not a guide */}
                  {!isGuide && interview.duration && (
                    <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm text-white text-[11px] font-mono px-2 py-1 rounded-md flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#F08A5D]" />
                      <span>{interview.duration}</span>
                    </div>
                  )}

                  {/* Center Play indicator only when playable */}
                  {hasPlayableVideo && (
                    <span
                      aria-hidden="true"
                      className={
                        interview.id === 'exp-pelin-irkoren'
                          ? 'absolute inset-0 m-auto w-12 h-12 rounded-full bg-[#7A1E2B]/90 text-white flex items-center justify-center shadow-lg opacity-0 scale-95 group-hover/cover:opacity-100 group-hover/cover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 transition-all duration-300 ease-out pointer-events-none'
                          : 'absolute inset-0 m-auto w-12 h-12 rounded-full bg-[#7A1E2B]/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-[#C04A4A] transition-all'
                      }
                    >
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C04A4A] mb-1">
                      <span>{interview.categoryLabel}</span>
                      {isGuide && (
                        <>
                          <span aria-hidden="true" className="text-[#241418]/30">·</span>
                          <span className="text-[#7A1E2B]">Editoryal Bilgilendirme</span>
                        </>
                      )}
                    </div>

                    <h3 className="font-heading font-bold text-lg text-[#241418] leading-snug group-hover:text-[#7A1E2B] transition-colors mb-2">
                      {interview.interviewTitle}
                    </h3>

                    <p className="text-xs text-[#241418]/70 line-clamp-2 leading-relaxed mb-4">
                      {interview.summary}
                    </p>
                  </div>

                  {/* Bio / Editorial Label and Action Button */}
                  <div className="pt-4 border-t border-[#E7B0B3]/40 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#7A1E2B] truncate">
                        {isGuide ? 'ARAMIZDA Editoryal Rehber' : interview.name}
                      </p>
                      <p className="text-[11px] text-[#241418]/60 truncate max-w-[170px]">
                        {isGuide ? interview.title : interview.title}
                      </p>
                    </div>

                    <span className="px-3.5 py-1.5 rounded-lg bg-[#F6E9E9] group-hover:bg-[#7A1E2B] text-[#7A1E2B] group-hover:text-white text-xs font-semibold transition-colors flex items-center gap-1 shadow-2xs shrink-0">
                      <span>{isGuide ? 'Rehberi Oku' : isWritten ? 'Röportajın Tamamını Oku' : hasPlayableVideo ? 'İzle' : 'İncele'}</span>
                    </span>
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

import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Download,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PUBLICATIONS } from '../data/contentData';
import { PdfMagazineViewer } from './PdfMagazineViewer';

interface PublicationsSectionProps {
  mode?: 'preview' | 'full';
  onOpenFullPage?: () => void;
}

export const PublicationsSection: React.FC<PublicationsSectionProps> = ({
  mode = 'full',
  onOpenFullPage,
}) => {
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [initialReaderSlide, setInitialReaderSlide] = useState(0);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [brochureZoom, setBrochureZoom] = useState(1);

  const { magazine, brochure } = PUBLICATIONS;
  const hasRealPdf = Boolean(magazine.pdfUrl && magazine.pdfUrl.trim().length > 0);
  const hasCover = Boolean(magazine.coverImage && magazine.coverImage.trim().length > 0);
  const hasSpreadPages = Boolean(
    magazine.leftSpreadImage && magazine.rightSpreadImage
  );
  const hasBrochureImage = Boolean(brochure.image && brochure.image.trim().length > 0);

  const openMagazineAt = (slideIdx: number) => {
    setInitialReaderSlide(slideIdx);
    setIsViewerOpen(true);
  };

  useEffect(() => {
    if (!isBrochureOpen) return;
    setBrochureZoom(1);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsBrochureOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isBrochureOpen]);

  return (
    <section
      id="basili-yayinlarimiz"
      className={`${
        mode === 'full' ? 'py-12 lg:py-20' : 'py-16 sm:py-24 border-b border-[#E7B0B3]/40'
      } bg-[#F2F0EC]`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-2">
              <BookOpen className="w-4 h-4" />
              <span>Editoryal Arşiv & Basılı Kaynaklar</span>
            </div>

            {mode === 'full' ? (
              <h1 className="font-display text-4xl sm:text-5xl text-[#7A1E2B] leading-tight">
                Basılı Yayınlarımız
              </h1>
            ) : (
              <h2 className="font-display text-3xl sm:text-4xl text-[#7A1E2B] leading-tight">
                Basılı Yayınlarımız
              </h2>
            )}

            <p className="text-sm sm:text-base text-[#241418]/80 mt-3 leading-relaxed">
              Bilgiyi dijital ekranların ötesine taşıyoruz. HIV hakkında doğru bilgiyi yaygınlaştırmak ve farkındalığı günlük hayatın bir parçası haline getirmek için basılı yayınlarımızı hazırladık.
            </p>
          </div>

          {mode === 'preview' && onOpenFullPage && (
            <button
              type="button"
              onClick={onOpenFullPage}
              className="self-start lg:self-end inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#7A1E2B] hover:text-[#C04A4A] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              <span>Tüm Yayınları İncele</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* 1. ARAMIZDA Dergi – Sayı 01 / 2027 (Realistic Paper Studio Mockup Showcase) */}
        <div className="bg-white rounded-3xl border border-[#E7B0B3]/70 shadow-sm overflow-hidden mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left: Studio Mockup Pedestal (Closed Front Cover + Open Two-Page Spread) */}
            <div className="lg:col-span-7 bg-[radial-gradient(circle_at_30%_25%,#F9F6F2_0%,#EFE9E2_55%,#E6D9D3_100%)] p-7 sm:p-11 lg:p-12 flex items-center justify-center relative min-h-[340px] sm:min-h-[430px] overflow-hidden">
              {/* Soft natural ambient floor shadows */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-8 left-[28%] -translate-x-1/2 w-[34%] h-8 bg-[#241418]/18 blur-2xl rounded-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-8 right-[24%] translate-x-1/2 w-[48%] h-8 bg-[#241418]/16 blur-2xl rounded-full"
              />

              <div className="relative z-10 w-full max-w-[660px] flex flex-col sm:flex-row items-center justify-center gap-7 sm:gap-5">
                {/* Closed Magazine Front Cover (ARAMIZDA_On_Kapak.png) */}
                {hasCover && (
                  <button
                    type="button"
                    onClick={() => openMagazineAt(0)}
                    aria-label={`${magazine.title} ön kapağını okuyucuda aç`}
                    className="group relative w-[188px] sm:w-[215px] aspect-[1272/1800] rounded-r-[4px] rounded-l-[2px] bg-[#FAF8F5] shadow-[16px_22px_38px_rgba(36,20,24,0.22),3px_0_0_#EAE2DA,5px_0_0_#DFD5CC,7px_0_0_#D5C9BE] overflow-hidden shrink-0 transform sm:-rotate-[2.5deg] hover:sm:-rotate-[1deg] hover:-translate-y-1 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1E2B]"
                  >
                    {/* Subtle spine crease & binding shading */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-3.5 bg-gradient-to-r from-[#241418]/22 via-[#241418]/6 to-transparent z-10"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-[5px] w-[1px] bg-white/35 z-10"
                    />
                    {/* Gentle matte paper sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/12 via-transparent to-[#241418]/5 z-10"
                    />
                    <img
                      src={magazine.coverImage}
                      alt={`${magazine.title} — Ön Kapak`}
                      className="w-full h-full object-contain block"
                    />
                  </button>
                )}

                {/* Open Two-Page Magazine Spread (Left: 04 HIV ve AIDS, Right: 05 Mit mi Gerçek mi) */}
                {hasSpreadPages && (
                  <button
                    type="button"
                    onClick={() => openMagazineAt(1)}
                    aria-label={`${magazine.title} iç sayfalarını okuyucuda aç`}
                    className="group relative flex w-full max-w-[330px] sm:max-w-[380px] rounded-[3px] bg-[#FAF8F5] shadow-[16px_24px_42px_rgba(36,20,24,0.20),0_3px_0_#ECE4DC,0_5px_0_#E1D7CE,0_7px_0_#D6CBC0] overflow-hidden transform sm:rotate-[1.2deg] hover:sm:rotate-[0deg] hover:-translate-y-1 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1E2B]"
                  >
                    {/* Left Page: ARAMIZDA_04_HIV_ve_AIDS.png */}
                    <div className="relative w-1/2 aspect-[1272/1800] overflow-hidden bg-[#FAF8F5]">
                      <img
                        src={magazine.leftSpreadImage}
                        alt="ARAMIZDA Dergi Sayfa 04 — HIV ve AIDS Arasındaki Fark"
                        className="w-full h-full object-contain block"
                      />
                      {/* Natural page curvature shade toward center fold */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-0 w-7 sm:w-9 bg-gradient-to-l from-[#241418]/24 via-[#241418]/8 to-transparent"
                      />
                    </div>

                    {/* Right Page: ARAMIZDA_05_Mit_mi_Gercek_mi.png */}
                    <div className="relative w-1/2 aspect-[1272/1800] overflow-hidden bg-[#FAF8F5]">
                      <img
                        src={magazine.rightSpreadImage}
                        alt="ARAMIZDA Dergi Sayfa 05 — Mit Mi, Gerçek Mi?"
                        className="w-full h-full object-contain block"
                      />
                      {/* Natural page curvature shade from center fold */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-7 sm:w-9 bg-gradient-to-r from-[#241418]/22 via-[#241418]/7 to-transparent"
                      />
                    </div>

                    {/* Subtle center fold seam */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-[#241418]/25 z-10"
                    />
                    {/* Soft studio paper light highlight */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#241418]/4 via-transparent to-white/10 z-10"
                    />
                  </button>
                )}
              </div>
            </div>

            {/* Right: Editorial Copy & Actions */}
            <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-2">
                <span>Dijital & Basılı Dergi</span>
                <span aria-hidden="true" className="text-[#241418]/30">·</span>
                <span className="text-[#7A1E2B]">Sayı 01 / 2027</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] leading-tight">
                {magazine.title}
              </h3>

              <p className="font-heading font-semibold text-base sm:text-lg text-[#C04A4A] mt-1 mb-4">
                {magazine.subtitle}
              </p>

              <p className="text-sm sm:text-base text-[#241418]/80 leading-relaxed mb-7">
                {magazine.description}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openMagazineAt(0)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Dergiyi Oku</span>
                </button>

                {hasRealPdf && (
                  <a
                    href={magazine.pdfUrl}
                    download={magazine.pdfFileName}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F6E9E9] hover:bg-[#E7B0B3]/70 border border-[#E7B0B3] text-[#7A1E2B] text-sm font-semibold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>PDF Olarak İndir</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 2. ARAMIZDA Broşür (Hidden automatically if real brochure file does not exist) */}
        {hasBrochureImage && (
          <div className="bg-white rounded-3xl border border-[#E7B0B3]/70 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 bg-[radial-gradient(circle_at_30%_30%,#F8F3F0_0%,#EDE4DF_100%)] p-6 sm:p-8 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setIsBrochureOpen(true)}
                  aria-label={`${brochure.title} tasarımını büyük incele`}
                  className="group relative w-full rounded-2xl overflow-hidden shadow-[0_18px_40px_rgba(36,20,24,0.16)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1E2B]"
                >
                  <img
                    src={brochure.image}
                    alt={`${brochure.title} — Üç katlamalı A4 broşür tasarımı`}
                    className="w-full h-auto aspect-[3/2] object-cover block group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </button>
              </div>

              <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-2">
                  Basılı Bilgilendirme Rehberi · Üç Katlamalı A4
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] mb-3">
                  {brochure.title}
                </h3>
                <p className="text-sm sm:text-base text-[#241418]/80 leading-relaxed max-w-xl mb-7">
                  {brochure.description}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsBrochureOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm"
                  >
                    <Maximize2 className="w-4 h-4" />
                    <span>Broşürü İncele</span>
                  </button>

                  <a
                    href={brochure.image}
                    download={brochure.downloadFileName}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F6E9E9] hover:bg-[#E7B0B3]/70 border border-[#E7B0B3] text-[#7A1E2B] text-sm font-semibold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Broşürü İndir</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Digital Magazine Reader */}
      <PdfMagazineViewer
        isOpen={isViewerOpen}
        onClose={() => setIsViewerOpen(false)}
        title={magazine.title}
        pdfUrl={magazine.pdfUrl}
        pageCount={magazine.pageCount}
        fileName={magazine.pdfFileName}
        pages={magazine.previewPages}
        initialSlideIndex={initialReaderSlide}
      />

      {/* Fullscreen Brochure Lightbox Viewer */}
      {isBrochureOpen && hasBrochureImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={brochure.title}
          className="fixed inset-0 z-50 bg-[#1B0F13]/95 backdrop-blur-md flex flex-col font-['Montserrat',sans-serif]"
        >
          <header className="bg-[#241418]/95 border-b border-white/10 px-4 sm:px-6 py-3 flex items-center justify-between gap-3 shrink-0">
            <h2 className="font-bold text-xs sm:text-sm text-[#F2F0EC] truncate">
              {brochure.title} · Üç Katlamalı A4
            </h2>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-white/10 border border-white/10 rounded-lg p-0.5 text-[#F2F0EC]">
                <button
                  type="button"
                  onClick={() =>
                    setBrochureZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))
                  }
                  disabled={brochureZoom <= 0.75}
                  className="p-1.5 rounded hover:bg-white/15 disabled:opacity-35 cursor-pointer"
                  aria-label="Uzaklaştır"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="px-1.5 text-[11px] font-mono tabular-nums min-w-[42px] text-center">
                  {Math.round(brochureZoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setBrochureZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))
                  }
                  disabled={brochureZoom >= 2.25}
                  className="p-1.5 rounded hover:bg-white/15 disabled:opacity-35 cursor-pointer"
                  aria-label="Yakınlaştır"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                {brochureZoom !== 1 && (
                  <button
                    type="button"
                    onClick={() => setBrochureZoom(1)}
                    className="p-1.5 rounded hover:bg-white/15 cursor-pointer"
                    aria-label="Sıfırla"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <a
                href={brochure.image}
                download={brochure.downloadFileName}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs font-semibold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Broşürü İndir</span>
              </a>

              <button
                type="button"
                onClick={() => setIsBrochureOpen(false)}
                className="p-2 rounded-lg bg-white/10 hover:bg-[#C04A4A] text-[#F2F0EC] border border-white/10 cursor-pointer"
                aria-label="Kapat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </header>

          <div className="flex-1 overflow-auto flex items-center justify-center p-4 sm:p-8">
            <img
              src={brochure.image}
              alt={`${brochure.title} — Üç katlamalı A4 broşür tasarımı`}
              style={{ transform: `scale(${brochureZoom})`, transformOrigin: 'center center' }}
              className="max-w-full max-h-[82vh] w-auto h-auto rounded-2xl shadow-2xl transition-transform duration-200 ease-out"
            />
          </div>
        </div>
      )}
    </section>
  );
};

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

export interface MagazinePageAsset {
  pageNumber: number;
  label: string;
  src: string;
  alt: string;
}

interface PdfMagazineViewerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  pdfUrl: string;
  pageCount: number;
  fileName: string;
  pages?: MagazinePageAsset[];
  initialSlideIndex?: number;
}

interface SpreadSlide {
  kind: 'single' | 'spread';
  pages: MagazinePageAsset[];
  label: string;
  shortLabel: string;
}

export const PdfMagazineViewer: React.FC<PdfMagazineViewerProps> = ({
  isOpen,
  onClose,
  title,
  pdfUrl,
  pageCount,
  fileName,
  pages = [],
  initialSlideIndex = 0,
}) => {
  const hasRealPdf = Boolean(pdfUrl && pdfUrl.trim().length > 0);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [slideIndex, setSlideIndex] = useState(initialSlideIndex);
  const [currentPdfPage, setCurrentPdfPage] = useState(1);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const isPointerDragging = useRef(false);

  // Build authentic magazine spreads on desktop (cover solo, paired facing pages, back cover solo)
  // and single-page slides on mobile.
  const slides = useMemo<SpreadSlide[]>(() => {
    if (pages.length === 0) return [];
    const sorted = [...pages].sort((a, b) => a.pageNumber - b.pageNumber);

    if (isMobile) {
      return sorted.map((p) => ({
        kind: 'single',
        pages: [p],
        label:
          p.pageNumber === 1
            ? 'Ön Kapak'
            : p.pageNumber === pageCount
              ? 'Arka Kapak'
              : `Sayfa ${String(p.pageNumber).padStart(2, '0')}`,
        shortLabel:
          p.pageNumber === 1
            ? 'Kapak'
            : p.pageNumber === pageCount
              ? 'Arka'
              : String(p.pageNumber).padStart(2, '0'),
      }));
    }

    const result: SpreadSlide[] = [];
    let i = 0;

    // Front cover solo if page 1 exists
    if (sorted[0]?.pageNumber === 1) {
      result.push({
        kind: 'single',
        pages: [sorted[0]],
        label: 'Ön Kapak (Sayfa 01)',
        shortLabel: 'Kapak',
      });
      i = 1;
    }

    while (i < sorted.length) {
      const current = sorted[i];
      const next = sorted[i + 1];

      // Pair facing consecutive pages (e.g. 2-3, 4-5, 6-7, 8-9, 12-13)
      if (next && next.pageNumber === current.pageNumber + 1 && current.pageNumber % 2 === 0) {
        const range = `${String(current.pageNumber).padStart(2, '0')}–${String(next.pageNumber).padStart(2, '0')}`;
        result.push({
          kind: 'spread',
          pages: [current, next],
          label: `Sayfa ${range}`,
          shortLabel: range,
        });
        i += 2;
      } else {
        result.push({
          kind: 'single',
          pages: [current],
          label:
            current.pageNumber === pageCount
              ? `Arka Kapak (Sayfa ${current.pageNumber})`
              : `Sayfa ${String(current.pageNumber).padStart(2, '0')}`,
          shortLabel:
            current.pageNumber === pageCount
              ? 'Arka'
              : String(current.pageNumber).padStart(2, '0'),
        });
        i += 1;
      }
    }

    return result;
  }, [pages, isMobile, pageCount]);

  // Listen to viewport width to switch smoothly between spread (desktop) and single (mobile)
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Reset state on open
  useEffect(() => {
    if (!isOpen) return;
    setCurrentPdfPage(1);
    setSlideIndex(Math.min(initialSlideIndex, Math.max(0, slides.length - 1)));
    setZoom(1);
    setFlipDirection(null);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, initialSlideIndex, slides.length]);

  const totalSteps = hasRealPdf ? pageCount : slides.length;
  const activeStep = hasRealPdf ? currentPdfPage - 1 : slideIndex;

  const goPrev = () => {
    if (hasRealPdf) {
      setCurrentPdfPage((p) => Math.max(1, p - 1));
    } else if (slideIndex > 0) {
      setFlipDirection('prev');
      setSlideIndex((i) => Math.max(0, i - 1));
    }
  };

  const goNext = () => {
    if (hasRealPdf) {
      setCurrentPdfPage((p) => Math.min(pageCount, p + 1));
    } else if (slideIndex < slides.length - 1) {
      setFlipDirection('next');
      setSlideIndex((i) => Math.min(slides.length - 1, i + 1));
    }
  };

  // Clear animation flag after transition completes
  useEffect(() => {
    if (!flipDirection) return;
    const t = window.setTimeout(() => setFlipDirection(null), 460);
    return () => window.clearTimeout(t);
  }, [flipDirection, slideIndex]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))));
      if (e.key === '-') setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  // Fullscreen sync
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  if (!isOpen || (!hasRealPdf && slides.length === 0)) return null;

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen API unavailable in restricted iframe
    }
  };

  const goToSlide = (targetIdx: number) => {
    if (targetIdx === slideIndex || targetIdx < 0 || targetIdx >= slides.length) return;
    setFlipDirection(targetIdx > slideIndex ? 'next' : 'prev');
    setSlideIndex(targetIdx);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (hasRealPdf || zoom > 1.05) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    swipeStartX.current = e.clientX;
    isPointerDragging.current = true;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isPointerDragging.current || swipeStartX.current === null || zoom > 1.05) {
      isPointerDragging.current = false;
      swipeStartX.current = null;
      return;
    }
    const delta = e.clientX - swipeStartX.current;
    isPointerDragging.current = false;
    swipeStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const handlePointerCancel = () => {
    isPointerDragging.current = false;
    swipeStartX.current = null;
  };

  const activeSlide = !hasRealPdf ? slides[slideIndex] ?? slides[0] : null;
  const pageIndicatorText = hasRealPdf
    ? `Sayfa ${currentPdfPage} / ${pageCount}`
    : `${activeSlide?.label ?? ''} · (${slideIndex + 1}/${slides.length})`;

  const pagedPdfSrc = hasRealPdf ? `${pdfUrl}#page=${currentPdfPage}&toolbar=1&view=FitH` : '';

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-[#1B0F13]/95 backdrop-blur-md flex flex-col font-['Montserrat',sans-serif]"
    >
      {/* Inline Keyframes for smooth 3D magazine flip */}
      <style>{`
        @keyframes aramizdaFlipNext {
          0% { transform: perspective(1800px) rotateY(14deg) scale(0.985); opacity: 0.72; }
          100% { transform: perspective(1800px) rotateY(0deg) scale(1); opacity: 1; }
        }
        @keyframes aramizdaFlipPrev {
          0% { transform: perspective(1800px) rotateY(-14deg) scale(0.985); opacity: 0.72; }
          100% { transform: perspective(1800px) rotateY(0deg) scale(1); opacity: 1; }
        }
        .aramizda-flip-next { animation: aramizdaFlipNext 0.44s cubic-bezier(0.22, 1, 0.36, 1) both; transform-origin: left center; }
        .aramizda-flip-prev { animation: aramizdaFlipPrev 0.44s cubic-bezier(0.22, 1, 0.36, 1) both; transform-origin: right center; }
      `}</style>

      {/* Top Editorial Toolbar */}
      <header className="bg-[#241418]/95 border-b border-white/10 px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[#7A1E2B] text-[#F2F0EC] flex items-center justify-center shrink-0">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="font-bold text-xs sm:text-sm text-[#F2F0EC] truncate">
              {title}
            </h2>
            <p className="text-[11px] text-[#E7B0B3] truncate tabular-nums">
              {pageIndicatorText}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Zoom Controls (image reader mode) */}
          {!hasRealPdf && (
            <div className="hidden sm:flex items-center gap-1 bg-white/10 border border-white/10 rounded-lg p-0.5 text-[#F2F0EC]">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
                disabled={zoom <= 0.75}
                className="p-1.5 rounded hover:bg-white/15 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                aria-label="Uzaklaştır"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="px-1.5 text-[11px] font-mono tabular-nums min-w-[42px] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
                disabled={zoom >= 2}
                className="p-1.5 rounded hover:bg-white/15 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                aria-label="Yakınlaştır"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              {zoom !== 1 && (
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  className="p-1.5 rounded hover:bg-white/15 cursor-pointer"
                  aria-label="Yakınlaştırmayı sıfırla"
                  title="Sıfırla"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          {/* Download real PDF only when present */}
          {hasRealPdf && (
            <a
              href={pdfUrl}
              download={fileName}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PDF Olarak İndir</span>
            </a>
          )}

          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#F2F0EC] border border-white/10 cursor-pointer transition-colors"
            aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
            title={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-white/10 hover:bg-[#C04A4A] text-[#F2F0EC] border border-white/10 cursor-pointer transition-colors"
            aria-label="Okuyucuyu kapat"
            title="Kapat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Reader Stage (Touch + Mouse Drag Swipe) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onPointerLeave={handlePointerCancel}
        className={`flex-1 relative overflow-auto flex items-center justify-center p-4 sm:p-8 select-none ${
          !hasRealPdf && zoom <= 1.05 ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
      >
        {hasRealPdf ? (
          <div className="w-full h-full max-w-6xl rounded-2xl overflow-hidden bg-white shadow-2xl border border-white/10">
            <iframe
              key={currentPdfPage}
              src={pagedPdfSrc}
              title={`${title} - Sayfa ${currentPdfPage}`}
              className="w-full h-full border-0 bg-white"
            />
          </div>
        ) : (
          activeSlide && (
            <div
              className="flex items-center justify-center transition-transform duration-200 ease-out"
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: 'center center',
              }}
            >
              <div
                key={`${activeSlide.kind}-${slideIndex}-${isMobile ? 'm' : 'd'}`}
                className={`relative flex items-stretch justify-center ${
                  flipDirection === 'next'
                    ? 'aramizda-flip-next'
                    : flipDirection === 'prev'
                      ? 'aramizda-flip-prev'
                      : ''
                }`}
              >
                {activeSlide.kind === 'spread' ? (
                  /* Realistic Open Two-Page Magazine Spread */
                  <div className="relative flex rounded-[4px] bg-[#FAF8F5] shadow-[0_28px_70px_rgba(0,0,0,0.65),0_2px_0_#EAE2DA,0_5px_0_#DFD5CC,0_8px_0_#D4C8BE] overflow-hidden">
                    {/* Left Page */}
                    <div className="relative w-[min(42vw,440px)] aspect-[1272/1800] overflow-hidden bg-[#FAF8F5]">
                      <img
                        src={activeSlide.pages[0].src}
                        alt={activeSlide.pages[0].alt}
                        draggable={false}
                        className="w-full h-full object-contain block"
                      />
                      {/* Natural page curvature shade toward center gutter */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-14 bg-gradient-to-l from-[#241418]/26 via-[#241418]/8 to-transparent"
                      />
                    </div>

                    {/* Right Page */}
                    <div className="relative w-[min(42vw,440px)] aspect-[1272/1800] overflow-hidden bg-[#FAF8F5]">
                      <img
                        src={activeSlide.pages[1].src}
                        alt={activeSlide.pages[1].alt}
                        draggable={false}
                        className="w-full h-full object-contain block"
                      />
                      {/* Natural page curvature shade from center gutter */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-14 bg-gradient-to-r from-[#241418]/24 via-[#241418]/7 to-transparent"
                      />
                    </div>

                    {/* Center Fold Crease Line */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#241418]/30 z-10"
                    />
                  </div>
                ) : (
                  /* Realistic Single Magazine Page (Cover / Mobile Page) */
                  <div className="relative w-[min(86vw,500px)] max-h-[76vh] aspect-[1272/1800] rounded-r-[5px] rounded-l-[2px] bg-[#FAF8F5] shadow-[0_28px_70px_rgba(0,0,0,0.65),4px_0_0_#EAE2DA,7px_0_0_#DED4CB,10px_0_0_#D2C6BC] overflow-hidden">
                    {/* Spine shading */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#241418]/22 via-[#241418]/6 to-transparent z-10"
                    />
                    <img
                      src={activeSlide.pages[0].src}
                      alt={activeSlide.pages[0].alt}
                      draggable={false}
                      className="w-full h-full object-contain block"
                    />
                  </div>
                )}
              </div>
            </div>
          )
        )}

        {/* Side Navigation Arrows (Desktop & Tablet) */}
        <button
          type="button"
          onClick={goPrev}
          disabled={activeStep <= 0}
          aria-label="Önceki sayfa"
          className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-white/12 hover:bg-[#7A1E2B] text-white border border-white/15 disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer transition-all absolute left-4 top-1/2 -translate-y-1/2 shadow-lg z-20"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={goNext}
          disabled={activeStep >= totalSteps - 1}
          aria-label="Sonraki sayfa"
          className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-white/12 hover:bg-[#7A1E2B] text-white border border-white/15 disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer transition-all absolute right-4 top-1/2 -translate-y-1/2 shadow-lg z-20"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Controls & Ordered Page Sequence Strip */}
      <footer className="bg-[#241418]/95 border-t border-white/10 px-3 sm:px-6 py-3 flex flex-col gap-2.5 shrink-0">
        {!hasRealPdf && slides.length > 1 && (
          <div className="flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
            {slides.map((s, idx) => {
              const isActive = idx === slideIndex;
              return (
                <button
                  key={`${s.shortLabel}-${idx}`}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`${s.label} sayfasına git`}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-[#7A1E2B] text-white border-[#C04A4A] shadow-sm'
                      : 'bg-white/8 text-[#F2F0EC]/75 border-white/10 hover:bg-white/16 hover:text-white'
                  }`}
                >
                  <img
                    src={s.pages[0].src}
                    alt=""
                    aria-hidden="true"
                    className="w-3.5 h-5 object-cover rounded-[2px] border border-white/20 shrink-0"
                  />
                  <span className="tabular-nums">{s.shortLabel}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={goPrev}
            disabled={activeStep <= 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-[#7A1E2B] disabled:opacity-30 text-[#F2F0EC] text-xs font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Önceki</span>
          </button>

          <span className="text-xs font-semibold text-[#F2F0EC] tabular-nums min-w-[140px] text-center">
            {pageIndicatorText}
          </span>

          <button
            type="button"
            onClick={goNext}
            disabled={activeStep >= totalSteps - 1}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-[#7A1E2B] disabled:opacity-30 text-[#F2F0EC] text-xs font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <span>Sonraki</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Compact Mobile Zoom Controls */}
          {!hasRealPdf && (
            <div className="flex sm:hidden items-center gap-1 bg-white/10 rounded-xl p-0.5 text-[#F2F0EC]">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
                disabled={zoom <= 0.75}
                className="p-1.5 rounded hover:bg-white/15 disabled:opacity-35"
                aria-label="Uzaklaştır"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="px-1 text-[11px] font-mono tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
                disabled={zoom >= 2}
                className="p-1.5 rounded hover:bg-white/15 disabled:opacity-35"
                aria-label="Yakınlaştır"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
};

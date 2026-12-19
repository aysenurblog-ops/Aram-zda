import React, { useEffect, useState, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Minimize2,
  X,
  BookOpen,
} from 'lucide-react';

interface PdfMagazineViewerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  pdfUrl: string;
  pageCount: number;
  fileName: string;
}

export const PdfMagazineViewer: React.FC<PdfMagazineViewerProps> = ({
  isOpen,
  onClose,
  title,
  pdfUrl,
  pageCount,
  fileName,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setCurrentPage(1);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setCurrentPage((p) => Math.min(pageCount, p + 1));
      if (e.key === 'ArrowLeft') setCurrentPage((p) => Math.max(1, p - 1));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, pageCount, onClose]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  if (!isOpen || !pdfUrl) return null;

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen API unavailable in restricted frames
    }
  };

  const pagedSrc = `${pdfUrl}#page=${currentPage}&toolbar=1&view=FitH`;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-[#241418]/90 backdrop-blur-sm flex flex-col p-3 sm:p-6"
    >
      {/* Top Toolbar */}
      <div className="bg-[#F2F0EC] rounded-t-2xl border-b border-[#E7B0B3]/70 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <BookOpen className="w-5 h-5 text-[#7A1E2B] shrink-0" />
          <h2 className="font-heading font-bold text-sm sm:text-base text-[#7A1E2B] truncate">
            {title}
          </h2>
          <span className="hidden sm:inline text-xs font-medium text-[#241418]/60">
            · Sayfa {currentPage} / {pageCount}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Page navigation */}
          <div className="flex items-center gap-1 bg-white border border-[#E7B0B3]/70 rounded-lg p-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage <= 1}
              className="p-1.5 rounded hover:bg-[#F6E9E9] disabled:opacity-35 text-[#7A1E2B] cursor-pointer disabled:cursor-not-allowed"
              aria-label="Önceki sayfa"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-mono tabular-nums text-[#241418]">
              {currentPage}/{pageCount}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(pageCount, p + 1))}
              disabled={currentPage >= pageCount}
              className="p-1.5 rounded hover:bg-[#F6E9E9] disabled:opacity-35 text-[#7A1E2B] cursor-pointer disabled:cursor-not-allowed"
              aria-label="Sonraki sayfa"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <a
            href={pdfUrl}
            download={fileName}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs font-semibold transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">PDF İndir</span>
          </a>

          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-lg bg-white border border-[#E7B0B3]/70 hover:bg-[#F6E9E9] text-[#7A1E2B] cursor-pointer"
            aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white border border-[#E7B0B3]/70 hover:bg-[#E7B0B3]/40 text-[#7A1E2B] cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* PDF Canvas Area */}
      <div className="flex-1 bg-[#241418] rounded-b-2xl overflow-hidden relative">
        <iframe
          key={currentPage}
          src={pagedSrc}
          title={`${title} - Sayfa ${currentPage}`}
          className="w-full h-full border-0 bg-white"
        />
      </div>
    </div>
  );
};

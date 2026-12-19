import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Download,
  FileText,
  Layers,
  Maximize2,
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
  const { magazine, brochure } = PUBLICATIONS;
  const hasRealPdf = Boolean(magazine.pdfUrl && magazine.pdfUrl.trim().length > 0);
  const hasCover = Boolean(magazine.coverImage && magazine.coverImage.trim().length > 0);
  const hasSpread = Boolean(magazine.spreadImage && magazine.spreadImage.trim().length > 0);
  const hasBrochureImage = Boolean(brochure.image && brochure.image.trim().length > 0);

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
              onClick={onOpenFullPage}
              className="self-start lg:self-end inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#7A1E2B] hover:text-[#C04A4A] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              <span>Tüm Yayınları İncele</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* 1. ARAMIZDA Dergi – Sayı 01 / 2027 (Studio Mockup Showcase) */}
        <div className="bg-white rounded-3xl border border-[#E7B0B3]/70 shadow-sm overflow-hidden mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left: Studio Mockup Pedestal (Closed + Open Magazine Spread) */}
            <div className="lg:col-span-7 bg-gradient-to-br from-[#F7F4F0] via-[#EFEAE4] to-[#E9DDD8] p-8 sm:p-12 lg:p-14 flex items-center justify-center relative min-h-[340px] sm:min-h-[420px]">
              {/* Soft natural floor shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 w-4/5 h-10 bg-[#241418]/12 blur-2xl rounded-full"
              />

              <div className="relative z-10 w-full max-w-2xl flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-5">
                {/* Closed Magazine Cover */}
                <div className="w-44 sm:w-52 aspect-[210/297] rounded-r-md rounded-l-[2px] bg-[#FAF8F5] shadow-[18px_20px_38px_rgba(36,20,24,0.18)] border border-[#E7B0B3]/70 relative overflow-hidden shrink-0 transform sm:-rotate-2">
                  {/* Spine shading */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-[#241418]/18 via-[#241418]/5 to-transparent z-10"
                  />
                  {hasCover ? (
                    <img
                      src={magazine.coverImage}
                      alt={`${magazine.title} — Kapak`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full p-5 flex flex-col justify-between text-center bg-gradient-to-b from-[#FAF8F5] to-[#F2E9E6]">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-[#C04A4A]">
                        Sayı 01 · 2027
                      </div>
                      <div className="space-y-2.5">
                        <div className="w-10 h-10 mx-auto rounded-xl bg-[#F6E9E9] border border-[#E7B0B3] flex items-center justify-center text-[#7A1E2B]">
                          <BookOpen className="w-5 h-5" />
                        </div>
                        <p className="text-xs font-bold text-[#7A1E2B] leading-snug">
                          Orijinal Kapak Alanı
                        </p>
                        <p className="text-[10px] text-[#241418]/60 leading-relaxed">
                          PDF 1. sayfa yüklendiğinde birebir burada gösterilecektir.
                        </p>
                      </div>
                      <div className="text-[9px] font-semibold text-[#241418]/45 uppercase tracking-wider">
                        {magazine.pageCount} Sayfa · PDF
                      </div>
                    </div>
                  )}
                </div>

                {/* Open Magazine Spread */}
                <div className="w-64 sm:w-80 aspect-[420/297] rounded-[3px] bg-[#FAF8F5] shadow-[16px_22px_40px_rgba(36,20,24,0.16)] border border-[#E7B0B3]/70 relative overflow-hidden transform sm:rotate-1">
                  {/* Center fold crease */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 bg-gradient-to-r from-transparent via-[#241418]/12 to-transparent z-10"
                  />
                  {hasSpread ? (
                    <img
                      src={magazine.spreadImage}
                      alt={`${magazine.title} — İç sayfalar`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full grid grid-cols-2">
                      <div className="p-4 flex flex-col justify-center items-center text-center border-r border-[#E7B0B3]/40 bg-[#FAF8F5]">
                        <Layers className="w-4 h-4 text-[#C04A4A] mb-2" />
                        <p className="text-[10px] font-semibold text-[#7A1E2B]">
                          Açık İç Sayfa
                        </p>
                        <p className="text-[9px] text-[#241418]/50 mt-1">
                          Orijinal PDF sayfası bekleniyor
                        </p>
                      </div>
                      <div className="p-4 flex flex-col justify-center items-center text-center bg-[#F7F3F0]">
                        <FileText className="w-4 h-4 text-[#7A1E2B] mb-2" />
                        <p className="text-[10px] font-semibold text-[#7A1E2B]">
                          {magazine.pageCount} Sayfalık Sayı
                        </p>
                        <p className="text-[9px] text-[#241418]/50 mt-1">
                          Değiştirilmeden eklenecektir
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Editorial Copy & Actions */}
            <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-2">
                <span>Dijital & Basılı Dergi</span>
                <span aria-hidden="true" className="text-[#241418]/30">·</span>
                <span className="text-[#7A1E2B]">{magazine.pageCount} Sayfa</span>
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

              {hasRealPdf ? (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setIsViewerOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm"
                  >
                    <Maximize2 className="w-4 h-4" />
                    <span>Dergiyi İncele</span>
                  </button>
                  <a
                    href={magazine.pdfUrl}
                    download={magazine.pdfFileName}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F6E9E9] hover:bg-[#E7B0B3]/60 text-[#7A1E2B] text-sm font-semibold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>PDF İndir</span>
                  </a>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-[#F6E9E9]/85 border border-[#E7B0B3] text-xs sm:text-sm text-[#241418]/80 leading-relaxed">
                  <p className="font-semibold text-[#7A1E2B] mb-1">
                    Orijinal PDF dosyası bekleniyor
                  </p>
                  <p className="text-xs text-[#241418]/70">
                    “{magazine.pdfFileName}” yüklendiğinde gerçek kapak/iç sayfa mockup’ı ve 16 sayfalık tam ekran PDF dergi okuyucusu burada aktif olacaktır.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 2. ARAMIZDA Broşür */}
        <div className="bg-white rounded-3xl border border-[#E7B0B3]/70 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-5 bg-[#F6E9E9]/70 p-8 sm:p-10 flex items-center justify-center min-h-[240px]">
              {hasBrochureImage ? (
                <img
                  src={brochure.image}
                  alt={brochure.title}
                  className="max-h-64 w-auto object-contain rounded-xl shadow-md"
                />
              ) : (
                <div className="w-full max-w-xs aspect-[4/3] rounded-2xl border border-dashed border-[#C04A4A]/50 bg-white/80 flex flex-col items-center justify-center p-6 text-center">
                  <FileText className="w-7 h-7 text-[#C04A4A] mb-2.5" />
                  <p className="text-xs font-bold text-[#7A1E2B]">
                    Broşür Görsel Alanı
                  </p>
                  <p className="text-[11px] text-[#241418]/60 mt-1 leading-relaxed">
                    Orijinal broşür görseli eklendiğinde bu alanda sergilenecektir.
                  </p>
                </div>
              )}
            </div>

            <div className="md:col-span-7 p-8 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-2">
                Basılı Bilgilendirme Rehberi
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] mb-3">
                {brochure.title}
              </h3>
              <p className="text-sm sm:text-base text-[#241418]/80 leading-relaxed max-w-xl">
                {brochure.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen 16-Page Digital PDF Viewer */}
      <PdfMagazineViewer
        isOpen={isViewerOpen}
        onClose={() => setIsViewerOpen(false)}
        title={magazine.title}
        pdfUrl={magazine.pdfUrl}
        pageCount={magazine.pageCount}
        fileName={magazine.pdfFileName}
      />
    </section>
  );
};

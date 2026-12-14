import React, { useState } from 'react';
import { X, Play, Pause, Volume2, Info, FileText, CheckCircle2 } from 'lucide-react';
import { ExpertInterview } from '../data/contentData';

interface VideoModalProps {
  interview: ExpertInterview | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ interview, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeTab, setActiveTab] = useState<'ozet' | 'transkript'>('ozet');

  if (!interview) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-[#F2F0EC] rounded-3xl w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E7B0B3]/60 relative flex flex-col">
        
        {/* Modal Top Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#E7B0B3]/50 bg-white/60 sticky top-0 z-10 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C04A4A] bg-[#E7B0B3]/30 px-2.5 py-1 rounded-md">
              {interview.categoryLabel}
            </span>
            {interview.isExample && (
              <span className="text-[11px] font-medium text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded border border-amber-300">
                Örnek içerik / Simülasyon
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#7A1E2B] hover:bg-[#E7B0B3]/40 rounded-full transition-colors cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Simulation Canvas */}
        <div className="relative aspect-video bg-neutral-900 overflow-hidden group">
          <img
            src={interview.coverImage}
            alt={interview.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[50%_20%] opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/30" />

          {/* Playing overlay simulation */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-16 h-16 rounded-full bg-[#7A1E2B]/90 hover:bg-[#C04A4A] text-white flex items-center justify-center shadow-xl transition-transform hover:scale-110 cursor-pointer mb-3"
              aria-label={isPlaying ? 'Durdur' : 'Oynat'}
            >
              {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 fill-current ml-1" />}
            </button>
            <p className="text-xs uppercase tracking-widest text-[#E7B0B3] font-medium">
              {isPlaying ? 'Video Oynatılıyor (Simülasyon)' : 'Video Duraklatıldı'}
            </p>
            <h3 className="font-heading font-bold text-lg sm:text-2xl mt-1 max-w-xl text-balance">
              {interview.interviewTitle}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 mt-1">
              {interview.name} · {interview.title}
            </p>
          </div>

          {/* Video bottom player bar */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent flex items-center justify-between text-xs text-white">
            <div className="flex items-center gap-3">
              {interview.duration && (
                <span className="font-mono tabular-nums">04:12 / {interview.duration}</span>
              )}
              <span className="text-[10px] bg-red-600 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">
                HD 1080p
              </span>
            </div>
            <div className="flex items-center gap-2 text-neutral-300">
              <Volume2 className="w-4 h-4" />
              <span className="text-[11px]">Türkçe Altyazı Açık</span>
            </div>
          </div>
        </div>

        {/* Tab Selection: Özet vs Transkript */}
        <div className="p-6 bg-white flex-1">
          <div className="flex items-center gap-3 border-b border-[#E7B0B3]/40 pb-3 mb-6">
            <button
              onClick={() => setActiveTab('ozet')}
              className={`text-xs sm:text-sm font-bold pb-2 transition-colors relative cursor-pointer ${
                activeTab === 'ozet' ? 'text-[#7A1E2B]' : 'text-[#241418]/60 hover:text-[#7A1E2B]'
              }`}
            >
              Röportaj Özeti & Önemli Noktalar
              {activeTab === 'ozet' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#7A1E2B]" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('transkript')}
              className={`text-xs sm:text-sm font-bold pb-2 transition-colors relative cursor-pointer ${
                activeTab === 'transkript' ? 'text-[#7A1E2B]' : 'text-[#241418]/60 hover:text-[#7A1E2B]'
              }`}
            >
              Transkript Metni
              {activeTab === 'transkript' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#7A1E2B]" />
              )}
            </button>
          </div>

          {activeTab === 'ozet' ? (
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-1">
                  Konuşma Özeti
                </h4>
                <p className="text-sm text-[#241418]/85 leading-relaxed">
                  {interview.summary}
                </p>
              </div>

              {interview.keyPoints && interview.keyPoints.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#7A1E2B] mb-3">
                    Öne Çıkan Bilimsel & Toplumsal Noktalar
                  </h4>
                  <div className="space-y-2.5">
                    {interview.keyPoints.map((point, index) => (
                      <div key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#241418]/80">
                        <CheckCircle2 className="w-4 h-4 text-[#C04A4A] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-4 rounded-xl bg-[#F6E9E9] border border-[#E7B0B3]/70 text-xs text-[#241418]/70">
                <span className="font-semibold text-[#7A1E2B]">Tıbbi Uyarı:</span> Bu röportaj bilgilendirme ve farkındalık amacıyla hazırlanmıştır. Bireysel sağlık durumunuz ve tedavi planınız için mutlaka bir Enfeksiyon Hastalıkları uzman hekimine başvurunuz.
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-[#F2F0EC] rounded-2xl border border-[#E7B0B3]/40">
                <p className="text-xs font-bold text-[#7A1E2B] mb-2 uppercase tracking-wider flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#C04A4A]" />
                  Transkript Kesiti
                </p>
                <blockquote className="text-xs sm:text-sm text-[#241418]/85 italic leading-relaxed whitespace-pre-line">
                  {interview.transcriptExcerpt
                    ? `"${interview.transcriptExcerpt}"`
                    : 'Transkript metni hazırlanmaktadır.'}
                </blockquote>
              </div>
              <p className="text-xs text-[#241418]/60">
                Tam metin transkripti işitme engelli bireylerin erişilebilirliği için hazırlanmıştır.
              </p>
            </div>
          )}

          {/* Doctor Bio Card */}
          <div className="mt-8 pt-6 border-t border-[#E7B0B3]/40 flex items-center gap-4">
            <img
              src={interview.coverImage}
              alt={interview.name}
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-full object-cover object-[50%_20%] border border-[#E7B0B3]"
            />
            <div>
              <p className="text-sm font-bold text-[#241418]">{interview.name}</p>
              <p className="text-xs text-[#C04A4A] font-medium">{interview.title}</p>
              {interview.institution && (
                <p className="text-xs text-[#241418]/60">{interview.institution}</p>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

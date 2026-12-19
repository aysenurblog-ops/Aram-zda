import React, { useState, useEffect } from 'react';
import { EXPERT_INTERVIEWS, ExpertInterview } from '../data/contentData';
import { Play, Clock, Sparkles, CheckCircle2, Search, ArrowRight, FileText, User } from 'lucide-react';
import { ExpertDetailPage } from './ExpertDetailPage';
import { WrittenInterviewPage } from './WrittenInterviewPage';

interface ExpertsPageProps {
  selectedExpertSlug?: string | null;
  onExpertSlugChange?: (slug: string | null) => void;
}

export const ExpertsPage: React.FC<ExpertsPageProps> = ({
  selectedExpertSlug,
  onExpertSlugChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeExpert, setActiveExpert] = useState<ExpertInterview | null>(() => {
    if (selectedExpertSlug) {
      return EXPERT_INTERVIEWS.find((e) => e.slug === selectedExpertSlug) || null;
    }
    return null;
  });

  const [writtenMode, setWrittenMode] = useState(false);

  useEffect(() => {
    if (selectedExpertSlug !== undefined) {
      if (selectedExpertSlug === null) {
        setActiveExpert(null);
      } else {
        const found = EXPERT_INTERVIEWS.find((e) => e.slug === selectedExpertSlug) || null;
        setActiveExpert(found);
      }
      setWrittenMode(false);
    }
  }, [selectedExpertSlug]);

  const handleOpenExpert = (expert: ExpertInterview) => {
    setActiveExpert(expert);
    setWrittenMode(false);
    onExpertSlugChange?.(expert.slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseExpert = () => {
    setActiveExpert(null);
    setWrittenMode(false);
    onExpertSlugChange?.(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeExpert) {
    const hasWrittenInterview = Boolean(
      activeExpert.writtenInterview && activeExpert.writtenInterview.questions.length > 0
    );

    if (
      activeExpert.format === 'written' ||
      activeExpert.id === 'exp-pelin-irkoren' ||
      (writtenMode && hasWrittenInterview)
    ) {
      return (
        <WrittenInterviewPage
          expert={activeExpert}
          onBack={handleCloseExpert}
          onSwitchToVideo={
            activeExpert.format !== 'written' &&
            activeExpert.id !== 'exp-pelin-irkoren' &&
            activeExpert.youtubeUrl
              ? () => {
                  setWrittenMode(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              : undefined
          }
        />
      );
    }
    return (
      <ExpertDetailPage
        expert={activeExpert}
        onBack={handleCloseExpert}
        onSelectExpert={handleOpenExpert}
        onOpenWrittenInterview={
          hasWrittenInterview
            ? () => {
                setWrittenMode(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            : undefined
        }
      />
    );
  }

  const categories = [
    { id: 'all', label: 'Tüm Konular' },
    { id: 'toplum-hiv', label: 'Toplum ve HIV' },
    { id: 'enfeksiyon', label: 'Enfeksiyon Hastalıkları' },
    { id: 'psikoloji', label: 'Psikoloji & Dayanışma' },
    { id: 'hukuk', label: 'Hukuk & Haklar' },
    { id: 'danismanlik', label: 'Korunma & PrEP/PEP' },
  ];

  const filteredInterviews = EXPERT_INTERVIEWS.filter((item) => {
    const matchesCat =
      selectedCategory === 'all' ||
      item.category === selectedCategory ||
      (selectedCategory === 'toplum-hiv' &&
        (item.categoryLabel === 'Toplum ve HIV' ||
          item.topicTags?.includes('Toplum ve HIV')));

    const q = searchQuery.toLowerCase();
    const matchesSearch =
      item.interviewTitle.toLowerCase().includes(q) ||
      item.name.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q);

    return matchesCat && matchesSearch;
  });

  return (
    <div className="py-10 lg:py-16 bg-[#F2F0EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7B0B3]/40 text-[#7A1E2B] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C04A4A]" />
            <span>Uzman Röportajları & Editoryal İçerikler</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl text-[#7A1E2B] leading-tight">
            Uzmanlarla Konuşuyoruz
          </h1>
          <p className="text-base sm:text-lg text-[#241418]/80 mt-3 leading-relaxed">
            Gerçekleştirilen uzman röportajları ile bilimsel kaynaklara dayalı editoryal bilgilendirme rehberlerini bir arada inceleyebilirsiniz.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#7A1E2B] text-white shadow-sm'
                    : 'bg-white text-[#241418]/70 hover:bg-[#E7B0B3]/30 border border-[#E7B0B3]/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 text-[#241418]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Röportaj veya uzman ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-[#E7B0B3]/60 text-xs sm:text-sm text-[#241418] placeholder-[#241418]/40 focus:outline-none focus:ring-2 focus:ring-[#7A1E2B]/30"
            />
          </div>

        </div>

        {/* Interview Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredInterviews.map((interview) => {
            const isWritten = interview.format === 'written';
            const isGuide = Boolean(interview.isEditorialGuide);
            const hasPlayableExampleVideo = !isGuide && interview.isExample;
            const hasRealYoutube = !isGuide && Boolean(interview.youtubeUrl && interview.youtubeUrl.trim().length > 0);
            const hasCover = Boolean(interview.coverImage && interview.coverImage.trim().length > 0);

            return (
              <article
                key={interview.id}
                onClick={() => handleOpenExpert(interview)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenExpert(interview);
                  }
                }}
                className="bg-white rounded-3xl overflow-hidden border border-[#E7B0B3]/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1E2B]"
              >
                {/* Cover Photo / Illustration Frame */}
                <div className="relative aspect-video overflow-hidden bg-[#F6E9E9] group/cover">
                  {hasCover ? (
                    <>
                      <img
                        src={interview.coverImage}
                        alt={isGuide ? interview.interviewTitle : `${interview.name} — ${interview.title}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${isGuide ? 'object-center' : 'object-[50%_20%]'} group-hover/cover:scale-105 transition-transform duration-700`}
                      />
                      {isGuide ? null : interview.id === 'exp-pelin-irkoren' ? (
                        <div className="absolute inset-0 bg-black/35 opacity-0 group-hover/cover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 ease-out pointer-events-none" />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/15" />
                      )}
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F6E9E9] via-[#F2E6E6] to-[#E7B0B3]/45">
                      <div className="w-14 h-14 rounded-2xl bg-white border border-[#E7B0B3] flex items-center justify-center text-[#7A1E2B] mb-2.5 shadow-2xs">
                        {isWritten ? <FileText className="w-6 h-6" /> : <User className="w-6 h-6" />}
                      </div>
                      <p className="text-xs font-bold text-[#7A1E2B]">
                        {isWritten ? 'Yazılı Röportaj' : 'Uzman Profili'}
                      </p>
                      <p className="text-[11px] text-[#241418]/60 mt-0.5">
                        Orijinal fotoğraf eklendiğinde burada görüntülenecektir.
                      </p>
                    </div>
                  )}

                  {/* Format Badge (Real interviews only — keep illustrations unobstructed) */}
                  {!isGuide && !interview.isExample && (
                    <div
                      className={`absolute top-4 left-4 text-[11px] font-bold px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-sm ${
                        isWritten
                          ? 'bg-[#F08A5D] text-white'
                          : 'bg-[#7A1E2B] text-white'
                      }`}
                    >
                      {isWritten ? <FileText className="w-3.5 h-3.5" /> : <Play className="w-3 h-3 fill-current" />}
                      <span>
                        {isWritten
                          ? 'Yazılı Röportaj'
                          : interview.writtenInterview?.questions.length
                            ? 'Video ve Yazılı Röportaj'
                            : 'Video Röportaj'}
                      </span>
                    </div>
                  )}

                  {/* Duration Badge (only for real interviews with duration) */}
                  {!isGuide && interview.duration && (
                    <div className="absolute top-4 right-4 bg-black/75 backdrop-blur-sm text-white text-xs font-mono px-2.5 py-1 rounded-md flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#F08A5D]" />
                      <span>{interview.duration}</span>
                    </div>
                  )}

                  {/* Play indicator only when video is actually present */}
                  {!isWritten && !isGuide && (hasPlayableExampleVideo || hasRealYoutube) && (
                    <div
                      aria-hidden="true"
                      className={
                        interview.id === 'exp-pelin-irkoren'
                          ? 'absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#7A1E2B] text-white flex items-center justify-center shadow-2xl opacity-0 scale-95 group-hover/cover:opacity-100 group-hover/cover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 transition-all duration-300 ease-out pointer-events-none'
                          : 'absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#7A1E2B] text-white flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-[#C04A4A] transition-all'
                      }
                    >
                      <Play className="w-6 h-6 fill-current ml-1" />
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#C04A4A] mb-2">
                      <span>{interview.categoryLabel}</span>
                      {interview.contentType && (
                        <>
                          <span aria-hidden="true" className="text-[#241418]/30">·</span>
                          <span className="text-[#7A1E2B]">{interview.contentType}</span>
                        </>
                      )}
                    </div>

                    <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#241418] group-hover:text-[#7A1E2B] transition-colors leading-snug mb-3">
                      {interview.interviewTitle}
                    </h2>

                    <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed mb-5">
                      {interview.summary}
                    </p>

                    {/* Key Takeaways */}
                    {interview.keyPoints && interview.keyPoints.length > 0 && (
                      <div className="space-y-1.5 mb-6">
                        {interview.keyPoints.slice(0, 2).map((point, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-[#241418]/85">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C04A4A] shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{point}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Expert Info / Editorial Guide Attribution & Detail Link */}
                  <div className="pt-5 border-t border-[#E7B0B3]/40 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      {isGuide ? (
                        <div className="w-10 h-10 rounded-xl bg-[#F6E9E9] border border-[#E7B0B3] flex items-center justify-center text-[#7A1E2B] shrink-0">
                          <FileText className="w-4 h-4" />
                        </div>
                      ) : hasCover ? (
                        <img
                          src={interview.coverImage}
                          alt={interview.name}
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 rounded-full object-cover object-top border border-[#E7B0B3] shrink-0"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-full bg-[#F6E9E9] border border-[#E7B0B3] flex items-center justify-center text-[#7A1E2B] shrink-0">
                          <User className="w-5 h-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#7A1E2B] truncate">
                          {isGuide ? 'ARAMIZDA Editoryal Ekip' : interview.name}
                        </p>
                        <p className="text-[11px] text-[#241418]/65 truncate">
                          {isGuide ? 'Editoryal Bilgilendirme Rehberi' : interview.title}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isWritten
                          ? 'bg-[#C04A4A] group-hover:bg-[#7A1E2B]'
                          : 'bg-[#7A1E2B] group-hover:bg-[#C04A4A]'
                      }`}
                    >
                      <span>{isGuide ? 'Rehberi Oku' : isWritten ? 'Röportajın Tamamını Oku' : 'Röportaj ve İçerikleri İncele'}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredInterviews.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#E7B0B3]/50">
            <p className="text-sm text-[#241418]/70">Aradığın kriterlere uygun uzman röportajı bulunamadı.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="mt-3 text-xs font-bold text-[#7A1E2B] underline cursor-pointer"
            >
              Filtreleri Temizle
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

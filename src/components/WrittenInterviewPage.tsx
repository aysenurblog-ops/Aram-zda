import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  List,
  MessageCircle,
  Play,
  Share2,
} from 'lucide-react';
import { ExpertInterview, SOCIAL_LINKS } from '../data/contentData';

interface WrittenInterviewPageProps {
  expert: ExpertInterview;
  onBack: () => void;
  onSwitchToVideo?: () => void;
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

export const WrittenInterviewPage: React.FC<WrittenInterviewPageProps> = ({
  expert,
  onBack,
  onSwitchToVideo,
}) => {
  const [readProgress, setReadProgress] = useState(0);
  const [activeQuestion, setActiveQuestion] = useState<number>(1);
  const [copiedLink, setCopiedLink] = useState(false);

  const questions = expert.writtenInterview?.questions ?? [];
  const closingQuote = expert.writtenInterview?.closingQuote;
  const draftNotice = expert.writtenInterview?.draftNotice;
  const hasSections = useMemo(
    () => questions.some((q) => Boolean(q.sectionTitle)),
    [questions]
  );

  // Group questions into ordered sections if sectionTitle is defined
  const groupedSections = useMemo(() => {
    if (!hasSections) {
      return [{ title: null as string | null, items: questions }];
    }
    const groups: { title: string | null; items: typeof questions }[] = [];
    for (const q of questions) {
      const t = q.sectionTitle || null;
      const last = groups[groups.length - 1];
      if (!last || last.title !== t) {
        groups.push({ title: t, items: [q] });
      } else {
        last.items.push(q);
      }
    }
    return groups;
  }, [hasSections, questions]);

  // Compute exact reading time from full text (Turkish editorial avg: ~180 words/min)
  const { wordCount, readingMinutes } = useMemo(() => {
    const allTextParts = [
      expert.interviewTitle,
      expert.summary,
      ...questions.flatMap((q) => [q.question, q.answer]),
      closingQuote ?? '',
    ];
    const words = allTextParts
      .join(' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    return {
      wordCount: words,
      readingMinutes: Math.max(1, Math.round(words / 180)),
    };
  }, [expert, questions, closingQuote]);

  // Dynamic SEO & OG tags
  useEffect(() => {
    const defaultTitle = 'ARAMIZDA — Bazı şeyler aramızda kalmamalı';
    const defaultDesc =
      'ARAMIZDA; HIV, CYBE ve cinsel sağlık hakkında doğru bilgiye erişim, mitler ve gerçekler, uzman görüşleri ve toplumsal farkındalık platformudur.';

    const targetTitle = expert.seo?.title || `${expert.name}: ${expert.interviewTitle} | ARAMIZDA`;
    const targetDesc = expert.seo?.description || expert.summary;

    document.title = targetTitle;
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', targetDesc);
    setMeta('meta[property="og:title"]', expert.seo?.ogTitle || targetTitle);
    setMeta('meta[property="og:description"]', expert.seo?.ogDescription || targetDesc);

    return () => {
      document.title = defaultTitle;
      setMeta('meta[name="description"]', defaultDesc);
      setMeta('meta[property="og:title"]', defaultTitle);
      setMeta('meta[property="og:description"]', defaultDesc);
    };
  }, [expert]);

  // Reading progress bar + active TOC question tracking
  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setReadProgress(progress);

      let current = 1;
      for (const q of questions) {
        const el = document.getElementById(`roportaj-soru-${q.questionNumber}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = q.questionNumber;
          }
        }
      }
      setActiveQuestion(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [questions]);

  const scrollToQuestion = (num: number) => {
    const el = document.getElementById(`roportaj-soru-${num}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/?uzman=${encodeURIComponent(expert.slug)}`
      : `/?uzman=${encodeURIComponent(expert.slug)}`;

  const shareText = `${expert.name} — ${expert.interviewTitle} | ARAMIZDA`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`;
  const xShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2400);
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: expert.interviewTitle,
        text: expert.summary,
        url: shareUrl,
      });
    } catch {
      // cancelled
    }
  };

  // Track which pull quote is odd/even for alternating bordo & pastel pembe editorial blocks
  let pullQuoteCounter = 0;

  return (
    <div className="bg-[#F2F0EC] text-[#241418] font-['Montserrat',sans-serif] min-h-screen">
      {/* Fixed Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#E7B0B3]/40 z-50"
      >
        <div
          className="h-full bg-gradient-to-r from-[#7A1E2B] via-[#C04A4A] to-[#F08A5D] transition-[width] duration-100 ease-out"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Magazine Top Navigation Row */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#7A1E2B] hover:text-[#C04A4A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Uzmanlarla Konuşuyoruz’a Dön</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          {onSwitchToVideo && (
            <button
              type="button"
              onClick={onSwitchToVideo}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Röportajı İzle</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#E7B0B3]/80 hover:border-[#7A1E2B] text-xs font-semibold text-[#7A1E2B] transition-colors cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                <span className="text-emerald-800">Bağlantı kopyalandı</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#C04A4A]" />
                <span>Bağlantıyı Kopyala</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Editorial Hero — Balanced Side-by-Side Desktop, Clean Stack Mobile */}
      <header className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 border-b border-[#E7B0B3]/70">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text Column */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest mb-4">
              <span className="text-[#7A1E2B]">Uzmanlarla Konuşuyoruz</span>
              <span className="text-[#C04A4A]">·</span>
              <span className="text-[#C04A4A]">Yazılı Röportaj</span>
            </div>

            <h1 className="font-extrabold text-3xl sm:text-5xl lg:text-[50px] text-[#7A1E2B] leading-[1.08] tracking-tight text-balance mb-6">
              {expert.interviewTitle}
            </h1>

            <p className="text-base sm:text-lg text-[#241418]/85 leading-[1.7] font-medium mb-7 max-w-[60ch]">
              {expert.summary}
            </p>

            {/* Guest Info & Real Calculated Reading Time */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 py-4 border-y border-[#E7B0B3]/70 text-xs sm:text-sm mb-6">
              <div>
                <span className="font-bold text-[#241418]">{expert.name}</span>
                <span className="mx-2 text-[#C04A4A]">·</span>
                <span className="font-semibold text-[#7A1E2B]">{expert.title}</span>
              </div>
              <span className="hidden sm:inline text-[#E7B0B3]">|</span>
              <div className="inline-flex items-center gap-1.5 text-[#241418]/70 font-medium">
                <Clock className="w-4 h-4 text-[#C04A4A]" />
                <span>Yaklaşık {readingMinutes} dakika okuma ({wordCount} kelime)</span>
              </div>
            </div>

            {draftNotice && (
              <p className="text-xs font-medium text-[#7A1E2B] bg-[#F6E9E9] border border-[#E7B0B3] rounded-xl px-4 py-2.5 mb-6 inline-block">
                {draftNotice}
              </p>
            )}

            {/* Share Row */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E7B0B3]/80 hover:border-[#7A1E2B] text-xs font-semibold text-[#241418] hover:text-[#7A1E2B] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#C04A4A]" />
                <span>WhatsApp’ta Paylaş</span>
              </a>
              <a
                href={xShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E7B0B3]/80 hover:border-[#7A1E2B] text-xs font-semibold text-[#241418] hover:text-[#7A1E2B] transition-colors"
              >
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C04A4A]" />
                <span>X’te Paylaş</span>
              </a>
              {canNativeShare && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Paylaş</span>
                </button>
              )}
            </div>
          </div>

          {/* Original Portrait Column */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <figure className="relative">
              <div className="aspect-[4/3] w-full rounded-3xl overflow-hidden bg-[#F6E9E9] shadow-lg border border-[#E7B0B3]/80">
                <img
                  src={expert.coverImage}
                  alt={`${expert.name} — ${expert.title}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_20%]"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#241418]/65 flex items-center justify-between px-1">
                <span className="font-semibold text-[#7A1E2B]">{expert.name}</span>
                <span>{expert.title}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </header>

      {/* Main Digital Magazine Reading Layout: Sidebar TOC on Desktop + Flowing Article */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Clickable Table of Contents (9 Questions) */}
          <aside
            aria-label="Röportaj İçindekiler"
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <div className="pb-6 border-b border-[#E7B0B3]/70 lg:border-b-0 lg:border-r lg:pr-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C04A4A] mb-4">
                <List className="w-4 h-4" />
                <span>İçindekiler · {questions.length} Soru</span>
              </div>
              <nav className="max-h-[70vh] overflow-y-auto pr-1">
                {groupedSections.map((group, gIdx) => (
                  <div key={group.title ?? gIdx} className={gIdx > 0 ? 'mt-5 pt-4 border-t border-[#E7B0B3]/50' : ''}>
                    {group.title && (
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#7A1E2B] mb-2.5">
                        {group.title}
                      </p>
                    )}
                    <ol className="space-y-2">
                      {group.items.map((q) => {
                        const isActive = activeQuestion === q.questionNumber;
                        return (
                          <li key={q.questionNumber}>
                            <button
                              type="button"
                              onClick={() => scrollToQuestion(q.questionNumber)}
                              className={`w-full text-left flex items-start gap-2.5 py-1 transition-colors cursor-pointer group ${
                                isActive
                                  ? 'text-[#7A1E2B] font-bold'
                                  : 'text-[#241418]/65 hover:text-[#7A1E2B] font-medium'
                              }`}
                            >
                              <span
                                className={`text-xs font-bold tabular-nums shrink-0 mt-0.5 ${
                                  isActive ? 'text-[#C04A4A]' : 'text-[#241418]/40 group-hover:text-[#C04A4A]'
                                }`}
                              >
                                {String(q.questionNumber).padStart(2, '0')}
                              </span>
                              <span className="text-[12.5px] leading-snug line-clamp-2">
                                {q.question}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                ))}
              </nav>
            </div>
          </aside>

          {/* Flowing Editorial Q&A Column (No Continuous Boxes) */}
          <article className="lg:col-span-8 max-w-[68ch]">
            <div className="space-y-14 sm:space-y-16">
              {groupedSections.map((group, gIdx) => (
                <div key={group.title ?? gIdx} className="space-y-12 sm:space-y-14">
                  {group.title && (
                    <div className={`${gIdx > 0 ? 'pt-6' : ''} pb-4 border-b-2 border-[#7A1E2B]`}>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#C04A4A] mb-1">
                        {group.items.length === 1 && group.title.includes('Kapanış')
                          ? 'Özel Bölüm'
                          : `${gIdx + 1}. Bölüm`}
                      </p>
                      <h2 className="font-extrabold text-2xl sm:text-3xl text-[#7A1E2B] leading-tight">
                        {group.title}
                      </h2>
                    </div>
                  )}

                  {group.items.map((qa) => {
                    const paragraphs = qa.answer
                      .split(/\n\s*\n/)
                      .map((p) => p.trim())
                      .filter(Boolean);

                    const showPullQuote = Boolean(qa.pullQuote);
                    const isBurgundyQuote = showPullQuote ? pullQuoteCounter++ % 2 === 0 : false;

                    return (
                      <section
                        key={qa.questionNumber}
                        id={`roportaj-soru-${qa.questionNumber}`}
                        className="scroll-mt-28 pb-10 sm:pb-12 border-b border-[#E7B0B3]/55 last:border-b-0 last:pb-0"
                      >
                        {/* Prominent Burgundy Question Heading */}
                        <div className="mb-5">
                          <p className="text-xs font-bold uppercase tracking-widest text-[#C04A4A] mb-2 tabular-nums">
                            Soru {String(qa.questionNumber).padStart(2, '0')} / {String(questions.length).padStart(2, '0')}
                          </p>
                          <h3 className="font-bold text-xl sm:text-2xl lg:text-[25px] text-[#7A1E2B] leading-[1.3]">
                            {qa.question}
                          </h3>
                        </div>

                        {/* Verbatim Answer Paragraphs (All Open & Readable) */}
                        <div className="space-y-5 text-[16px] sm:text-[17.5px] text-[#241418]/90 leading-[1.88] font-normal">
                          {paragraphs.map((paragraph, pIdx) => (
                            <p key={pIdx}>{paragraph}</p>
                          ))}
                        </div>

                        {/* Typographic Editorial Pull Quote */}
                        {showPullQuote && qa.pullQuote && (
                          <blockquote
                            className={`mt-10 sm:mt-12 rounded-3xl px-7 py-9 sm:px-10 sm:py-11 relative overflow-hidden ${
                              isBurgundyQuote
                                ? 'bg-[#7A1E2B] text-[#F2F0EC]'
                                : 'bg-[#F6E9E9] text-[#7A1E2B] border border-[#E7B0B3]'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`block font-serif text-6xl sm:text-7xl leading-none -mb-5 select-none ${
                                isBurgundyQuote ? 'text-[#F08A5D]/80' : 'text-[#C04A4A]/50'
                              }`}
                            >
                              “
                            </span>
                            <p className="font-bold text-xl sm:text-2xl lg:text-[25px] leading-[1.38] text-balance relative z-10">
                              {qa.pullQuote}
                            </p>
                            <footer
                              className={`mt-5 text-xs sm:text-sm font-semibold tracking-wide uppercase ${
                                isBurgundyQuote ? 'text-[#E7B0B3]' : 'text-[#C04A4A]'
                              }`}
                            >
                              — {expert.name}
                            </footer>
                          </blockquote>
                        )}
                      </section>
                    );
                  })}
                </div>
              ))}

              {/* Special Highlighted Closing Quote from PDF Page 8 */}
              {closingQuote && (
                <section aria-label="Röportajdan Kapanış Alıntısı" className="pt-4">
                  <blockquote className="rounded-3xl bg-gradient-to-br from-[#7A1E2B] via-[#8D2634] to-[#C04A4A] text-white px-7 py-10 sm:px-12 sm:py-14 shadow-lg">
                    <span
                      aria-hidden="true"
                      className="block font-serif text-7xl leading-none text-[#F08A5D]/85 -mb-5 select-none"
                    >
                      “
                    </span>
                    <p className="font-bold text-xl sm:text-2xl lg:text-[26px] leading-[1.45] text-balance">
                      {closingQuote}
                    </p>
                    <footer className="mt-6 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#F6E9E9]">
                      — {expert.name}, {expert.title}
                    </footer>
                  </blockquote>
                </section>
              )}
            </div>
          </article>
        </div>
      </div>

      {/* Dedicated Bottom YouTube Video Section (only for interviews with a YouTube video) */}
      {(expert.youtubeEmbedUrl || expert.youtubeUrl) && (
        <section
          id="uzmandan-dinle-video"
          aria-label="Bir de uzmanından dinle"
          className="border-t border-[#E7B0B3]/70 bg-[#F2F0EC] py-14 sm:py-20"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[#C04A4A] mb-2.5">
                Video Röportaj · YouTube
              </p>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-[#7A1E2B] leading-tight mb-3">
                Bir de uzmanından dinle.
              </h2>
              <p className="text-base sm:text-lg text-[#241418]/80 leading-relaxed max-w-2xl mx-auto">
                {expert.name} ile gerçekleştirdiğimiz röportajın tamamını YouTube kanalımızdan izleyebilirsin.
              </p>
            </div>

            <div className="space-y-4">
              {expert.youtubeEmbedUrl ? (
                <div className="relative aspect-video w-full rounded-3xl overflow-hidden border border-[#E7B0B3] bg-[#241418] shadow-lg">
                  <iframe
                    src={`${expert.youtubeEmbedUrl}?rel=0`}
                    title={`${expert.name} — ${expert.interviewTitle}`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              ) : expert.youtubeUrl ? (
                <a
                  href={expert.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group relative aspect-video w-full rounded-3xl overflow-hidden border border-[#E7B0B3] bg-[#241418] shadow-lg"
                >
                  <img
                    src={expert.youtubeThumbnail || expert.coverImage}
                    alt={`${expert.name} — ${expert.interviewTitle}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_20%] opacity-90 group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                    <span className="w-16 h-16 rounded-full bg-[#7A1E2B] group-hover:bg-[#C04A4A] text-white flex items-center justify-center shadow-2xl transition-colors">
                      <Play className="w-7 h-7 fill-current ml-1" />
                    </span>
                  </div>
                </a>
              ) : null}

              {expert.youtubeUrl && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 px-1">
                  <p className="text-xs text-[#241418]/65">
                    Video oynatıcısı tarayıcı veya ağ kısıtlaması nedeniyle açılmazsa doğrudan YouTube üzerinden izleyebilirsin.
                  </p>
                  <a
                    href={expert.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>YouTube’da İzle</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Editorial Closing Section */}
      <section
        aria-label="Konuşmaya Devam Edelim"
        className="bg-[#F6E9E9] border-t border-[#E7B0B3]/70 py-16 sm:py-20"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#C04A4A] mb-3">
            ARAMIZDA · Editoryal Dosya
          </p>
          <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#7A1E2B] leading-tight mb-4">
            Konuşmaya devam edelim.
          </h2>
          <p className="text-base sm:text-lg text-[#241418]/80 leading-relaxed max-w-2xl mx-auto mb-6">
            HIV’i yalnızca tıbbi yönüyle değil, toplumsal boyutlarıyla da anlamak; önyargılarımızı sorgulamak ve daha kapsayıcı bir yaşamı birlikte mümkün kılmak için konuşmaya devam ediyoruz.
          </p>
          <p className="font-bold text-lg sm:text-2xl text-[#C04A4A] mb-9">
            Bazı şeyler aramızda kalmamalı.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={SOCIAL_LINKS.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-sm font-bold transition-colors shadow-sm"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Instagram’da Takip Et ({SOCIAL_LINKS.instagram.handle})</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onBack}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white border border-[#E7B0B3] hover:border-[#7A1E2B] text-[#7A1E2B] text-sm font-bold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Uzmanlarla Konuşuyoruz</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#E7B0B3]/45 hover:bg-[#E7B0B3]/80 text-[#7A1E2B] text-sm font-bold transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Yukarı Dön</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

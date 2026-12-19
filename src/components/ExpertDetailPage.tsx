import React, { useEffect, useRef, useState } from 'react';
import { ExpertInterview, EXPERT_INTERVIEWS } from '../data/contentData';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  Film,
  MessageCircle,
  Play,
  Share2,
  User,
  Video,
} from 'lucide-react';

interface ExpertDetailPageProps {
  expert: ExpertInterview;
  onBack: () => void;
  onSelectExpert: (expert: ExpertInterview) => void;
  onOpenWrittenInterview?: () => void;
}

export const ExpertDetailPage: React.FC<ExpertDetailPageProps> = ({
  expert,
  onBack,
  onSelectExpert,
  onOpenWrittenInterview,
}) => {
  const videoSectionRef = useRef<HTMLDivElement>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [portraitError, setPortraitError] = useState(false);
  const [videoThumbError, setVideoThumbError] = useState(false);
  const [showYoutubeEmbed, setShowYoutubeEmbed] = useState(false);

  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  useEffect(() => {
    setPortraitError(false);
    setVideoThumbError(false);
    setShowYoutubeEmbed(false);
  }, [expert.id]);

  // Dynamic SEO & Open Graph meta tag synchronization
  useEffect(() => {
    const defaultTitle = 'ARAMIZDA — Bazı şeyler aramızda kalmamalı';
    const defaultDesc =
      'ARAMIZDA; HIV, CYBE ve cinsel sağlık hakkında doğru bilgiye erişim, mitler ve gerçekler, uzman görüşleri ve toplumsal farkındalık platformudur.';

    const targetTitle = expert.seo?.title || `${expert.name}: ${expert.interviewTitle} | ARAMIZDA`;
    const targetDesc = expert.seo?.description || expert.summary;
    const targetOgTitle = expert.seo?.ogTitle || targetTitle;
    const targetOgDesc = expert.seo?.ogDescription || targetDesc;
    const targetOgImage = expert.seo?.ogImage || expert.coverImage || '';

    document.title = targetTitle;

    const setMeta = (
      selector: string,
      attr: string,
      value: string,
      createAttr?: { key: string; val: string }
    ) => {
      let el = document.querySelector(selector);
      if (!el && createAttr && value) {
        el = document.createElement('meta');
        el.setAttribute(createAttr.key, createAttr.val);
        document.head.appendChild(el);
      }
      if (el) {
        if (value) {
          el.setAttribute(attr, value);
        } else if (createAttr) {
          el.remove();
        }
      }
    };

    setMeta('meta[name="description"]', 'content', targetDesc);
    setMeta('meta[property="og:title"]', 'content', targetOgTitle);
    setMeta('meta[property="og:description"]', 'content', targetOgDesc);
    setMeta('meta[property="og:image"]', 'content', targetOgImage, {
      key: 'property',
      val: 'og:image',
    });

    return () => {
      document.title = defaultTitle;
      setMeta('meta[name="description"]', 'content', defaultDesc);
      setMeta('meta[property="og:title"]', 'content', defaultTitle);
      setMeta('meta[property="og:description"]', 'content', defaultDesc);
      const ogImg = document.querySelector('meta[property="og:image"]');
      if (ogImg) ogImg.remove();
    };
  }, [expert]);

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/?uzman=${encodeURIComponent(expert.slug)}`
      : `/?uzman=${encodeURIComponent(expert.slug)}`;

  const shareText = `${expert.name} — ${expert.interviewTitle} | ARAMIZDA`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${shareText}\n${shareUrl}`
  )}`;
  const xShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    shareText
  )}&url=${encodeURIComponent(shareUrl)}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2400);
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: expert.seo?.ogTitle || expert.interviewTitle,
        text: expert.summary,
        url: shareUrl,
      });
    } catch {
      // User cancelled share sheet
    }
  };

  const hasPortrait = Boolean(
    expert.coverImage && expert.coverImage.trim().length > 0 && !portraitError
  );
  const hasYoutubeUrl = Boolean(expert.youtubeUrl && expert.youtubeUrl.trim().length > 0);
  const hasYoutubeEmbed = Boolean(
    expert.youtubeEmbedUrl && expert.youtubeEmbedUrl.trim().length > 0
  );
  const isWrittenInterview = expert.format === 'written';
  const isEditorialGuide = Boolean(expert.isEditorialGuide);
  const hasWrittenInterview = Boolean(
    expert.writtenInterview &&
      expert.writtenInterview.questions.length > 0 &&
      onOpenWrittenInterview
  );
  const videoThumb = expert.youtubeThumbnail || expert.coverImage;
  const hasVideoThumb = Boolean(videoThumb && videoThumb.trim().length > 0 && !videoThumbError);

  const otherExperts = EXPERT_INTERVIEWS.filter((item) => item.id !== expert.id);

  return (
    <div className="py-8 sm:py-12 lg:py-16 bg-[#F2F0EC] overflow-x-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Back Navigation */}
        <nav aria-label="Uzmanlar navigasyonu" className="mb-8">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#7A1E2B] hover:text-[#C04A4A] transition-colors cursor-pointer py-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Tüm Uzmanlara Dön</span>
          </button>
        </nav>

        {/* 1. Uzmanın Fotoğrafı, Adı ve Uzmanlık Alanı + 2. Röportajın Konusu ve Kısa Tanıtımı */}
        <header className="mb-10 sm:mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-10 border-b border-[#E7B0B3]/60">
            {/* Expert Portrait or Editorial Guide 16:9 Illustration */}
            <div className={isEditorialGuide ? 'lg:col-span-6' : 'lg:col-span-5'}>
              <figure>
                <div
                  className={`relative ${
                    isEditorialGuide
                      ? 'aspect-video'
                      : 'aspect-[4/3] sm:aspect-square lg:aspect-[4/4.2]'
                  } w-full rounded-3xl overflow-hidden border border-[#E7B0B3]/70 bg-[#F6E9E9]`}
                >
                  {hasPortrait ? (
                    <img
                      src={expert.coverImage}
                      alt={isEditorialGuide ? expert.interviewTitle : `${expert.name} — ${expert.title}`}
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitError(true)}
                      className={`w-full h-full object-cover ${isEditorialGuide ? 'object-center' : 'object-[50%_18%]'}`}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-16 h-16 rounded-2xl bg-white border border-[#E7B0B3] flex items-center justify-center text-[#7A1E2B] mb-3">
                        <User className="w-7 h-7" />
                      </div>
                      <p className="text-xs font-semibold text-[#7A1E2B]">
                        Orijinal Fotoğraf Alanı
                      </p>
                      <p className="text-[11px] text-[#241418]/60 mt-1 max-w-[200px]">
                        Uzman fotoğrafı yüklendiğinde bu alanda yer alacaktır.
                      </p>
                    </div>
                  )}
                </div>
                {isEditorialGuide && (
                  <figcaption className="text-[11px] text-[#241418]/60 mt-2 italic">
                    Editoryal illüstrasyon — gerçek kişi fotoğrafı değildir.
                  </figcaption>
                )}
              </figure>
            </div>

            {/* Expert Identity & Interview Intro */}
            <div className={`${isEditorialGuide ? 'lg:col-span-6' : 'lg:col-span-7'} flex flex-col items-start`}>
              {/* Unboxed Category Metadata */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-3">
                {isEditorialGuide ? (
                  <span className="font-['Montserrat',sans-serif] text-[#7A1E2B]">
                    Editoryal Bilgilendirme <span className="text-[#C04A4A] mx-1">/</span> {expert.categoryLabel}
                  </span>
                ) : isWrittenInterview ? (
                  <span className="font-['Montserrat',sans-serif] text-[#7A1E2B]">
                    Uzmanlarla Konuşuyoruz <span className="text-[#C04A4A] mx-1">/</span> Yazılı Röportaj
                  </span>
                ) : (
                  <>
                    <span>{expert.contentType || 'Uzman Röportajı'}</span>
                    <span aria-hidden="true" className="text-[#241418]/30">·</span>
                    <span className="text-[#7A1E2B]">{expert.categoryLabel}</span>
                    {expert.isExample && (
                      <>
                        <span aria-hidden="true" className="text-[#241418]/30">·</span>
                        <span className="text-amber-800">Örnek içerik</span>
                      </>
                    )}
                  </>
                )}
              </div>

              {/* Name & Optional Academic Title / Specialty / Optional Institution */}
              <div className={`mb-5 ${isWrittenInterview ? "font-['Montserrat',sans-serif]" : ""}`}>
                <p className="font-bold text-xl sm:text-2xl text-[#241418]">
                  {expert.academicTitle ? `${expert.academicTitle} ${expert.name}` : expert.name}
                </p>
                <p className="text-sm sm:text-base text-[#7A1E2B] font-semibold mt-0.5">
                  {expert.title}
                </p>
                {expert.institution && (
                  <p className="text-xs sm:text-sm text-[#241418]/65 mt-0.5">
                    {expert.institution}
                  </p>
                )}
              </div>

              {/* Interview Subject Headline */}
              <h1
                className={`${
                  isWrittenInterview
                    ? "font-['Montserrat',sans-serif] font-extrabold text-3xl sm:text-4xl lg:text-[44px]"
                    : "font-display text-3xl sm:text-4xl lg:text-[42px]"
                } text-[#7A1E2B] leading-[1.12] tracking-tight text-balance mb-4`}
              >
                {expert.interviewTitle}
              </h1>

              {/* Short Intro */}
              <p
                className={`${
                  isWrittenInterview ? "font-['Montserrat',sans-serif]" : ""
                } text-base sm:text-lg text-[#241418]/85 leading-relaxed mb-6`}
              >
                {expert.summary}
              </p>

              {/* Share Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2 w-full">
                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E7B0B3]/80 hover:border-[#7A1E2B] text-xs font-semibold text-[#241418] hover:text-[#7A1E2B] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#C04A4A]" />
                  <span>WhatsApp'ta paylaş</span>
                </a>

                <a
                  href={xShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E7B0B3]/80 hover:border-[#7A1E2B] text-xs font-semibold text-[#241418] hover:text-[#7A1E2B] transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#C04A4A]" />
                  <span>X'te paylaş</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E7B0B3]/80 hover:border-[#7A1E2B] text-xs font-semibold text-[#241418] hover:text-[#7A1E2B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="text-emerald-800">Bağlantı kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#C04A4A]" />
                      <span>Bağlantıyı kopyala</span>
                    </>
                  )}
                </button>

                {canNativeShare && (
                  <button
                    type="button"
                    onClick={handleNativeShare}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Paylaş</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* 3. YouTube Röportaj Videosu (Sadece Video Röportaj formatında gösterilir) */}
        {!isWrittenInterview && !isEditorialGuide && (
          <section aria-label="Röportajın Tamamını İzle" className="mb-14 sm:mb-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#C04A4A]">
                  Video Röportaj
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] mt-1">
                  Röportajın Tamamını İzle
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {expert.duration && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#241418]/70">
                    <Clock className="w-3.5 h-3.5 text-[#C04A4A]" />
                    <span>{expert.duration}</span>
                  </span>
                )}
                {hasYoutubeUrl && (
                  <a
                    href={expert.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>YouTube'da İzle</span>
                  </a>
                )}
              </div>
            </div>

            {hasYoutubeEmbed ? (
              <div ref={videoSectionRef} className="space-y-3">
                <div className="relative aspect-video w-full rounded-3xl overflow-hidden border border-[#E7B0B3] bg-[#241418] shadow-md">
                  {showYoutubeEmbed ? (
                    <iframe
                      src={`${expert.youtubeEmbedUrl}?autoplay=1&rel=0`}
                      title={`${expert.name} — ${expert.interviewTitle}`}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowYoutubeEmbed(true)}
                      className="w-full h-full relative group cursor-pointer text-left"
                      aria-label="Videoyu site içinde oynat"
                    >
                      {hasVideoThumb ? (
                        <img
                          src={videoThumb}
                          alt={`${expert.name} — ${expert.interviewTitle}`}
                          referrerPolicy="no-referrer"
                          onError={() => setVideoThumbError(true)}
                          className="w-full h-full object-cover object-[50%_20%] opacity-90 group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white">
                          <Video className="w-12 h-12 text-[#F08A5D]" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                        <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#7A1E2B] group-hover:bg-[#C04A4A] text-white flex items-center justify-center shadow-2xl transition-transform group-hover:scale-105">
                          <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
                        </span>
                        <span className="px-3.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white text-xs font-semibold">
                          Videoyu Burada İzle
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white text-xs sm:text-sm font-medium">
                        <span className="truncate">{expert.interviewTitle}</span>
                      </div>
                    </button>
                  )}
                </div>

                {/* Accessible Fallback Notice */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#241418]/65 px-1">
                  <span>
                    Video oynatıcısı tarayıcı veya ağ kısıtlaması nedeniyle açılmazsa doğrudan YouTube üzerinden izleyebilirsiniz.
                  </span>
                  {hasYoutubeUrl && (
                    <a
                      href={expert.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#7A1E2B] hover:text-[#C04A4A] underline underline-offset-4 whitespace-nowrap"
                    >
                      YouTube'da Aç →
                    </a>
                  )}
                </div>
              </div>
            ) : hasYoutubeUrl ? (
              <a
                href={expert.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block group relative aspect-video w-full rounded-3xl overflow-hidden border border-[#E7B0B3] bg-[#241418]"
              >
                {hasVideoThumb ? (
                  <img
                    src={videoThumb}
                    alt={`${expert.name} — ${expert.interviewTitle}`}
                    referrerPolicy="no-referrer"
                    onError={() => setVideoThumbError(true)}
                    className="w-full h-full object-cover object-[50%_20%] opacity-90 group-hover:scale-[1.02] transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white">
                    <Video className="w-12 h-12 text-[#F08A5D]" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-[#7A1E2B] group-hover:bg-[#C04A4A] text-white flex items-center justify-center transition-transform group-hover:scale-105">
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white text-xs sm:text-sm font-semibold">
                  <span>YouTube'da İzle</span>
                  <ExternalLink className="w-4 h-4" />
                </div>
              </a>
            ) : (
              <div className="relative aspect-video w-full rounded-3xl overflow-hidden border border-[#E7B0B3]/80 bg-[#241418]">
                {hasVideoThumb && (
                  <img
                    src={videoThumb}
                    alt={`${expert.name} röportaj video alanı`}
                    referrerPolicy="no-referrer"
                    onError={() => setVideoThumbError(true)}
                    className="w-full h-full object-cover object-[50%_20%] opacity-35"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#241418]/95 via-[#241418]/75 to-[#241418]/65 flex flex-col items-center justify-center p-6 sm:p-10 text-center text-[#F2F0EC]">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-[#F08A5D] mb-3">
                    <Video className="w-5 h-5" />
                  </div>
                  <p className="font-heading font-bold text-base sm:text-lg text-white">
                    YouTube Röportaj Videosu Hazırlanıyor
                  </p>
                  <p className="text-xs sm:text-sm text-[#F2F0EC]/75 mt-1.5 max-w-lg leading-relaxed">
                    Röportaj videosu YouTube kanalımızda yayınlandığında izleme bağlantısı burada aktif olacaktır.
                  </p>
                </div>
              </div>
            )}

            {/* Watch / Read Dual Action Options (when written interview is also available) */}
            {hasWrittenInterview && (
              <div className="mt-6 rounded-2xl bg-white border border-[#E7B0B3]/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs font-['Montserrat',sans-serif]">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#C04A4A]">
                    İki Farklı Formatta İncele
                  </p>
                  <p className="text-xs sm:text-sm text-[#241418]/80 mt-0.5 leading-relaxed">
                    Bu röportajı video olarak izleyebilir veya {expert.writtenInterview!.questions.length} soruluk kapsamlı yazılı röportaj olarak okuyabilirsiniz.
                  </p>
                </div>
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                  {hasYoutubeEmbed ? (
                    <button
                      type="button"
                      onClick={() => {
                        setShowYoutubeEmbed(true);
                        videoSectionRef.current?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'center',
                        });
                      }}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>Röportajı İzle</span>
                    </button>
                  ) : hasYoutubeUrl ? (
                    <a
                      href={expert.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>Röportajı İzle</span>
                    </a>
                  ) : null}
                  <button
                    type="button"
                    onClick={onOpenWrittenInterview}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F6E9E9] hover:bg-[#E7B0B3]/70 border border-[#7A1E2B]/30 text-[#7A1E2B] text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Röportajı Oku</span>
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {/* 3b. Yazılı Röportaj (Soru-Cevap Editoryal Dergi Formatı) */}
        {isWrittenInterview && expert.writtenInterview && (
          <section
            aria-label="Yazılı Röportaj"
            className="mb-16 pt-10 border-t border-[#E7B0B3]/60 font-['Montserrat',sans-serif]"
          >
            <div className="max-w-[72ch] mx-auto">
              <div className="mb-12">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C04A4A] mb-2">
                  Uzmanlarla Konuşuyoruz / Yazılı Röportaj
                </p>
                <h2 className="font-extrabold text-2xl sm:text-4xl text-[#7A1E2B] leading-tight mb-4">
                  {expert.interviewTitle}
                </h2>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3 border-y border-[#E7B0B3]/60 text-xs sm:text-sm text-[#241418]/75 mb-5">
                  <span className="font-bold text-[#7A1E2B]">{expert.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>{expert.title}</span>
                  <span aria-hidden="true">·</span>
                  <span>ARAMIZDA Söyleşi</span>
                </div>
                {expert.writtenInterview.introNote && (
                  <p className="text-base sm:text-lg text-[#241418]/85 leading-relaxed font-medium">
                    {expert.writtenInterview.introNote}
                  </p>
                )}
              </div>

              {expert.writtenInterview.questions.length > 0 ? (
                <div className="space-y-12">
                  {expert.writtenInterview.questions.map((qa) => (
                    <article
                      key={qa.questionNumber}
                      className="space-y-4 pb-10 border-b border-[#E7B0B3]/50 last:border-b-0"
                    >
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#C04A4A]">
                        Soru {String(qa.questionNumber).padStart(2, '0')}
                      </p>
                      <h3 className="font-bold text-xl sm:text-2xl text-[#7A1E2B] leading-snug">
                        {qa.question}
                      </h3>
                      <div className="text-[15.5px] sm:text-[17px] text-[#241418]/90 leading-[1.9] whitespace-pre-line font-normal">
                        {qa.answer}
                      </div>
                      {qa.pullQuote && (
                        <blockquote className="my-8 py-8 px-6 sm:px-10 border-y border-[#C04A4A]/45 bg-[#F6E9E9]/75 text-center rounded-2xl">
                          <p className="font-bold text-lg sm:text-2xl text-[#7A1E2B] leading-snug text-balance">
                            “{qa.pullQuote}”
                          </p>
                        </blockquote>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl bg-white border border-[#E7B0B3]/80 p-8 sm:p-10 text-center space-y-3 shadow-xs">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-[#F6E9E9] border border-[#E7B0B3] flex items-center justify-center text-[#7A1E2B]">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-[#7A1E2B]">
                    Röportaj Soruları ve Yanıtları Bekleniyor
                  </h3>
                  <p className="text-sm text-[#241418]/75 max-w-lg mx-auto leading-relaxed">
                    {expert.writtenInterview.awaitingAssetsNote}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* 4. Röportajdan Hazırlanan Editoryal Makale ("Röportajdan Notlar") */}
        {expert.articles && expert.articles.length > 0 ? (
          <section aria-label="Röportajdan Notlar" className="mb-16 pt-10 border-t border-[#E7B0B3]/60">
            <div className="max-w-[68ch] mx-auto space-y-16">
              {expert.articles.map((article) => (
                <article key={article.id} itemScope itemType="https://schema.org/Article">
                  {/* Editorial Article Header */}
                  <header className="mb-8">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-3">
                      {isEditorialGuide ? 'Bilgilendirme Rehberi' : 'Röportajdan Notlar'}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7A1E2B] mb-3">
                      <span>{article.categoryLabel}</span>
                      {article.contentType && (
                        <>
                          <span aria-hidden="true" className="text-[#241418]/30">·</span>
                          <span className="text-[#241418]/70">{article.contentType}</span>
                        </>
                      )}
                    </div>

                    <h2
                      itemProp="headline"
                      className="font-display text-2xl sm:text-4xl text-[#7A1E2B] leading-[1.15] tracking-tight text-balance mb-4"
                    >
                      {article.title}
                    </h2>

                    <p className="text-base sm:text-lg text-[#241418]/85 italic leading-relaxed mb-6">
                      {article.spotText}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3.5 border-y border-[#E7B0B3]/60 text-xs sm:text-sm text-[#241418]/75">
                      <span className="font-bold text-[#7A1E2B]" itemProp="author">
                        {article.author}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Clock className="w-3.5 h-3.5 text-[#C04A4A]" />
                        <span>{article.readTime} okuma</span>
                      </span>
                    </div>
                  </header>

                  {/* Magazine Body */}
                  <div className="space-y-9" itemProp="articleBody">
                    {article.sections.map((section, secIdx) => (
                      <section key={secIdx} className="space-y-5">
                        {section.heading && (
                          <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#7A1E2B] leading-snug pt-2">
                            {section.heading}
                          </h3>
                        )}

                        <div className="space-y-5 text-[16px] sm:text-[17px] text-[#241418]/90 leading-[1.82]">
                          {section.paragraphs.map((paragraph, pIdx) => (
                            <p key={pIdx}>{paragraph}</p>
                          ))}
                        </div>

                        {/* Editorial Highlight Statement (NOT attributed as a direct quote from the expert) */}
                        {section.calloutQuote && (
                          <div className="my-10 py-8 px-5 sm:px-8 border-y border-[#C04A4A]/40 bg-[#F6E9E9]/70 text-center">
                            <p className="font-display text-xl sm:text-2xl lg:text-[26px] text-[#7A1E2B] leading-snug text-balance">
                              {section.calloutQuote}
                            </p>
                          </div>
                        )}

                        {section.closingSlogan && (
                          <div className="pt-2">
                            <p className="font-heading font-bold text-lg sm:text-xl text-[#7A1E2B]">
                              {section.closingSlogan}
                            </p>
                          </div>
                        )}
                      </section>
                    ))}
                  </div>

                  {/* Editorial Disclaimer */}
                  {article.disclaimer && (
                    <p className="mt-10 pt-6 border-t border-[#E7B0B3]/50 text-xs sm:text-sm italic text-[#241418]/65 leading-relaxed">
                      {article.disclaimer}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>
        ) : (
          /* Fallback for existing experts without full editorial article */
          (expert.keyPoints || expert.transcriptExcerpt) && (
            <section aria-label="Röportajdan Notlar" className="mb-16 pt-10 border-t border-[#E7B0B3]/60">
              <div className="max-w-[68ch] mx-auto space-y-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-2">
                    Röportajdan Notlar
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl text-[#7A1E2B]">
                    Öne Çıkan Başlıklar
                  </h2>
                </div>

                {expert.keyPoints && expert.keyPoints.length > 0 && (
                  <div className="space-y-3">
                    {expert.keyPoints.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#241418]/85 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#C04A4A] shrink-0 mt-1" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                )}

                {expert.transcriptExcerpt && (
                  <div className="pt-6 border-t border-[#E7B0B3]/50">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#7A1E2B] mb-3 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#C04A4A]" />
                      <span>Röportaj Transkriptinden Kesit</span>
                    </p>
                    <p className="text-sm sm:text-base text-[#241418]/85 italic leading-relaxed">
                      “{expert.transcriptExcerpt}”
                    </p>
                  </div>
                )}
              </div>
            </section>
          )
        )}

        {/* 5. Röportajdan Kısa Kesitler (9:16 Reels / Shorts Vertical Video Cards) */}
        {expert.shortVideos && expert.shortVideos.length > 0 && (
          <section aria-label="Röportajdan Kısa Kesitler" className="mb-16 pt-10 border-t border-[#E7B0B3]/60">
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C04A4A]">
                Reels & YouTube Shorts
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] mt-1">
                Röportajdan Kısa Kesitler
              </h2>
              <p className="text-xs sm:text-sm text-[#241418]/75 mt-1 max-w-2xl">
                Röportajın öne çıkan başlıklarından hazırlanan dikey kısa video serisi.
              </p>
            </div>

            {/* Horizontal scrollable on mobile, horizontal row on desktop */}
            <div className="flex sm:grid sm:grid-cols-3 gap-5 overflow-x-auto pb-3 sm:pb-0 snap-x scrollbar-none">
              {expert.shortVideos.map((clip) => {
                const hasClipUrl = Boolean(clip.url && clip.url.trim().length > 0);
                const hasClipCover = Boolean(clip.coverImage && clip.coverImage.trim().length > 0);

                if (hasClipUrl) {
                  return (
                    <a
                      key={clip.id}
                      href={clip.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-w-[220px] sm:min-w-0 snap-start group relative aspect-[9/16] rounded-3xl overflow-hidden border border-[#E7B0B3] bg-[#241418] flex flex-col justify-end"
                    >
                      {hasClipCover ? (
                        <img
                          src={clip.coverImage}
                          alt={clip.title}
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-[#7A1E2B]/85" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-white/90 text-[#7A1E2B] flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </span>
                      </div>
                      <div className="relative z-10 p-5 text-white">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#F08A5D] mb-1">
                          {clip.platformLabel}
                        </p>
                        <h3 className="font-heading font-bold text-sm sm:text-base leading-snug">
                          {clip.title}
                        </h3>
                      </div>
                    </a>
                  );
                }

                /* Un-added short video: clearly shown as upcoming/editable slot, NOT published or playable */
                return (
                  <div
                    key={clip.id}
                    className="min-w-[220px] sm:min-w-0 snap-start relative aspect-[9/16] rounded-3xl overflow-hidden border border-[#E7B0B3]/80 bg-[#F6E9E9]/80 flex flex-col justify-between p-5"
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#C04A4A]">
                      <span>{clip.platformLabel}</span>
                    </div>

                    <div className="flex flex-col items-center justify-center text-center my-auto px-2">
                      <div className="w-11 h-11 rounded-2xl bg-white border border-[#E7B0B3] flex items-center justify-center text-[#7A1E2B] mb-3">
                        <Film className="w-5 h-5" />
                      </div>
                      <p className="text-[11px] font-semibold text-[#7A1E2B]">
                        Yakında Yayınlanacak
                      </p>
                      <p className="text-[11px] text-[#241418]/60 mt-1 leading-relaxed">
                        Video bağlantısı ve kapak görseli eklendiğinde burada yer alacaktır.
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E7B0B3]/50">
                      <h3 className="font-heading font-bold text-sm text-[#241418] leading-snug">
                        {clip.title}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 6. Diğer Uzmanlarımız (Real existing experts on the site) */}
        {otherExperts.length > 0 && (
          <section aria-label="Diğer Uzmanlarımız" className="mb-16 pt-10 border-t border-[#E7B0B3]/60">
            <div className="flex items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl text-[#7A1E2B]">
                  Diğer Uzmanlarımız
                </h2>
                <p className="text-xs sm:text-sm text-[#241418]/75 mt-1">
                  Platformumuzdaki diğer uzman röportajlarını ve içeriklerini keşfedin.
                </p>
              </div>
              <button
                onClick={onBack}
                className="text-xs font-bold text-[#C04A4A] hover:text-[#7A1E2B] transition-colors cursor-pointer whitespace-nowrap"
              >
                Tüm Uzmanlar →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {otherExperts.map((item) => {
                const itemIsGuide = Boolean(item.isEditorialGuide);
                return (
                <article
                  key={item.id}
                  onClick={() => onSelectExpert(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectExpert(item);
                    }
                  }}
                  className="bg-white rounded-2xl overflow-hidden border border-[#E7B0B3]/60 hover:border-[#7A1E2B]/50 transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className={`${itemIsGuide ? 'aspect-video' : 'aspect-[16/10]'} w-full bg-[#F6E9E9] overflow-hidden flex items-center justify-center`}>
                      {item.coverImage ? (
                        <img
                          src={item.coverImage}
                          alt={itemIsGuide ? item.interviewTitle : item.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${itemIsGuide ? 'object-center' : 'object-[50%_20%]'} group-hover:scale-105 transition-transform duration-500`}
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-[#7A1E2B]/70 gap-1.5">
                          {item.format === 'written' ? (
                            <FileText className="w-7 h-7" />
                          ) : (
                            <User className="w-7 h-7" />
                          )}
                          <span className="text-[10px] font-bold uppercase tracking-wider">
                            {item.format === 'written' ? 'Yazılı Röportaj' : 'Uzman'}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-5 pb-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#C04A4A] mb-1">
                        {item.contentType || item.categoryLabel}
                      </p>
                      <h3 className="font-heading font-bold text-base text-[#7A1E2B] leading-snug line-clamp-2">
                        {itemIsGuide ? item.interviewTitle : item.name}
                      </h3>
                      <p className="text-xs text-[#241418]/70 mt-0.5 line-clamp-2">
                        {itemIsGuide ? item.categoryLabel : item.title}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-4 pt-3 border-t border-[#E7B0B3]/30 flex items-center justify-between text-xs font-semibold text-[#7A1E2B]">
                    <span>{itemIsGuide ? 'Rehberi Oku' : 'İçeriği İncele'}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </article>
                );
              })}
            </div>
          </section>
        )}

        {/* 7. ARAMIZDA Kapanış Sloganı */}
        <section
          aria-label="ARAMIZDA Kapanış"
          className="pt-10 pb-4 border-t border-[#E7B0B3]/60 text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[#C04A4A] mb-2">
            ARAMIZDA
          </p>
          <p className="font-display text-2xl sm:text-4xl text-[#7A1E2B] tracking-tight text-balance">
            “Bazı şeyler aramızda kalmamalı.”
          </p>
        </section>

      </div>
    </div>
  );
};

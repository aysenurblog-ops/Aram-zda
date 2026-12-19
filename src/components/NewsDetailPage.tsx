import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Share2,
} from 'lucide-react';
import { NEWS_ITEMS, NewsItem } from '../data/newsData';
import { SOCIAL_LINKS } from '../data/contentData';

interface NewsDetailPageProps {
  item: NewsItem;
  onBack: () => void;
  onSelectNews: (item: NewsItem) => void;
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

export const NewsDetailPage: React.FC<NewsDetailPageProps> = ({
  item,
  onBack,
  onSelectNews,
}) => {
  const [readProgress, setReadProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const readingMinutes = useMemo(() => {
    const parts = [
      item.title,
      item.spot,
      ...item.blocks.map((b) =>
        b.type === 'heading' || b.type === 'paragraph' || b.type === 'quote'
          ? b.text
          : b.type === 'highlight'
            ? `${b.title ?? ''} ${b.text}`
            : ''
      ),
      item.closingImage?.caption ?? '',
    ];
    const words = parts.join(' ').trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 180));
  }, [item]);

  // Dynamic SEO & OG tags
  useEffect(() => {
    const defaultTitle = 'ARAMIZDA — Bazı şeyler aramızda kalmamalı';
    const defaultDesc =
      'ARAMIZDA; HIV, CYBE ve cinsel sağlık hakkında doğru bilgiye erişim, mitler ve gerçekler, uzman görüşleri ve toplumsal farkındalık platformudur.';

    const targetTitle = item.seo?.title || `${item.title} | ARAMIZDA Haberler`;
    const targetDesc = item.seo?.description || item.spot;
    const targetOgImage = item.seo?.ogImage || item.coverImage.src;

    document.title = targetTitle;
    const setMeta = (selector: string, content: string, createAttr?: { key: string; val: string }) => {
      let el = document.querySelector(selector);
      if (!el && createAttr && content) {
        el = document.createElement('meta');
        el.setAttribute(createAttr.key, createAttr.val);
        document.head.appendChild(el);
      }
      if (el && content) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', targetDesc);
    setMeta('meta[property="og:title"]', targetTitle);
    setMeta('meta[property="og:description"]', targetDesc);
    setMeta('meta[property="og:image"]', targetOgImage, { key: 'property', val: 'og:image' });

    return () => {
      document.title = defaultTitle;
      setMeta('meta[name="description"]', defaultDesc);
      setMeta('meta[property="og:title"]', defaultTitle);
      setMeta('meta[property="og:description"]', defaultDesc);
      const ogImg = document.querySelector('meta[property="og:image"]');
      if (ogImg) ogImg.remove();
    };
  }, [item]);

  // Reading progress indicator
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setReadProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [item.id]);

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/?haber=${encodeURIComponent(item.slug)}`
      : `/?haber=${encodeURIComponent(item.slug)}`;
  const shareText = `${item.title} | ARAMIZDA Haberler`;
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
        title: item.title,
        text: item.spot,
        url: shareUrl,
      });
    } catch {
      // cancelled
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const otherNews = NEWS_ITEMS.filter((n) => n.id !== item.id);

  return (
    <div className="bg-[#F2F0EC] text-[#241418] font-['Montserrat',sans-serif] min-h-screen">
      {/* Subtle Fixed Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#E7B0B3]/40 z-50"
      >
        <div
          className="h-full bg-gradient-to-r from-[#7A1E2B] via-[#C04A4A] to-[#F08A5D] transition-[width] duration-100 ease-out"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Top Back & Copy Row */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#7A1E2B] hover:text-[#C04A4A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Tüm Haberlere Dön</span>
        </button>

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

      <article itemScope itemType="https://schema.org/NewsArticle">
        {/* Editorial Article Header */}
        <header className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold uppercase tracking-widest mb-4">
            <span className="text-[#7A1E2B]">Haberler</span>
            <span className="text-[#C04A4A]">·</span>
            <span className="text-[#C04A4A]">{item.category}</span>
          </div>

          <h1
            itemProp="headline"
            className="font-extrabold text-3xl sm:text-4xl lg:text-[46px] text-[#7A1E2B] leading-[1.12] tracking-tight text-balance mb-5"
          >
            {item.title}
          </h1>

          <p
            itemProp="description"
            className="text-base sm:text-xl text-[#241418]/85 leading-[1.65] font-medium mb-7"
          >
            {item.spot}
          </p>

          {/* Clean Metadata Bar */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-4 border-y border-[#E7B0B3]/70 text-xs sm:text-sm text-[#241418]/75 mb-6">
            <span className="font-bold text-[#7A1E2B]" itemProp="author">
              {item.author}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Calendar className="w-3.5 h-3.5 text-[#C04A4A]" />
              <time dateTime={item.isoDate}>{item.dateLabel}</time>
            </span>
            {item.location && (
              <span className="inline-flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#C04A4A]" />
                <span>{item.location}</span>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-[#C04A4A]" />
              <span>{readingMinutes} dk okuma</span>
            </span>
          </div>

          {/* Share Controls */}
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
        </header>

        {/* Main Cover Photograph — Clean, Original Ratio, Zero Decorative Overlay */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-14">
          <figure>
            <div className="w-full rounded-3xl overflow-hidden border border-[#E7B0B3]/80 bg-[#F6E9E9] shadow-md">
              <img
                src={item.coverImage.src}
                alt={item.coverImage.alt}
                itemProp="image"
                referrerPolicy="no-referrer"
                className="w-full h-auto block"
              />
            </div>
            {item.coverImage.caption && (
              <figcaption className="mt-3 px-1 text-xs sm:text-sm text-[#241418]/70 leading-relaxed">
                {item.coverImage.caption}
              </figcaption>
            )}
          </figure>
        </div>

        {/* Flowing Editorial Article Body with Inline Section Photographs */}
        <div
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-16 space-y-6"
          itemProp="articleBody"
        >
          {item.blocks.map((block, idx) => {
            if (block.type === 'heading') {
              return (
                <h2
                  key={idx}
                  className="font-extrabold text-2xl sm:text-3xl text-[#7A1E2B] leading-[1.24] tracking-tight pt-7 sm:pt-9 border-t border-[#E7B0B3]/60 first:pt-0 first:border-t-0"
                >
                  {block.text}
                </h2>
              );
            }

            if (block.type === 'image') {
              return (
                <figure key={idx} className="my-7 sm:my-9 -mx-0 sm:-mx-6 lg:-mx-12">
                  <div className="w-full rounded-3xl overflow-hidden border border-[#E7B0B3]/80 bg-[#F6E9E9] shadow-sm">
                    <img
                      src={block.image.src}
                      alt={block.image.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block"
                    />
                  </div>
                  {block.image.caption && (
                    <figcaption className="mt-3 px-1 text-xs sm:text-sm text-[#241418]/70 leading-relaxed">
                      {block.image.caption}
                    </figcaption>
                  )}
                </figure>
              );
            }

            if (block.type === 'quote') {
              return (
                <blockquote
                  key={idx}
                  className="my-8 rounded-3xl bg-[#F6E9E9] border border-[#E7B0B3] px-7 py-8 sm:px-10 sm:py-10"
                >
                  <p className="font-bold text-lg sm:text-2xl text-[#7A1E2B] leading-snug text-balance">
                    “{block.text}”
                  </p>
                  {block.attribution && (
                    <footer className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#C04A4A]">
                      — {block.attribution}
                    </footer>
                  )}
                </blockquote>
              );
            }

            if (block.type === 'highlight') {
              return (
                <div
                  key={idx}
                  className="my-8 rounded-3xl bg-white border border-[#E7B0B3]/80 p-6 sm:p-8"
                >
                  {block.title && (
                    <h3 className="font-bold text-base sm:text-lg text-[#7A1E2B] mb-2">
                      {block.title}
                    </h3>
                  )}
                  <p className="text-sm sm:text-base text-[#241418]/85 leading-relaxed">
                    {block.text}
                  </p>
                </div>
              );
            }

            return (
              <p
                key={idx}
                className="text-[16px] sm:text-[17.5px] text-[#241418]/90 leading-[1.85] font-normal"
              >
                {block.text}
              </p>
            );
          })}

          {/* Closing Photograph with Caption */}
          {item.closingImage && (
            <figure className="pt-8 sm:pt-10 -mx-0 sm:-mx-6 lg:-mx-12">
              <div className="w-full rounded-3xl overflow-hidden border border-[#E7B0B3]/80 bg-[#F6E9E9] shadow-md">
                <img
                  src={item.closingImage.src}
                  alt={item.closingImage.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              </div>
              {item.closingImage.caption && (
                <figcaption className="mt-3.5 px-1 text-center text-xs sm:text-sm font-medium text-[#241418]/75 leading-relaxed">
                  {item.closingImage.caption}
                </figcaption>
              )}
            </figure>
          )}
        </div>
      </article>

      {/* Instagram Follow & Navigation Closing Band */}
      <section
        aria-label="Instagram ve Haberler"
        className="bg-[#F6E9E9] border-t border-[#E7B0B3]/70 py-14 sm:py-16"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#C04A4A] mb-2.5">
            ARAMIZDA · Gelişmeleri Takip Et
          </p>
          <h2 className="font-extrabold text-2xl sm:text-3xl text-[#7A1E2B] leading-tight mb-3">
            Bazı şeyler aramızda kalmamalı.
          </h2>
          <p className="text-sm sm:text-base text-[#241418]/80 leading-relaxed max-w-xl mx-auto mb-7">
            Etkinliklerimizden, sempozyumlarımızdan ve yeni projelerimizden haberdar olmak için Instagram hesabımızı takip edebilirsin.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="https://www.instagram.com/aramizdaco/"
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
              <span>Tüm Haberler</span>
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

      {/* Other News (renders automatically when additional news items are added) */}
      {otherNews.length > 0 && (
        <section
          aria-label="Diğer Haberler"
          className="bg-[#F2F0EC] border-t border-[#E7B0B3]/60 py-14"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-extrabold text-2xl sm:text-3xl text-[#7A1E2B] mb-8">
              Diğer Haberler
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherNews.slice(0, 3).map((news) => (
                <article
                  key={news.id}
                  onClick={() => onSelectNews(news)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectNews(news);
                    }
                  }}
                  className="bg-white rounded-3xl overflow-hidden border border-[#E7B0B3]/60 hover:border-[#7A1E2B]/50 hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-[3/2] w-full overflow-hidden bg-[#F6E9E9]">
                      <img
                        src={news.coverImage.src}
                        alt={news.coverImage.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider mb-2">
                        <span className="text-[#C04A4A]">{news.category}</span>
                        <span className="text-[#241418]/30">·</span>
                        <span className="text-[#241418]/60">{news.dateLabel}</span>
                      </div>
                      <h3 className="font-bold text-lg text-[#241418] group-hover:text-[#7A1E2B] transition-colors leading-snug mb-2">
                        {news.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#241418]/75 line-clamp-2 leading-relaxed">
                        {news.spot}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 pt-3 border-t border-[#E7B0B3]/35 flex items-center justify-between text-xs font-bold text-[#7A1E2B]">
                    <span>Haberi Oku</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

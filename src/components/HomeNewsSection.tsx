import React from 'react';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { NEWS_ITEMS, NewsItem } from '../data/newsData';

interface HomeNewsSectionProps {
  onSelectNews: (item: NewsItem) => void;
  onViewAllNews: () => void;
}

export const HomeNewsSection: React.FC<HomeNewsSectionProps> = ({
  onSelectNews,
  onViewAllNews,
}) => {
  const latestNews = NEWS_ITEMS.slice(0, 3);
  if (latestNews.length === 0) return null;

  return (
    <section
      aria-label="ARAMIZDA'dan Haberler"
      className="py-16 sm:py-20 bg-[#F6E9E9]/55 border-b border-[#E7B0B3]/40 font-['Montserrat',sans-serif]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-1">
              Etkinlikler & Proje Gelişmeleri
            </p>
            <h2 className="font-extrabold text-3xl sm:text-4xl text-[#7A1E2B] tracking-tight">
              ARAMIZDA’dan Haberler
            </h2>
            <p className="text-sm sm:text-base text-[#241418]/75 mt-1.5 max-w-xl">
              Sempozyumlar, atölyeler ve toplumsal farkındalık çalışmalarımızdan güncel gelişmeler.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAllNews}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white border border-[#E7B0B3] hover:border-[#7A1E2B] hover:bg-[#7A1E2B] text-[#7A1E2B] hover:text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Tüm Haberleri Gör</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Cards */}
        {latestNews.length === 1 ? (
          <article
            onClick={() => onSelectNews(latestNews[0])}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectNews(latestNews[0]);
              }
            }}
            className="bg-white rounded-3xl overflow-hidden border border-[#E7B0B3]/70 shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1E2B]"
          >
            <div className="lg:col-span-6 overflow-hidden bg-[#F6E9E9]">
              <img
                src={latestNews[0].coverImage.src}
                alt={latestNews[0].coverImage.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full aspect-[3/2] object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold uppercase tracking-wider mb-3">
                  <span className="text-[#C04A4A]">{latestNews[0].category}</span>
                  <span className="text-[#241418]/30">·</span>
                  <span className="inline-flex items-center gap-1 text-[#241418]/65 normal-case tracking-normal font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-[#C04A4A]" />
                    <time dateTime={latestNews[0].isoDate}>
                      {latestNews[0].dateLabel}
                    </time>
                  </span>
                </div>

                <h3 className="font-extrabold text-2xl sm:text-3xl text-[#241418] group-hover:text-[#7A1E2B] transition-colors leading-[1.22] mb-3">
                  {latestNews[0].title}
                </h3>

                <p className="text-sm sm:text-base text-[#241418]/80 leading-relaxed mb-4">
                  {latestNews[0].spot}
                </p>

                {latestNews[0].location && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A1E2B]">
                    <MapPin className="w-3.5 h-3.5 text-[#C04A4A]" />
                    <span>{latestNews[0].location}</span>
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-[#E7B0B3]/40 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#7A1E2B] inline-flex items-center gap-1.5 group-hover:text-[#C04A4A] transition-colors">
                  <span>Haberi Oku</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </article>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestNews.map((item) => (
              <article
                key={item.id}
                onClick={() => onSelectNews(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectNews(item);
                  }
                }}
                className="bg-white rounded-3xl overflow-hidden border border-[#E7B0B3]/65 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1E2B]"
              >
                <div>
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#F6E9E9]">
                    <img
                      src={item.coverImage.src}
                      alt={item.coverImage.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider mb-2">
                      <span className="text-[#C04A4A]">{item.category}</span>
                      <span className="text-[#241418]/30">·</span>
                      <span className="inline-flex items-center gap-1 text-[#241418]/65 normal-case tracking-normal font-semibold">
                        <Calendar className="w-3 h-3 text-[#C04A4A]" />
                        <time dateTime={item.isoDate}>{item.dateLabel}</time>
                      </span>
                    </div>
                    <h3 className="font-bold text-lg text-[#241418] group-hover:text-[#7A1E2B] transition-colors leading-snug mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#241418]/75 line-clamp-2 leading-relaxed">
                      {item.spot}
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
        )}
      </div>
    </section>
  );
};

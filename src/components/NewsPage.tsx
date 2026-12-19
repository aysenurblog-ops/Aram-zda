import React, { useEffect, useState } from 'react';
import { ArrowRight, Calendar, MapPin, Newspaper, Search } from 'lucide-react';
import { NEWS_CATEGORIES, NEWS_ITEMS, NewsItem } from '../data/newsData';
import { NewsDetailPage } from './NewsDetailPage';

interface NewsPageProps {
  selectedNewsSlug?: string | null;
  onNewsSlugChange?: (slug: string | null) => void;
}

export const NewsPage: React.FC<NewsPageProps> = ({
  selectedNewsSlug,
  onNewsSlugChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeNews, setActiveNews] = useState<NewsItem | null>(() => {
    if (selectedNewsSlug) {
      return NEWS_ITEMS.find((n) => n.slug === selectedNewsSlug) || null;
    }
    return null;
  });

  useEffect(() => {
    if (selectedNewsSlug !== undefined) {
      if (selectedNewsSlug === null) {
        setActiveNews(null);
      } else {
        const found = NEWS_ITEMS.find((n) => n.slug === selectedNewsSlug) || null;
        setActiveNews(found);
      }
    }
  }, [selectedNewsSlug]);

  const handleOpenNews = (item: NewsItem) => {
    setActiveNews(item);
    onNewsSlugChange?.(item.slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseNews = () => {
    setActiveNews(null);
    onNewsSlugChange?.(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeNews) {
    return (
      <NewsDetailPage
        item={activeNews}
        onBack={handleCloseNews}
        onSelectNews={handleOpenNews}
      />
    );
  }

  const filteredNews = NEWS_ITEMS.filter((item) => {
    const matchesCat =
      selectedCategory === 'Tümü' || item.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.spot.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.location?.toLowerCase().includes(q) ?? false);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="py-10 lg:py-16 bg-[#F2F0EC] font-['Montserrat',sans-serif] min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <header className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7B0B3]/40 text-[#7A1E2B] text-xs font-bold uppercase tracking-wider mb-3">
            <Newspaper className="w-3.5 h-3.5 text-[#C04A4A]" />
            <span>Etkinlikler, Sempozyumlar & Gelişmeler</span>
          </div>
          <h1 className="font-extrabold text-3xl sm:text-5xl text-[#7A1E2B] leading-tight tracking-tight">
            Haberler
          </h1>
          <p className="text-base sm:text-lg text-[#241418]/80 mt-3 leading-relaxed">
            ARAMIZDA’nın katıldığı sempozyumlardan atölyelere, etkinlik duyurularından proje gelişmelerine kadar tüm güncel haberlerimiz.
          </p>
        </header>

        {/* Filter & Search Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {NEWS_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-[#7A1E2B] text-white shadow-sm'
                    : 'bg-white text-[#241418]/75 hover:bg-[#E7B0B3]/30 border border-[#E7B0B3]/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 text-[#241418]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Haber veya etkinlik ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-[#E7B0B3]/60 text-xs sm:text-sm text-[#241418] placeholder-[#241418]/40 focus:outline-none focus:ring-2 focus:ring-[#7A1E2B]/30"
            />
          </div>
        </div>

        {/* Editorial News Layout */}
        {filteredNews.length === 1 ? (
          /* Wide Editorial Feature Card when a single news item is shown */
          <article
            onClick={() => handleOpenNews(filteredNews[0])}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenNews(filteredNews[0]);
              }
            }}
            className="bg-white rounded-3xl overflow-hidden border border-[#E7B0B3]/65 shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1E2B]"
          >
            <div className="lg:col-span-7 overflow-hidden bg-[#F6E9E9]">
              <img
                src={filteredNews[0].coverImage.src}
                alt={filteredNews[0].coverImage.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full aspect-[3/2] object-cover group-hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold uppercase tracking-wider mb-3">
                  <span className="text-[#C04A4A]">{filteredNews[0].category}</span>
                  <span className="text-[#241418]/30">·</span>
                  <span className="inline-flex items-center gap-1 text-[#241418]/65 normal-case tracking-normal font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-[#C04A4A]" />
                    <time dateTime={filteredNews[0].isoDate}>
                      {filteredNews[0].dateLabel}
                    </time>
                  </span>
                </div>

                <h2 className="font-extrabold text-2xl sm:text-3xl text-[#241418] group-hover:text-[#7A1E2B] transition-colors leading-[1.2] mb-4">
                  {filteredNews[0].title}
                </h2>

                <p className="text-sm sm:text-base text-[#241418]/80 leading-relaxed mb-4">
                  {filteredNews[0].spot}
                </p>

                {filteredNews[0].location && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A1E2B]">
                    <MapPin className="w-3.5 h-3.5 text-[#C04A4A]" />
                    <span>{filteredNews[0].location}</span>
                  </p>
                )}
              </div>

              <div className="pt-5 border-t border-[#E7B0B3]/45 flex items-center justify-between">
                <span className="text-xs font-medium text-[#241418]/60">
                  {filteredNews[0].author}
                </span>
                <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#7A1E2B] group-hover:bg-[#C04A4A] text-white text-xs font-bold transition-colors whitespace-nowrap">
                  <span>Haberi Oku</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </article>
        ) : filteredNews.length > 1 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredNews.map((item) => (
              <article
                key={item.id}
                onClick={() => handleOpenNews(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenNews(item);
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
                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider mb-2.5">
                      <span className="text-[#C04A4A]">{item.category}</span>
                      <span className="text-[#241418]/30">·</span>
                      <span className="inline-flex items-center gap-1 text-[#241418]/65 normal-case tracking-normal font-semibold">
                        <Calendar className="w-3 h-3 text-[#C04A4A]" />
                        <time dateTime={item.isoDate}>{item.dateLabel}</time>
                      </span>
                    </div>

                    <h2 className="font-bold text-xl text-[#241418] group-hover:text-[#7A1E2B] transition-colors leading-snug mb-3">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed line-clamp-3">
                      {item.spot}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-5 pt-4 border-t border-[#E7B0B3]/40 flex items-center justify-between text-xs font-bold text-[#7A1E2B]">
                  <span>Haberi Oku</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#E7B0B3]/50">
            <p className="text-sm text-[#241418]/70">
              Seçtiğiniz kategori veya arama kriterine uygun haber bulunamadı.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Tümü');
                setSearchQuery('');
              }}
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

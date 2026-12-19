import React, { useState } from 'react';
import { BLOG_POSTS, BlogPost } from '../data/contentData';
import { Search, BookOpen, Clock, Calendar, User, ArrowRight, X, Sparkles, BookMarked } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  const categories = [
    'Tümü',
    'HIV ve AIDS',
    'Cinsel Sağlık',
    'Mitler ve Gerçekler',
    'Toplumsal Önyargılar',
    'Haklar ve Farkındalık',
    'Uzman Görüşleri'
  ];

  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesCat = selectedCategory === 'Tümü' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const featuredPost = BLOG_POSTS.find(p => p.featured) || BLOG_POSTS[0];

  return (
    <div className="py-10 lg:py-16 bg-[#F2F0EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7B0B3]/40 text-[#7A1E2B] text-xs font-bold uppercase tracking-wider mb-3">
            <BookMarked className="w-3.5 h-3.5 text-[#C04A4A]" />
            <span>Dijital Editoryal Dergi</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl text-[#7A1E2B] leading-tight">
            ARAMIZDA Blog & Makaleler
          </h1>
          <p className="text-base sm:text-lg text-[#241418]/80 mt-3 leading-relaxed">
            Bilimsel araştırmalar, cinsel haklar, ayrımcılıkla mücadele ve sağlık okuryazarlığı üzerine bağımsız editoryal içerikler.
          </p>
        </div>

        {/* Featured Story Box (Front-page salience) */}
        {selectedCategory === 'Tümü' && !searchQuery && (
          <div className="mb-14 bg-white rounded-3xl overflow-hidden border border-[#7A1E2B]/20 shadow-md relative group grid grid-cols-1 lg:grid-cols-12 items-center">
            {featuredPost.coverImage && (
              <div className="lg:col-span-6 aspect-video bg-[#F6E9E9] overflow-hidden order-1 lg:order-2">
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.coverAlt || featuredPost.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
            )}

            <div className={`${featuredPost.coverImage ? 'lg:col-span-6' : 'lg:col-span-12 max-w-3xl'} p-8 sm:p-10 lg:p-12 order-2 lg:order-1 relative z-10`}>
              <div className="flex items-center gap-2 text-xs font-bold text-[#C04A4A] uppercase tracking-wider mb-3">
                <span>ÖNE ÇIKAN MAKALE</span>
                <span>·</span>
                <span>{featuredPost.category}</span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl text-[#7A1E2B] group-hover:text-[#C04A4A] transition-colors leading-tight mb-4">
                {featuredPost.title}
              </h2>

              <p className="text-sm sm:text-base text-[#241418]/80 leading-relaxed mb-6 line-clamp-3">
                {featuredPost.excerpt}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E7B0B3]/40">
                <div className="flex items-center gap-3 text-xs text-[#241418]/70">
                  <span className="font-bold text-[#7A1E2B]">{featuredPost.author}</span>
                  <span>·</span>
                  <span>{featuredPost.date}</span>
                  <span>·</span>
                  <span>{featuredPost.readTime}</span>
                </div>

                <button
                  onClick={() => setActiveArticle(featuredPost)}
                  className="px-5 py-2.5 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer shadow-2xs group-hover:shadow-md"
                >
                  <span>Makaleyi Oku</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Category Filters and Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#E7B0B3]/40">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#7A1E2B] text-white shadow-sm'
                    : 'bg-white text-[#241418]/70 hover:bg-[#E7B0B3]/30 border border-[#E7B0B3]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 text-[#241418]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Yazılarda veya konularda ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-[#E7B0B3]/60 text-xs sm:text-sm text-[#241418] placeholder-[#241418]/40 focus:outline-none focus:ring-2 focus:ring-[#7A1E2B]/30"
            />
          </div>

        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#E7B0B3]/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {post.coverImage && (
                  <div
                    onClick={() => setActiveArticle(post)}
                    className="aspect-video w-full overflow-hidden bg-[#F6E9E9] border-b border-[#E7B0B3]/35 cursor-pointer"
                  >
                    <img
                      src={post.coverImage}
                      alt={post.coverAlt || post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                )}

                <div className="p-7 pb-0">
                  <div className="flex items-center justify-between text-xs text-[#241418]/60 mb-3">
                    <span className="font-bold text-[#C04A4A] uppercase tracking-wider text-[11px]">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 
                    onClick={() => setActiveArticle(post)}
                    className="font-heading font-bold text-xl text-[#241418] group-hover:text-[#7A1E2B] transition-colors leading-snug mb-3 cursor-pointer"
                  >
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="mx-7 pb-7 pt-4 border-t border-[#E7B0B3]/40 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[#7A1E2B]">{post.author}</p>
                  <p className="text-[11px] text-[#241418]/60">{post.date}</p>
                </div>

                <button
                  onClick={() => setActiveArticle(post)}
                  className="w-8 h-8 rounded-full bg-[#F2F0EC] group-hover:bg-[#7A1E2B] text-[#7A1E2B] group-hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Yazıyı Oku"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#E7B0B3]/50">
            <p className="text-sm text-[#241418]/70">Aradığın kategori veya anahtar kelimede yazı bulunamadı.</p>
            <button
              onClick={() => { setSelectedCategory('Tümü'); setSearchQuery(''); }}
              className="mt-3 text-xs font-bold text-[#7A1E2B] underline cursor-pointer"
            >
              Tüm Yazıları Göster
            </button>
          </div>
        )}

      </div>

      {/* Full Article Reading Modal */}
      {activeArticle && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
          role="dialog"
        >
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-10 shadow-2xl border border-[#E7B0B3]/60 relative">
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-6 right-6 p-2 rounded-full text-[#7A1E2B] hover:bg-[#E7B0B3]/30 cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-bold uppercase tracking-wider text-[#C04A4A] bg-[#F6E9E9] px-3 py-1 rounded-full">
              {activeArticle.category}
            </span>

            <h1 className="font-display text-2xl sm:text-4xl text-[#7A1E2B] mt-4 mb-3 leading-tight">
              {activeArticle.title}
            </h1>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#241418]/60 pb-6 mb-6 border-b border-[#E7B0B3]/40">
              <span className="font-semibold text-[#7A1E2B]">{activeArticle.author} ({activeArticle.authorRole})</span>
              <span>·</span>
              <span>{activeArticle.date}</span>
              <span>·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            {activeArticle.coverImage && (
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-[#F6E9E9] border border-[#E7B0B3]/40 mb-7">
                <img
                  src={activeArticle.coverImage}
                  alt={activeArticle.coverAlt || activeArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="prose text-sm sm:text-base text-[#241418]/85 leading-relaxed space-y-4">
              {activeArticle.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Scientific Sources Box */}
            <div className="mt-8 p-6 rounded-2xl bg-[#F2F0EC] border border-[#E7B0B3]/60">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7A1E2B] mb-2 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#C04A4A]" />
                Bilimsel Kaynaklar & Referanslar
              </p>
              <ul className="space-y-1.5 text-xs text-[#241418]/70">
                {activeArticle.sources.map((src, i) => (
                  <li key={i} className="list-disc list-inside">
                    {src}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={() => setActiveArticle(null)}
                className="px-6 py-2.5 rounded-xl bg-[#7A1E2B] text-white text-xs sm:text-sm font-semibold hover:bg-[#C04A4A] transition-colors cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InfoCardsSection } from './components/InfoCardsSection';
import { QuizSection } from './components/QuizSection';
import { ExpertSlider } from './components/ExpertSlider';
import { CampaignGallery } from './components/CampaignGallery';
import { HivHealthPage } from './components/HivHealthPage';
import { ExpertsPage } from './components/ExpertsPage';
import { StoriesPage } from './components/StoriesPage';
import { PreventionTestPage } from './components/PreventionTestPage';
import { BlogPage } from './components/BlogPage';
import { AboutPage } from './components/AboutPage';
import { NewsPage } from './components/NewsPage';
import { HomeNewsSection } from './components/HomeNewsSection';
import { TimelineSection } from './components/TimelineSection';
import { PublicationsSection } from './components/PublicationsSection';
import { SocialMediaSection } from './components/SocialMediaSection';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { EmergencyPepModal } from './components/EmergencyPepModal';
import { ExpertInterview, EXPERT_INTERVIEWS } from './data/contentData';
import { NEWS_ITEMS } from './data/newsData';
import { Heart, ArrowRight, BookOpen } from 'lucide-react';

function getInitialExpertSlug(): string | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('uzman');
  if (slug && EXPERT_INTERVIEWS.some((e) => e.slug === slug)) {
    return slug;
  }
  return null;
}

function getInitialNewsSlug(): string | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('haber');
  if (slug && NEWS_ITEMS.some((n) => n.slug === slug)) {
    return slug;
  }
  return null;
}

export default function App() {
  const initialExpertSlug = getInitialExpertSlug();
  const initialNewsSlug = getInitialNewsSlug();
  const [activeTab, setActiveTab] = useState<string>(
    initialNewsSlug ? 'news' : initialExpertSlug ? 'experts' : 'home'
  );
  const [selectedExpertSlug, setSelectedExpertSlug] = useState<string | null>(initialExpertSlug);
  const [selectedNewsSlug, setSelectedNewsSlug] = useState<string | null>(initialNewsSlug);
  const [selectedInterview, setSelectedInterview] = useState<ExpertInterview | null>(null);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState<boolean>(false);

  // Sync browser back/forward navigation for shareable expert & news URLs
  useEffect(() => {
    const handlePopState = () => {
      const expertSlug = getInitialExpertSlug();
      const newsSlug = getInitialNewsSlug();
      setSelectedExpertSlug(expertSlug);
      setSelectedNewsSlug(newsSlug);
      if (newsSlug) {
        setActiveTab('news');
      } else if (expertSlug) {
        setActiveTab('experts');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleExpertSlugChange = (slug: string | null) => {
    setSelectedExpertSlug(slug);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (slug) {
        url.searchParams.set('uzman', slug);
        url.searchParams.delete('haber');
      } else {
        url.searchParams.delete('uzman');
      }
      window.history.pushState({}, '', url.toString());
    }
  };

  const handleNewsSlugChange = (slug: string | null) => {
    setSelectedNewsSlug(slug);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (slug) {
        url.searchParams.set('haber', slug);
        url.searchParams.delete('uzman');
      } else {
        url.searchParams.delete('haber');
      }
      window.history.pushState({}, '', url.toString());
    }
  };

  // Sync scroll on tab switch
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab !== 'experts' && selectedExpertSlug) {
      handleExpertSlugChange(null);
    }
    if (tab !== 'news' && selectedNewsSlug) {
      handleNewsSlugChange(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuiz = () => {
    if (activeTab !== 'home') {
      setActiveTab('home');
      setTimeout(() => {
        const el = document.getElementById('mini-quiz-section');
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById('mini-quiz-section');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F0EC] text-[#241418] font-sans selection:bg-[#E7B0B3] selection:text-[#7A1E2B]">
      
      {/* 3-Zone Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <div>
            {/* 1. Hero Section */}
            <HeroSection
              onExploreClick={() => handleTabChange('hiv-health')}
              onListenExpertsClick={() => handleTabChange('experts')}
              onStartQuizClick={handleStartQuiz}
            />

            {/* 2. Interactive Info Cards */}
            <InfoCardsSection onNavigateTab={handleTabChange} />

            {/* 3. “Doğru mu, Yanlış mı?” Mini Test */}
            <QuizSection />

            {/* 4. Dünden Bugüne — HIV ve AIDS Tarihçesi (Ön İzleme) */}
            <TimelineSection
              mode="preview"
              onOpenFullPage={() => handleTabChange('timeline')}
            />

            {/* 5. Uzmanlarla Konuşuyoruz — Video & Yazılı Röportajlar */}
            <ExpertSlider
              onSelectInterview={(item) => {
                if (item.isEditorialGuide || !item.isExample || (item.articles && item.articles.length > 0)) {
                  setActiveTab('experts');
                  handleExpertSlugChange(item.slug);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  setSelectedInterview(item);
                }
              }}
              onViewAllExperts={() => handleTabChange('experts')}
            />

            {/* 6. Basılı Yayınlarımız — Dergi & Broşür (Ön İzleme) */}
            <PublicationsSection
              mode="preview"
              onOpenFullPage={() => handleTabChange('publications')}
            />

            {/* 6b. ARAMIZDA'dan Haberler */}
            <HomeNewsSection
              onSelectNews={(item) => {
                setActiveTab('news');
                handleNewsSlugChange(item.slug);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onViewAllNews={() => handleTabChange('news')}
            />

            {/* 7. Campaign Awareness Gallery */}
            <CampaignGallery />

            {/* 8. Editorial Community Spotlight & Blog/About Previews */}
            <section className="py-16 bg-[#F2F0EC] border-b border-[#E7B0B3]/40">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                <div className="bg-white rounded-3xl overflow-hidden border border-[#E7B0B3]/60 shadow-md grid grid-cols-1 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-5 aspect-video lg:aspect-auto lg:h-full bg-[#F6E9E9] overflow-hidden">
                    <img
                      src="/assets/illustrations/aramizda-dayanisma.png"
                      alt="Birbirine destek olan insanları simgeleyen dayanışma illüstrasyonu"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C04A4A]">
                      HİKÂYELER & DAYANIŞMA
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] mt-1 mb-3">
                      Bilgi paylaşılır, önyargı birlikte aşılır.
                    </h3>
                    <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed mb-6">
                      HIV ile yaşayan bireylerin deneyimlerini görünür kılan temsili anlatıları, duygusal destek yaklaşımlarını ve güvenli iletişim alanlarını keşfet.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-3">
                      <button
                        onClick={() => handleTabChange('stories')}
                        className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs sm:text-sm font-semibold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Heart className="w-4 h-4 fill-current text-[#F08A5D]" />
                        <span>Hikâyeler ve Dayanışma</span>
                      </button>
                      <button
                        onClick={() => handleTabChange('prevention-test')}
                        className="w-full sm:w-auto px-5 py-3 rounded-xl border border-[#E7B0B3] hover:bg-[#F6E9E9] text-xs sm:text-sm font-semibold text-[#7A1E2B] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Anonim Test Noktaları</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Compact Previews for Blog & Hakkımızda */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-3xl p-7 border border-[#E7B0B3]/60 flex flex-col justify-between gap-5">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-2">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Editoryal Blog</span>
                      </span>
                      <h3 className="font-heading font-bold text-xl text-[#7A1E2B] mb-2">
                        Bilimsel Rehberler ve Makaleler
                      </h3>
                      <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed">
                        HIV ve AIDS, cinsel sağlık, mitler ve gerçekler ile haklar ve farkındalık üzerine hazırladığımız yazıları keşfet.
                      </p>
                    </div>
                    <button
                      onClick={() => handleTabChange('blog')}
                      className="self-start inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#7A1E2B] hover:text-[#C04A4A] cursor-pointer"
                    >
                      <span>Blog Yazılarını Gör</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="bg-white rounded-3xl p-7 border border-[#E7B0B3]/60 flex flex-col justify-between gap-5">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#C04A4A] mb-2 block">
                        Hakkımızda
                      </span>
                      <h3 className="font-heading font-bold text-xl text-[#7A1E2B] mb-2">
                        Bazı şeyler aramızda kalmamalı.
                      </h3>
                      <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed">
                        ARAMIZDA sosyal farkındalık projesinin hikâyesini, amacını ve yargısız anonim soru kutumuzu incele.
                      </p>
                    </div>
                    <button
                      onClick={() => handleTabChange('about')}
                      className="self-start inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#7A1E2B] hover:text-[#C04A4A] cursor-pointer"
                    >
                      <span>Projeyi Tanı</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 9. Social Media Section (Before Footer) */}
            <SocialMediaSection />
          </div>
        )}

        {/* Tab 2: HIV ve AIDS */}
        {activeTab === 'hiv-health' && <HivHealthPage />}

        {/* Tab 3: Dünden Bugüne */}
        {activeTab === 'timeline' && <TimelineSection mode="full" />}

        {/* Tab 4: Uzmanlarla Konuşuyoruz */}
        {activeTab === 'experts' && (
          <ExpertsPage
            selectedExpertSlug={selectedExpertSlug}
            onExpertSlugChange={handleExpertSlugChange}
          />
        )}

        {/* Tab 5: Basılı Yayınlarımız */}
        {activeTab === 'publications' && <PublicationsSection mode="full" />}

        {/* Tab 6: Hikâyeler */}
        {activeTab === 'stories' && <StoriesPage />}

        {/* Tab 7: Korunma ve Test */}
        {activeTab === 'prevention-test' && <PreventionTestPage />}

        {/* Tab 8: Blog */}
        {activeTab === 'blog' && <BlogPage />}

        {/* Tab 9: Haberler */}
        {activeTab === 'news' && (
          <NewsPage
            selectedNewsSlug={selectedNewsSlug}
            onNewsSlugChange={handleNewsSlugChange}
          />
        )}

        {/* Tab 10: Hakkımızda */}
        {activeTab === 'about' && <AboutPage />}
      </main>

      {/* Global Footer */}
      <Footer
        onNavigateTab={handleTabChange}
        onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)}
      />

      {/* Video Modal (when user clicks an interview from slider or list) */}
      <VideoModal
        interview={selectedInterview}
        onClose={() => setSelectedInterview(null)}
      />

      {/* Emergency PEP 72h Modal */}
      <EmergencyPepModal
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
        onNavigateToPrevention={() => handleTabChange('prevention-test')}
      />

    </div>
  );
}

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
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { EmergencyPepModal } from './components/EmergencyPepModal';
import { ExpertInterview, EXPERT_INTERVIEWS } from './data/contentData';
import { Heart, ArrowRight, ShieldCheck, Sparkles, MessageCircle } from 'lucide-react';

function getInitialExpertSlug(): string | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('uzman');
  if (slug && EXPERT_INTERVIEWS.some((e) => e.slug === slug)) {
    return slug;
  }
  return null;
}

export default function App() {
  const initialExpertSlug = getInitialExpertSlug();
  const [activeTab, setActiveTab] = useState<string>(initialExpertSlug ? 'experts' : 'home');
  const [selectedExpertSlug, setSelectedExpertSlug] = useState<string | null>(initialExpertSlug);
  const [selectedInterview, setSelectedInterview] = useState<ExpertInterview | null>(null);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState<boolean>(false);

  // Sync browser back/forward navigation for shareable expert profile URLs
  useEffect(() => {
    const handlePopState = () => {
      const slug = getInitialExpertSlug();
      setSelectedExpertSlug(slug);
      if (slug) {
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
      } else {
        url.searchParams.delete('uzman');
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

            {/* 4. Expert Video Interviews Slider */}
            <ExpertSlider
              onSelectInterview={(item) => {
                if (!item.isExample || (item.articles && item.articles.length > 0)) {
                  setActiveTab('experts');
                  handleExpertSlugChange(item.slug);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  setSelectedInterview(item);
                }
              }}
              onViewAllExperts={() => handleTabChange('experts')}
            />

            {/* 5. Campaign Awareness Gallery */}
            <CampaignGallery />

            {/* 6. Editorial Community Spotlight Callout */}
            <section className="py-16 bg-[#F2F0EC]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E7B0B3]/60 shadow-md flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="max-w-xl">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C04A4A]">
                      GERÇEK YAŞAMLAR & DAYANIŞMA
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] mt-1 mb-3">
                      “Teşhis aldığımda hayatım bitti sanmıştım. Oysa sadece yeni başlamıştı.”
                    </h3>
                    <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed">
                      HIV ile yaşayan bireylerin samimi, yargısız ve güçlendirici deneyimlerini oku; dayanışmanın korkudan nasıl daha güçlü olduğunu gör.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
                    <button
                      onClick={() => handleTabChange('stories')}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs sm:text-sm font-semibold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Heart className="w-4 h-4 fill-current text-[#F08A5D]" />
                      <span>Hikâyeleri Oku</span>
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
            </section>
          </div>
        )}

        {/* Tab 2: HIV ve Cinsel Sağlık */}
        {activeTab === 'hiv-health' && <HivHealthPage />}

        {/* Tab 3: Uzmanlarla Konuşuyoruz */}
        {activeTab === 'experts' && (
          <ExpertsPage
            selectedExpertSlug={selectedExpertSlug}
            onExpertSlugChange={handleExpertSlugChange}
          />
        )}

        {/* Tab 4: Hikâyeler */}
        {activeTab === 'stories' && <StoriesPage />}

        {/* Tab 5: Korunma ve Test */}
        {activeTab === 'prevention-test' && <PreventionTestPage />}

        {/* Tab 6: Blog */}
        {activeTab === 'blog' && <BlogPage />}

        {/* Tab 7: Hakkımızda */}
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

import React, { useState } from 'react';
import { LIVING_STORIES, LivingStory } from '../data/contentData';
import { Heart, ShieldCheck, Lock, Sparkles, BookOpen, MessageCircle, X, Send, CheckCircle2 } from 'lucide-react';

export const StoriesPage: React.FC = () => {
  const [selectedStory, setSelectedStory] = useState<LivingStory | null>(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [storySubmitted, setStorySubmitted] = useState(false);
  const [anonStoryInput, setAnonStoryInput] = useState({
    pseudonym: '',
    topic: 'Yaşam Deneyimi & Tanı',
    message: ''
  });

  const handleSubmitStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!anonStoryInput.message.trim()) return;
    setStorySubmitted(true);
    setTimeout(() => {
      setStorySubmitted(false);
      setIsSubmitModalOpen(false);
      setAnonStoryInput({ pseudonym: '', topic: 'Yaşam Deneyimi & Tanı', message: '' });
    }, 2800);
  };

  return (
    <div className="py-10 lg:py-16 bg-[#F2F0EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Visual Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7B0B3]/40 text-[#7A1E2B] text-xs font-bold uppercase tracking-wider mb-3">
              <Heart className="w-3.5 h-3.5 text-[#C04A4A] fill-current" />
              <span>Dayanışma ve Deneyim Alanı</span>
            </div>
            
            <h1 className="font-display text-3xl sm:text-5xl text-[#7A1E2B] leading-tight">
              Hikâyeler: Yalnız Değilsin
            </h1>
            
            <p className="text-base sm:text-lg text-[#241418]/80 mt-3 leading-relaxed">
              Tanı sürecinden tedaviye, ilişkilerden toplumsal önyargılarla baş etmeye uzanan deneyimleri görünür kılan güvenli dayanışma alanı.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setIsSubmitModalOpen(true)}
                className="px-5 py-3 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Anonim Deneyimini Paylaş</span>
              </button>
            </div>
          </div>

          <figure className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border-2 border-white shadow-xl aspect-video bg-[#F6E9E9]">
              <img
                src="/assets/illustrations/aramizda-dayanisma.png"
                alt="Dayanışma ve birbirini yargılamadan dinlemeyi simgeleyen illüstrasyon"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="text-[11px] text-[#241418]/60 mt-2 text-right italic">
              Editoryal illüstrasyon — HIV ile yaşayan gerçek kişileri temsil etmez.
            </figcaption>
          </figure>
        </div>

        {/* Ethical & Privacy Standards Box */}
        <div className="mb-12 p-6 rounded-3xl bg-white border border-[#E7B0B3]/60 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#E7B0B3]/30 text-[#7A1E2B] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-[#7A1E2B]" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-[#7A1E2B]">
                Kişisel Veri Gizliliği, Anonimlik ve Açık Rıza İlkesi
              </h3>
              <p className="text-xs text-[#241418]/70 mt-1 max-w-2xl leading-relaxed">
                Gerçek yaşam tanıklıkları yalnızca kişilerin açık rızası ve kimliksizleştirme onayıyla yayımlanır. Aşağıdaki üç kart, onaylanmış tanıklıklar eklenene kadar süreci anlatan <strong>temsili editoryal senaryolar</strong> olarak sunulmaktadır.
              </p>
            </div>
          </div>
          <div className="text-xs font-semibold text-[#C04A4A] bg-[#F6E9E9] px-3.5 py-1.5 rounded-xl shrink-0">
            Açık Rıza Esaslı
          </div>
        </div>

        {/* Emotional Support & Social Solidarity Visual Band */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          <div className="bg-white rounded-3xl overflow-hidden border border-[#E7B0B3]/60 shadow-sm">
            <div className="aspect-video w-full bg-[#F6E9E9] overflow-hidden">
              <img
                src="/assets/illustrations/aramizda-psikoloji.png"
                alt="Duygusal destek ve psikolojik iyi oluşu temsil eden illüstrasyon"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-7">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#C04A4A] mb-1">
                Duygusal Destek
              </p>
              <h2 className="font-heading font-bold text-xl text-[#7A1E2B] mb-2">
                Zor duyguları tek başına taşımak zorunda değilsin
              </h2>
              <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed">
                Tanı sonrası kaygı ve belirsizlikle baş etmede bilimsel bilgiye ulaşmak, ruh sağlığı desteği almak ve yargısız bir ortamda konuşabilmek büyük fark yaratır.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden border border-[#E7B0B3]/60 shadow-sm">
            <div className="aspect-video w-full bg-[#F6E9E9] overflow-hidden">
              <img
                src="/assets/illustrations/aramizda-damgalama.png"
                alt="Toplumsal önyargıların ve damgalayıcı dilin dönüşümünü simgeleyen illüstrasyon"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-7">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#C04A4A] mb-1">
                Toplumsal Dayanışma
              </p>
              <h2 className="font-heading font-bold text-xl text-[#7A1E2B] mb-2">
                Önyargıyı kırmak hepimizin ortak sorumluluğu
              </h2>
              <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed">
                Etiketleyici olmayan, insan odaklı bir dil kullanmak; HIV ile yaşayan bireylerin kendini gizlemek zorunda kalmadığı kapsayıcı bir toplumun ilk adımıdır.
              </p>
            </div>
          </div>
        </div>

        {/* Stories Grid Heading */}
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#C04A4A]">
            Temsili Editoryal Senaryolar
          </p>
          <h2 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] mt-1">
            Sık Karşılaşılan Deneyim Başlıkları
          </h2>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {LIVING_STORIES.map((story) => (
            <div
              key={story.id}
              className="bg-white rounded-3xl p-7 border border-[#E7B0B3]/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Tag & Reading Time */}
                <div className="flex items-center justify-between text-xs text-[#241418]/60 mb-4 gap-2">
                  <span className="font-bold text-[#7A1E2B] uppercase tracking-wider text-[10px]">
                    {story.tag}
                  </span>
                  <span className="shrink-0">{story.readTime}</span>
                </div>

                {/* Story Title */}
                <h3 className="font-heading font-bold text-xl text-[#241418] group-hover:text-[#7A1E2B] transition-colors leading-snug mb-3">
                  {story.title}
                </h3>

                {/* Excerpt */}
                <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed mb-6">
                  {story.excerpt}
                </p>

                {/* Highlight Quote */}
                <div className="p-4 rounded-2xl bg-[#F6E9E9] border border-[#E7B0B3]/60 mb-6">
                  <p className="text-xs font-semibold text-[#7A1E2B]">
                    “{story.keyMessage}”
                  </p>
                </div>
              </div>

              {/* Footer Info */}
              <div className="pt-5 border-t border-[#E7B0B3]/40 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[#241418]">
                    {story.pseudonym}
                  </p>
                  <p className="text-[11px] text-[#241418]/60">
                    {story.isIllustrative ? 'Gerçek tanıklık değildir' : `${story.diagnosisYears} yıldır HIV ile yaşıyor · ${story.location}`}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedStory(story)}
                  className="px-3.5 py-1.5 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Oku
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Story Reader Modal */}
      {selectedStory && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
          role="dialog"
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-[#E7B0B3]/60 relative">
            <button
              onClick={() => setSelectedStory(null)}
              className="absolute top-6 right-6 p-2 rounded-full text-[#7A1E2B] hover:bg-[#E7B0B3]/30 cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-bold uppercase tracking-wider text-[#C04A4A] bg-[#F6E9E9] px-3 py-1 rounded-full">
              {selectedStory.tag}
            </span>

            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#7A1E2B] mt-3 mb-2">
              {selectedStory.title}
            </h2>

            <p className="text-xs text-[#241418]/60 mb-6">
              {selectedStory.isIllustrative
                ? `${selectedStory.pseudonym} — Gerçek bir kişi tanıklığı değildir; editoryal bilgilendirme amaçlı senaryodur.`
                : `Anlatan: ${selectedStory.pseudonym} (${selectedStory.age}) · ${selectedStory.diagnosisYears} yıllık deneyim · ${selectedStory.location}`}
            </p>

            <div className="prose text-sm text-[#241418]/85 leading-relaxed space-y-4 whitespace-pre-line border-t border-[#E7B0B3]/40 pt-4">
              {selectedStory.fullStory}
            </div>

            <div className="mt-8 p-5 rounded-2xl bg-[#F6E9E9] border border-[#E7B0B3]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7A1E2B] mb-1">
                Kişisel Mesaj & Tavsiye
              </p>
              <p className="text-sm font-medium text-[#241418]">
                “{selectedStory.keyMessage}”
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedStory(null)}
                className="px-5 py-2.5 rounded-xl bg-[#7A1E2B] text-white text-xs font-semibold hover:bg-[#C04A4A] transition-colors cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Anonymous Story Submission Modal */}
      {isSubmitModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
          role="dialog"
        >
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E7B0B3]/60 relative">
            <button
              onClick={() => setIsSubmitModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full text-[#7A1E2B] hover:bg-[#E7B0B3]/30 cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-heading font-bold text-2xl text-[#7A1E2B] mb-2">
              Anonim Deneyimini Paylaş
            </h3>
            <p className="text-xs text-[#241418]/70 mb-6 leading-relaxed">
              Kimlik, e-posta veya telefon bilgisi istenmez. Yazdıkların editoryal ekibimiz tarafından damgalamasız dil kontrolünden geçirildikten sonra anonim olarak ilham olmak üzere değerlendirilir.
            </p>

            {storySubmitted ? (
              <div className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-200">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <h4 className="font-bold text-emerald-900 text-base">Paylaşımın Alındı</h4>
                <p className="text-xs text-emerald-800 mt-1">
                  Cesaretin ve dayanışman için teşekkür ederiz. Bazı şeyler aramızda kalmamalı.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitStory} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#7A1E2B] uppercase mb-1">
                    Kullanmak İstediğin Takma İsim (Rumuz)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Deniz, Rüzgar veya Yağmur"
                    value={anonStoryInput.pseudonym}
                    onChange={(e) => setAnonStoryInput({ ...anonStoryInput, pseudonym: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F2F0EC] border border-[#E7B0B3]/60 text-xs sm:text-sm text-[#241418] focus:outline-none focus:ring-2 focus:ring-[#7A1E2B]/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#7A1E2B] uppercase mb-1">
                    Konu Başlığı
                  </label>
                  <select
                    value={anonStoryInput.topic}
                    onChange={(e) => setAnonStoryInput({ ...anonStoryInput, topic: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F2F0EC] border border-[#E7B0B3]/60 text-xs sm:text-sm text-[#241418] focus:outline-none focus:ring-2 focus:ring-[#7A1E2B]/30"
                  >
                    <option>Yaşam Deneyimi & Tanı</option>
                    <option>B=B ve İlişkiler</option>
                    <option>Toplumsal Önyargılarla Mücadele</option>
                    <option>Akran Dayanışması ve Umut</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#7A1E2B] uppercase mb-1">
                    Deneyimin ve Mesajın
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="İlk öğrendiğinde ne hissettin? Hayatında ne değişti ve benzer durumdaki bir gence ne söylemek istersin?.."
                    value={anonStoryInput.message}
                    onChange={(e) => setAnonStoryInput({ ...anonStoryInput, message: e.target.value })}
                    className="w-full p-4 rounded-xl bg-[#F2F0EC] border border-[#E7B0B3]/60 text-xs sm:text-sm text-[#241418] focus:outline-none focus:ring-2 focus:ring-[#7A1E2B]/30"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsSubmitModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-[#241418]/70 hover:text-[#241418]"
                  >
                    Vazgeç
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#7A1E2B] text-white text-xs font-semibold hover:bg-[#C04A4A] transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Güvenle Gönder</span>
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { Heart, Sparkles, ShieldCheck, Users, Mail, MessageSquare, Send, CheckCircle2, Lock } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const [questionText, setQuestionText] = useState('');
  const [questionCategory, setQuestionCategory] = useState('HIV & Bulaşma Yolları');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setQuestionText('');
    }, 3500);
  };

  return (
    <div className="py-10 lg:py-16 bg-[#F2F0EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7B0B3]/40 text-[#7A1E2B] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C04A4A]" />
            <span>Misyonumuz ve Değerlerimiz</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl text-[#7A1E2B] leading-tight">
            Bazı şeyler aramızda kalmamalı.
          </h1>
          <p className="text-base sm:text-lg text-[#241418]/80 mt-3 leading-relaxed">
            ARAMIZDA; HIV/AIDS, cinsel yolla bulaşan enfeksiyonlar (CYBE), korunma yöntemleri ve cinsel sağlık hakkında doğru bilgiye erişimi kolaylaştırmayı amaçlayan bağımsız bir sosyal farkındalık platformudur.
          </p>
        </div>

        {/* 3 Foundation Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-3xl p-8 border border-[#E7B0B3]/60 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#7A1E2B]/10 text-[#7A1E2B] flex items-center justify-center font-display text-xl mb-4">
              01
            </div>
            <h3 className="font-heading font-bold text-xl text-[#7A1E2B] mb-2">
              Korku Değil, Bilgi
            </h3>
            <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed">
              Cinsel sağlığı korkutucu metaforlarla değil, güncel tıp bilimi ve kanıta dayalı verilerle ele alıyoruz. Bilgi, anksiyetenin ve tabuların en güçlü panzehiridir.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-[#E7B0B3]/60 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#C04A4A]/10 text-[#C04A4A] flex items-center justify-center font-display text-xl mb-4">
              02
            </div>
            <h3 className="font-heading font-bold text-xl text-[#7A1E2B] mb-2">
              Yargısız & Kapsayıcı Dil
            </h3>
            <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed">
              Bireyleri sağlık durumları, cinsel yönelimleri veya geçmişleri üzerinden etiketlemeyen, eşitlikçi ve kapsayıcı bir iletişim dilini benimsiyoruz.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-[#E7B0B3]/60 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#F08A5D]/15 text-[#F08A5D] flex items-center justify-center font-display text-xl mb-4">
              03
            </div>
            <h3 className="font-heading font-bold text-xl text-[#7A1E2B] mb-2">
              Sıfır Kişisel Veri Toplama
            </h3>
            <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed">
              Ziyaretçilerimizden hiçbir kişisel kimlik, e-posta veya hassas sağlık verisi talep etmiyoruz. Platformumuz tamamen anonim ve açık erişimlidir.
            </p>
          </div>
        </div>

        {/* Target Audience & Communication Approach */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#7A1E2B]/20 shadow-md mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#C04A4A]">
                HEDEF KİTLE VE YAKLAŞIM
              </span>
              <h2 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] mt-2 mb-4">
                Genç yetişkinler için samimi, dijital ve modern bir kaynak
              </h2>
              <p className="text-sm text-[#241418]/80 leading-relaxed mb-4">
                Öncelikli hedef kitlemiz 18–30 yaş arası gençler ve cinsel sağlığı hakkında güvenilir, utandırılmadan yanıt arayan herkestir.
              </p>
              <p className="text-sm text-[#241418]/80 leading-relaxed">
                Klasik hastane koridorlarının soğuk ve korkutucu havası yerine; bir sanat galerisinin, modern bir derginin ve güvenli bir arkadaş sohbetinin sıcaklığını taşıyoruz.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[#F6E9E9] border border-[#E7B0B3]/60 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="bg-white/90 px-3.5 py-2.5 rounded-xl border border-white shadow-xs shrink-0 self-start sm:self-center">
                  <img
                    src="/assets/aistudio/aramizda-logo_96889d44.png"
                    alt="ARAMIZDA Logo"
                    className="h-8 w-auto object-contain"
                  />
                </div>
                <div>
                  <p className="font-bold text-xs uppercase text-[#7A1E2B] mb-0.5">Logo Hikâyemiz ve Sembolizm</p>
                  <p className="text-xs text-[#241418]/75 leading-relaxed">
                    Logo merkezinde birbiriyle kesişen iki insan figürü; diyaloğu, kırılan tabuları ve korkunun yerini alan şefkatli dayanışmayı simgeler.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F6E9E9] border border-[#E7B0B3]/60">
                <p className="font-bold text-xs uppercase text-[#7A1E2B] mb-0.5">Tıbbi İçerik Denetimi</p>
                <p className="text-xs text-[#241418]/75">
                  Platformumuzda yer alan tüm tıbbi rehberler Enfeksiyon Hastalıkları uzmanları ve halk sağlığı danışmanları tarafından bilimsel olarak doğrulanır.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F6E9E9] border border-[#E7B0B3]/60">
                <p className="font-bold text-xs uppercase text-[#7A1E2B] mb-0.5">Hasta ve İnsan Hakları</p>
                <p className="text-xs text-[#241418]/75">
                  HIV ile yaşayan bireylerin iş hayatında, sağlık kurumlarında ve sosyal yaşamda maruz kaldığı ayrımcılığa karşı hak temelli mücadeleyi savunuruz.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Real Project Team Photo */}
        <div className="bg-white rounded-3xl overflow-hidden border border-[#E7B0B3]/60 shadow-sm mb-16 grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 aspect-[16/10] bg-[#F6E9E9] overflow-hidden">
            <img
              src="/assets/aistudio/son_foto_ea030844.JPG"
              alt="ARAMIZDA ekibi — Üsküdar Üniversitesi VI. Üreme Sağlığı Sergisi ve HIV/AIDS Farkındalığı Sempozyumu"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C04A4A]">
              Sahadan Kare
            </span>
            <h2 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] mt-2 mb-3">
              Konuşarak değişen bir topluluk için bir aradayız
            </h2>
            <p className="text-xs sm:text-sm text-[#241418]/80 leading-relaxed">
              Üsküdar Üniversitesi'nde düzenlenen VI. Üreme Sağlığı Sergisi ve HIV/AIDS Farkındalığı Sempozyumu'nda ARAMIZDA projesini öğrenciler ve akademisyenlerle paylaştık.
            </p>
          </div>
        </div>

        {/* Anonymous Question Box */}
        <div className="bg-gradient-to-br from-[#7A1E2B] to-[#C04A4A] rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider mb-4">
              <Lock className="w-3.5 h-3.5 text-[#F08A5D]" />
              <span>%100 Anonim Soru Kutusu</span>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl leading-tight mb-3">
              Aklına takılanı çekinmeden sor.
            </h2>
            <p className="text-xs sm:text-sm text-[#F2F0EC]/85 leading-relaxed mb-6">
              İsmini, e-postanı veya telefonunu vermene gerek yok. Sorular gizlilikle uzman kurulumuza iletilir ve sıkça sorulan sorular bölümümüzde anonim olarak yanıtlanır.
            </p>

            {isSubmitted ? (
              <div className="p-6 rounded-2xl bg-white/20 border border-white/30 backdrop-blur-md animate-fadeIn">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-8 h-8 text-[#F08A5D]" />
                  <div>
                    <h4 className="font-bold text-base">Sorun Güvenle İletildi</h4>
                    <p className="text-xs text-[#F2F0EC]/80 mt-0.5">
                      Uzman kurulumuz sorunu inceleyip platformdaki ilgili rehberlere veya SSS alanına anonim olarak dahil edecektir.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleQuestionSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#E7B0B3] mb-1">
                      Konu Alanı
                    </label>
                    <select
                      value={questionCategory}
                      onChange={(e) => setQuestionCategory(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-white/10 border border-white/20 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/40 [&>option]:text-[#241418]"
                    >
                      <option>HIV & Bulaşma Yolları</option>
                      <option>B=B (Belirlenemeyen = Bulaştırmayan)</option>
                      <option>Şüpheli Temas ve Test Zamanı</option>
                      <option>PrEP ve PEP İlaçları</option>
                      <option>Toplumsal Önyargılar & Haklar</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#E7B0B3] mb-1">
                    Sorun veya Paylaşmak İstediğin Durum
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Merak ettiğin, kimseye soramadığın veya teyit etmek istediğin soruyu buraya yaz..."
                    value={questionText}
                    onChange={(e) => setQuestionText(e.target.value)}
                    className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-xs sm:text-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/40"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#F08A5D] hover:bg-white hover:text-[#7A1E2B] text-[#241418] text-xs sm:text-sm font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Anonim Olarak Gönder</span>
                </button>
              </form>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

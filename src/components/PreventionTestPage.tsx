import React, { useState } from 'react';
import { TESTING_CENTERS } from '../data/contentData';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Phone, 
  Calendar, 
  HelpCircle, 
  Sparkles, 
  Check, 
  AlertTriangle,
  Info
} from 'lucide-react';

export const PreventionTestPage: React.FC = () => {
  const [selectedExposureWindow, setSelectedExposureWindow] = useState<string>('72h');
  const [selectedCityFilter, setSelectedCityFilter] = useState<string>('Tümü');

  const exposureWindows = [
    {
      id: '72h',
      label: 'İlk 72 Saat (Acil Durum)',
      badge: 'KRİTİK ZAMAN PENCERESİ',
      badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
      title: 'Hemen Temas Sonrası Profilaksi (PEP) Başlanmalı',
      action: 'Zaman kaybetmeden en yakın Şehir Hastanesi veya Eğitim Araştırma Hastanesi Acil Servisine / Enfeksiyon Hastalıkları kliniğine başvurun.',
      details: [
        'PEP, şüpheli temastan sonra virüsün vücutta tutunmasını engelleyen 28 günlük ilaç tedavisidir.',
        'İlk 24 saat içinde başlanması en yüksek korumayı sağlar, 72 saatten sonra etkinliği yoktur.',
        'Hekime korunmasız temas veya kondom yırtılması yaşadığınızı açıkça belirtin.'
      ]
    },
    {
      id: '14d',
      label: '14 - 21 Gün Önce',
      badge: 'ERKEN PENCERE',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
      title: '4. Kuşak Kombine (Ag/Ab) Testi Sinyal Vermeye Başlar',
      action: 'Bir sağlık kuruluşuna giderek 4. Kuşak ELISA testi veya p24 antijen taraması talep edebilirsiniz.',
      details: [
        'Vücutta virüsün p24 antijeni 2. haftadan itibaren kanda yükselir.',
        'Bu dönemde negatif sonuç çıksa bile 28. ve 45. günlerde testin tekrarlanması önerilir.',
        'Bu süreçte yeni korunmasız temaslardan kaçınarak partnerlerinizi koruyun.'
      ]
    },
    {
      id: '28d',
      label: '28 - 45 Gün Önce',
      badge: 'GÜVENİLİR DÖNEM',
      badgeColor: 'bg-blue-100 text-blue-900 border-blue-300',
      title: '4. Kuşak Testlerde %95-99 Kesinlik',
      action: 'GDTM veya devlet hastanelerinde 4. Kuşak ELISA testi yaptırmak için ideal zamandır.',
      details: [
        '4. Kuşak testler hem HIV antikorlarını hem de p24 antijenini aynı anda tespit eder.',
        '45. günde alınan negatif sonuç Avrupa Enfeksiyon Rehberlerine göre kesin sonuç olarak kabul edilir.',
        'Herhangi bir semptomunuz olmasa dahi rutini tamamlamak için test olunmalıdır.'
      ]
    },
    {
      id: '90d',
      label: '90 Gün (3 Ay) ve Üzeri',
      badge: 'ALTIN STANDART DOĞRULAMA',
      badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      title: 'Tüm Test Türleri İçin %100 Kesin Sonuç',
      action: 'Hızlı testler, parmak ucu kitleri ve klasik antikor testlerinin tamamı kesin sonuç verir.',
      details: [
        '90. günde alınan negatif test sonucu kesin olarak negatiftir.',
        'Sonuç negatif ise konuyu kapatabilir ve güvenli cinsel yaşamınıza devam edebilirsiniz.',
        'Cinsel olarak aktif bireylerin yılda en az bir kez rutin test yaptırması genel sağlık kuralıdır.'
      ]
    }
  ];

  const currentWindow = exposureWindows.find(w => w.id === selectedExposureWindow) || exposureWindows[0];

  const cities = ['Tümü', 'İstanbul', 'Ankara', 'İzmir', 'Tüm Türkiye'];
  const filteredCenters = TESTING_CENTERS.filter(c => selectedCityFilter === 'Tümü' || c.city === selectedCityFilter);

  return (
    <div className="py-10 lg:py-16 bg-[#F2F0EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7B0B3]/40 text-[#7A1E2B] text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C04A4A]" />
            <span>Kapsamlı Korunma & Test Kılavuzu</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl text-[#7A1E2B] leading-tight">
            Korunma Yöntemleri ve Test Rehberi
          </h1>
          <p className="text-base sm:text-lg text-[#241418]/80 mt-3 leading-relaxed">
            Şüpheli bir durum yaşadığında panik yapmak yerine doğru zamanda doğru testi yaptırmak hayat kurtarır. Ne zaman test olunmalı, kimliksiz anonim test merkezleri nerede bulunur?
          </p>
        </div>

        {/* 3 Core Prevention Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          {/* Pillar 1: Condom */}
          <div className="bg-white rounded-3xl p-7 border border-[#E7B0B3]/60 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#7A1E2B]/10 text-[#7A1E2B] flex items-center justify-center font-bold text-sm mb-4">
                01
              </div>
              <h3 className="font-heading font-bold text-xl text-[#7A1E2B] mb-2">
                Kondom (Prezervatif)
              </h3>
              <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed mb-4">
                Doğru ve düzenli kullanıldığında hem HIV'e hem de diğer tüm cinsel yolla bulaşan enfeksiyonlara (Sifiliz, Klamidya, Bel Soğukluğu vb.) karşı çift yönlü en temel bariyerdir.
              </p>
              <ul className="space-y-1.5 text-xs text-[#241418]/80">
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Son kullanma tarihini kontrol edin.</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Sadece su veya silikon bazlı kayganlaştırıcı kullanın.</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E7B0B3]/40 text-[11px] text-[#241418]/60">
              Eczaneler, marketler ve gençlik merkezlerinden erişilebilir.
            </div>
          </div>

          {/* Pillar 2: PrEP */}
          <div className="bg-white rounded-3xl p-7 border border-[#C04A4A]/30 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#C04A4A]/10 text-[#C04A4A] flex items-center justify-center font-bold text-sm mb-4">
                02
              </div>
              <h3 className="font-heading font-bold text-xl text-[#C04A4A] mb-2">
                PrEP (Temas Öncesi Profilaksi)
              </h3>
              <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed mb-4">
                HIV riski yüksek dönemlerde enfekte olmadan ÖNCE kullanılan koruyucu ilaç rejimidir. Düzenli kullanıldığında cinsel yolla HIV bulaşmasını %99 oranında engeller.
              </p>
              <ul className="space-y-1.5 text-xs text-[#241418]/80">
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Enfeksiyon uzmanı hekim reçetesiyle başlanır.</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Kullanım öncesinde kişinin HIV negatif olduğu test edilmelidir.</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E7B0B3]/40 text-[11px] text-[#241418]/60">
              Hekim kontrolünde 3 ayda bir böbrek ve kan takibi gerektirir.
            </div>
          </div>

          {/* Pillar 3: PEP */}
          <div className="bg-white rounded-3xl p-7 border border-rose-300 shadow-sm flex flex-col justify-between bg-gradient-to-b from-rose-50/30 to-white">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-sm mb-4">
                03
              </div>
              <h3 className="font-heading font-bold text-xl text-rose-800 mb-2">
                PEP (Temas Sonrası Acil Profilaksi)
              </h3>
              <p className="text-xs sm:text-sm text-[#241418]/75 leading-relaxed mb-4">
                Korunmasız cinsel temas veya kondom yırtılması sonrası ilk 72 saat içinde virüsün yerleşmesini önleyen 28 günlük acil ilaç rejimidir.
              </p>
              <ul className="space-y-1.5 text-xs text-[#241418]/80">
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>İlk 24 saat içinde başlanması en etkilidir.</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Devlet ve Şehir Hastaneleri Acil Servislerinden talep edilir.</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-rose-200 text-[11px] font-semibold text-rose-800">
              72 saat geçtikten sonra başlanamaz!
            </div>
          </div>

        </div>

        {/* Interactive Tool: Window Period / Test Timing Guide */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E7B0B3]/70 shadow-lg mb-16">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C04A4A]">
              İNTERAKTİF HESAPLAYICI & REHBER
            </span>
            <h2 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] mt-1">
              Ne Zaman Test Olmalısın? (Pencereli Dönem Kılavuzu)
            </h2>
            <p className="text-xs sm:text-sm text-[#241418]/75 mt-1">
              Şüpheli temastan bu yana ne kadar zaman geçtiğini seçerek en doğru adımı öğren.
            </p>
          </div>

          {/* Time Selector Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {exposureWindows.map((win) => (
              <button
                key={win.id}
                onClick={() => setSelectedExposureWindow(win.id)}
                className={`p-4 rounded-2xl border text-center transition-all cursor-pointer flex flex-col justify-center items-center gap-1.5 ${
                  selectedExposureWindow === win.id
                    ? 'bg-[#7A1E2B] text-white border-[#7A1E2B] shadow-md scale-[1.02]'
                    : 'bg-[#F2F0EC] hover:bg-[#E7B0B3]/30 border-[#E7B0B3]/60 text-[#241418]'
                }`}
              >
                <Clock className={`w-4 h-4 ${selectedExposureWindow === win.id ? 'text-[#F08A5D]' : 'text-[#7A1E2B]'}`} />
                <span className="text-xs sm:text-sm font-bold leading-snug">{win.label}</span>
              </button>
            ))}
          </div>

          {/* Dynamic Guidance Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#F6E9E9] border border-[#E7B0B3] animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${currentWindow.badgeColor}`}>
                {currentWindow.badge}
              </span>
              <span className="text-xs text-[#241418]/60 font-medium">
                Tıbbi Doğruluk: DSÖ & KLİMİK Standartları
              </span>
            </div>

            <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#7A1E2B] mb-2">
              {currentWindow.title}
            </h3>

            <div className="p-4 rounded-xl bg-white border border-[#E7B0B3]/60 text-xs sm:text-sm text-[#7A1E2B] font-semibold mb-6 flex items-start gap-3">
              <Info className="w-5 h-5 text-[#C04A4A] shrink-0 mt-0.5" />
              <span>{currentWindow.action}</span>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#241418]/60">Önemli Bilgiler:</p>
              {currentWindow.details.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#241418]/85">
                  <Check className="w-4 h-4 text-[#C04A4A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Free & Anonymous Testing Centers (GDTM) Section */}
        <div className="mt-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#C04A4A]">
                GÖNÜLLÜ VE ÜCRETSİZ ERİŞİM
              </span>
              <h2 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] mt-1">
                Anonim Test ve Danışmanlık Merkezleri (GDTM)
              </h2>
              <p className="text-xs sm:text-sm text-[#241418]/75 mt-1 max-w-2xl">
                Kimlik bilgisi, T.C. numarası veya sigorta kaydı vermeden tamamen ücretsiz test yaptırabileceğiniz merkezler.
              </p>
            </div>

            {/* City Selector */}
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {cities.map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedCityFilter(city)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    selectedCityFilter === city
                      ? 'bg-[#7A1E2B] text-white'
                      : 'bg-white text-[#241418]/70 hover:bg-[#E7B0B3]/30 border border-[#E7B0B3]/50'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Centers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCenters.map((center, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E7B0B3]/60 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#241418]/60 mb-2">
                    <span className="font-bold text-[#C04A4A] uppercase tracking-wider">
                      {center.city} · {center.district}
                    </span>
                    <span className="text-[10px] bg-[#F6E9E9] text-[#7A1E2B] px-2 py-0.5 rounded font-semibold">
                      {center.type}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-lg text-[#241418] mb-3 leading-snug">
                    {center.name}
                  </h3>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {center.features.map((feat, i) => (
                      <span key={i} className="text-[11px] bg-[#F2F0EC] text-[#241418]/80 px-2.5 py-1 rounded-md">
                        ✓ {feat}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs text-[#241418]/70 leading-relaxed mb-4">
                    {center.note}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E7B0B3]/40 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-[#7A1E2B] font-mono font-semibold">
                    <Phone className="w-3.5 h-3.5 text-[#C04A4A]" />
                    <span>{center.phone}</span>
                  </div>
                  <span className="text-[11px] text-[#241418]/50">Anonim & Ücretsiz</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 rounded-2xl bg-white border border-[#E7B0B3]/60 text-xs text-[#241418]/70 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#7A1E2B] shrink-0 mt-0.5" />
            <div>
              <strong>Önemli Hatırlatma:</strong> Belediyelere ait Gönüllü Danışmanlık ve Test Merkezlerinde (GDTM) test sonuçları yalnızca size özel rumuz veya kod ile verilir. T.C. kimlik numarası zorunluluğu yoktur.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

import React from 'react';
import { X, ShieldAlert, Clock, MapPin, AlertTriangle, Phone, ExternalLink } from 'lucide-react';

interface EmergencyPepModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToPrevention: () => void;
}

export const EmergencyPepModal: React.FC<EmergencyPepModalProps> = ({
  isOpen,
  onClose,
  onNavigateToPrevention
}) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border-2 border-rose-300 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#7A1E2B] hover:bg-rose-50 cursor-pointer"
          aria-label="Kapat"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 text-rose-700 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center">
            <ShieldAlert className="w-7 h-7 text-rose-600" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600">
              ACİL DURUM PENCERESİ (İLK 72 SAAT)
            </span>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-rose-950">
              Temas Sonrası Profilaksi (PEP)
            </h2>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#241418]/85 leading-relaxed mb-6">
          Korunmasız cinsel temas, kondom yırtılması veya riskli bir durum mu yaşadınız? Panik yapmayın, ancak <strong>zamanla yarışın</strong>:
        </p>

        <div className="space-y-3 mb-6">
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900 flex items-start gap-3">
            <Clock className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm">İlk 24 - 72 Saat Kuralı</p>
              <p className="mt-0.5 leading-relaxed">
                PEP tedavisi temastan sonra ne kadar erken başlanırsa o kadar etkilidir. 72 saatten sonra virüs hücrelere yerleştiği için ilaç işe yaramaz.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F6E9E9] border border-[#E7B0B3] text-xs text-[#7A1E2B] flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#C04A4A] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm">Nereye Başvurmalısınız?</p>
              <p className="mt-0.5 leading-relaxed">
                Bulunduğunuz şehirdeki en büyük Şehir Hastanesi, Eğitim ve Araştırma Hastanesi veya Üniversite Hastanesinin <strong>Acil Servisi</strong> veya <strong>Enfeksiyon Hastalıkları Polikliniğine</strong> başvurarak "şüpheli temas sonrası PEP" talep edebilirsiniz.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[#E7B0B3]/40">
          <button
            onClick={() => {
              onClose();
              onNavigateToPrevention();
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Detaylı Test & Korunma Rehberini Aç</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-gray-300 text-xs font-medium text-gray-700 hover:bg-gray-100"
          >
            Anladım, Kapat
          </button>
        </div>
      </div>
    </div>
  );
};

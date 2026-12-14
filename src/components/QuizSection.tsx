import React, { useState } from 'react';
import { QUIZ_QUESTIONS, QuizQuestion } from '../data/contentData';
import { Check, X, ArrowRight, RotateCcw, BookOpen, ExternalLink, Award, Sparkles } from 'lucide-react';

export const QuizSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ: QuizQuestion = QUIZ_QUESTIONS[currentIndex];

  const handleSelectOption = (index: number) => {
    if (hasAnswered) return;
    setSelectedOption(index);
    setHasAnswered(true);
    if (currentQ.options[index].isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setHasAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <section id="mini-quiz-section" className="py-16 sm:py-20 bg-[#F6E9E9]/60 border-y border-[#E7B0B3]/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7B0B3]/40 text-[#7A1E2B] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F08A5D]" />
            <span>İnteraktif Farkındalık Testi</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl text-[#7A1E2B]">
            Doğru mu, Yanlış mı?
          </h2>
          <p className="text-sm sm:text-base text-[#241418]/75 mt-2 max-w-xl mx-auto">
            HIV ve cinsel sağlık hakkında kulaktan kulağa yayılan bilgilerin ne kadarı bilimsel gerçek, ne kadarı şehir efsanesi? Kendini test et.
          </p>
        </div>

        {/* Quiz Container Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-[#E7B0B3]/60 relative overflow-hidden">
          
          {!isFinished ? (
            <div>
              {/* Progress and Category Bar */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E7B0B3]/40 text-xs text-[#241418]/70">
                <span className="font-semibold text-[#C04A4A]">
                  Kategori: {currentQ.category}
                </span>
                <span className="font-mono tabular-nums font-medium">
                  Soru {currentIndex + 1} / {QUIZ_QUESTIONS.length}
                </span>
              </div>

              {/* Progress Bar Line */}
              <div className="w-full h-1.5 bg-[#E7B0B3]/30 rounded-full mb-8 overflow-hidden">
                <div 
                  className="h-full bg-[#C04A4A] transition-all duration-300 rounded-full"
                  style={{ width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              {/* Question Text */}
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#241418] mb-8 leading-snug">
                {currentQ.question}
              </h3>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {currentQ.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  let btnStyle = "bg-[#F2F0EC] hover:bg-[#E7B0B3]/30 border-[#E7B0B3]/50 text-[#241418]";

                  if (hasAnswered) {
                    if (option.isCorrect) {
                      btnStyle = "bg-emerald-50 border-emerald-400 text-emerald-900 ring-2 ring-emerald-300";
                    } else if (isSelected && !option.isCorrect) {
                      btnStyle = "bg-rose-50 border-rose-300 text-rose-900";
                    } else {
                      btnStyle = "opacity-50 bg-gray-50 border-gray-200 text-gray-500";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`p-5 rounded-2xl border text-left font-medium text-sm sm:text-base transition-all duration-200 cursor-pointer flex items-center justify-between shadow-2xs ${btnStyle}`}
                    >
                      <span className="leading-snug pr-3">{option.text}</span>
                      
                      {hasAnswered && option.isCorrect && (
                        <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                          <Check className="w-4 h-4 stroke-[2.5]" />
                        </div>
                      )}

                      {hasAnswered && isSelected && !option.isCorrect && (
                        <div className="w-7 h-7 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0">
                          <X className="w-4 h-4 stroke-[2.5]" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Reveal Area */}
              {hasAnswered && (
                <div className="rounded-2xl p-6 bg-[#F6E9E9] border border-[#E7B0B3] animate-fadeIn mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4 text-[#7A1E2B]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#7A1E2B]">
                      Bilimsel Gerçek ve Açıklama
                    </span>
                  </div>
                  
                  <p className="text-sm text-[#241418] leading-relaxed mb-3">
                    {currentQ.explanation}
                  </p>

                  <div className="text-xs text-[#241418]/60 flex items-center gap-1.5 pt-2 border-t border-[#E7B0B3]/50">
                    <span className="font-semibold text-[#7A1E2B]">Kaynak:</span>
                    <span>{currentQ.source}</span>
                  </div>
                </div>
              )}

              {/* Footer Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-[#E7B0B3]/30">
                <div className="text-xs font-medium text-[#241418]/70">
                  Doğru Cevap: <span className="font-bold text-[#7A1E2B] font-mono tabular-nums">{score}</span> / {currentIndex + (hasAnswered ? 1 : 0)}
                </div>

                {hasAnswered && (
                  <button
                    onClick={handleNext}
                    className="px-6 py-2.5 rounded-xl bg-[#7A1E2B] hover:bg-[#C04A4A] text-white text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer shadow-sm group"
                  >
                    <span>{currentIndex < QUIZ_QUESTIONS.length - 1 ? 'Sonraki Soru' : 'Sonucu Gör'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Results Screen */
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-[#E7B0B3]/40 text-[#7A1E2B] mx-auto flex items-center justify-center mb-4">
                <Award className="w-8 h-8 text-[#C04A4A]" />
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-[#7A1E2B] mb-2">
                Tebrikler, Testi Tamamladın!
              </h3>
              
              <p className="text-base text-[#241418]/80 mb-6 max-w-md mx-auto">
                {QUIZ_QUESTIONS.length} sorudan <span className="font-bold text-[#C04A4A] font-mono text-xl">{score}</span> tanesini doğru yanıtladın.
              </p>

              <div className="p-6 bg-[#F6E9E9] rounded-2xl max-w-lg mx-auto mb-8 border border-[#E7B0B3] text-left text-xs sm:text-sm text-[#241418]/80 leading-relaxed">
                <p className="font-bold text-[#7A1E2B] mb-1">Unutma:</p>
                HIV ve cinsel sağlık hakkında en büyük koruyucu kalkan doğru bilgidir. Bilgi paylaşıldıkça tabular yıkılır, insanlar test yaptırmaktan ve korunmaktan çekinmez.
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={handleRestart}
                  className="px-5 py-3 rounded-xl bg-[#7A1E2B] text-white text-xs sm:text-sm font-semibold hover:bg-[#C04A4A] transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Testi Tekrar Başlat</span>
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};

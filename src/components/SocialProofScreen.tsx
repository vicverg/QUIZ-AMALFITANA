import React, { useState } from 'react';
import { ShieldCheck, ChevronLeft, ChevronRight, Star, Sparkles, ArrowRight, CheckCircle } from 'lucide-react';
import { SOCIAL_PROOF_ITEMS } from '../data/quizData';
import { ImageVisual } from './ImageVisual';

interface SocialProofScreenProps {
  onContinue: () => void;
}

export const SocialProofScreen: React.FC<SocialProofScreenProps> = ({ onContinue }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % SOCIAL_PROOF_ITEMS.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + SOCIAL_PROOF_ITEMS.length) % SOCIAL_PROOF_ITEMS.length);
  };

  return (
    <div className="w-full max-w-lg mx-auto px-4 py-5 flex flex-col items-center text-center">
      {/* 75% Badge */}
      <div className="bg-emerald-100 border border-emerald-400 px-3.5 py-1 rounded-full text-xs font-bold text-emerald-900 flex items-center gap-1.5 mb-2">
        <ShieldCheck className="w-4 h-4 text-emerald-600" />
        <span>75% Concluído • Validação Clínica de Casos</span>
      </div>

      <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#1D3557] leading-tight mb-1">
        Mulheres Reais. Resultados Reais.
      </h2>
      <p className="text-xs sm:text-sm text-[#457B9D] font-medium mb-4">
        Veja o que acontece quando os receptores de cortisol são desbloqueados na prática:
      </p>

      {/* Testimonials Carousel / Cards */}
      <div className="w-full relative mb-4">
        {/* Selected Card */}
        <div className="w-full max-w-sm mx-auto">
          <ImageVisual
            imageId={SOCIAL_PROOF_ITEMS[activeSlide].imageId}
            format="1:1"
            alt={SOCIAL_PROOF_ITEMS[activeSlide].name}
          />
        </div>

        {/* Navigation Arrows */}
        <div className="flex items-center justify-between mt-3 px-2">
          <button
            onClick={prevSlide}
            className="w-10 h-10 rounded-full bg-white border border-gray-300 flex items-center justify-center text-[#1D3557] hover:bg-[#F1FAEE] shadow-sm cursor-pointer"
            aria-label="Depoimento anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Indicators */}
          <div className="flex items-center gap-2">
            {SOCIAL_PROOF_ITEMS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  activeSlide === idx ? 'w-8 bg-[#E63946]' : 'w-2.5 bg-gray-300'
                }`}
                aria-label={`Ir para depoimento ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="w-10 h-10 rounded-full bg-white border border-gray-300 flex items-center justify-center text-[#1D3557] hover:bg-[#F1FAEE] shadow-sm cursor-pointer"
            aria-label="Próximo depoimento"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Rating & Trust badge */}
      <div className="w-full bg-white border border-[#A8DADC] rounded-xl p-3 mb-4 shadow-sm flex items-center justify-around text-xs">
        <div className="flex items-center gap-1 text-amber-500 font-bold">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-current text-amber-400" />
            ))}
          </div>
          <span className="text-[#1D3557] ml-1">4.9/5</span>
        </div>
        <div className="h-4 w-px bg-gray-200"></div>
        <div className="flex items-center gap-1 text-emerald-700 font-bold">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
          <span>12.847 Vidas Transformadas</span>
        </div>
      </div>

      {/* Main Continue CTA */}
      <button
        id="btn-continue-social-proof"
        onClick={onContinue}
        className="w-full min-h-[60px] bg-[#E63946] hover:bg-red-700 active:scale-[0.98] text-white font-heading font-bold text-base sm:text-lg py-3 px-6 rounded-xl shadow-lg shadow-red-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
      >
        <span>CONTINUAR PARA ÚLTIMA ETAPA</span>
        <ArrowRight className="w-5 h-5 stroke-[3]" />
      </button>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { Search, Activity, ArrowRight, ShieldCheck } from 'lucide-react';
import { ImageVisual } from './ImageVisual';

interface ValidationBreakScreenProps {
  onContinue: () => void;
}

export const ValidationBreakScreen: React.FC<ValidationBreakScreenProps> = ({ onContinue }) => {
  const [countdown, setCountdown] = useState(8);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // 8 second total duration for comfortable reading
    const totalSeconds = 8;
    const intervalMs = 100;
    const progressStep = 100 / ((totalSeconds * 1000) / intervalMs);

    const progressTimer = setInterval(() => {
      setProgress(prev => {
        const next = prev + progressStep;
        return next >= 100 ? 100 : next;
      });
    }, intervalMs);

    const secondTimer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(secondTimer);
          clearInterval(progressTimer);
          onContinue();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(progressTimer);
      clearInterval(secondTimer);
    };
  }, [onContinue]);

  return (
    <div className="w-full max-w-lg mx-auto px-4 py-6 flex flex-col items-center text-center">
      {/* Badge */}
      <div className="bg-[#A8DADC]/20 border border-[#457B9D] px-3.5 py-1 rounded-full text-xs font-bold text-[#1D3557] flex items-center gap-1.5 mb-3">
        <Search className="w-4 h-4 text-[#E63946] animate-spin" style={{ animationDuration: '3s' }} />
        <span>Análise do Bloco 1 Concluída</span>
      </div>

      {/* Progress alert */}
      <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#1D3557] mb-2 leading-tight">
        Análise Iniciada...
      </h2>

      {/* Hero Visual Image 10 (DNA & Burn) */}
      <div className="w-full max-w-sm my-3 shadow-xl rounded-2xl overflow-hidden border-2 border-[#A8DADC]">
        <ImageVisual imageId={10} format="9:16" alt="DNA duplo hélice em azul com partículas de gordura queimando" />
      </div>

      {/* Validation Message */}
      <div className="w-full bg-white border-2 border-[#E63946] rounded-2xl p-4 my-3 shadow-md text-left">
        <div className="flex items-start gap-2.5">
          <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Activity className="w-4 h-4 text-[#E63946]" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-[#1D3557] leading-snug">
              Você faz parte do grupo de 89% de mulheres que estão com os receptores metabólicos bloqueados
            </h3>
            <p className="text-xs text-[#457B9D] font-medium mt-1">
              O diagnóstico a seguir no Bloco 2 é crucial para determinar a dosagem exata do ativador biológico para seu corpo.
            </p>
          </div>
        </div>
      </div>

      {/* Auto-advance timer & Reading Progress Bar */}
      <div className="w-full mb-4">
        <div className="flex items-center justify-between text-xs text-[#457B9D] mb-1.5 px-1">
          <span>Tempo de leitura: <strong>{countdown}s</strong> restantes</span>
          <span className="font-bold text-[#1D3557]">Bloco 1 • 25%</span>
        </div>
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden border border-gray-300">
          <div 
            className="bg-gradient-to-r from-[#457B9D] to-[#E63946] h-full transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* CTA Button */}
      <button
        id="btn-continue-break-1"
        onClick={onContinue}
        className="w-full min-h-[60px] bg-[#E63946] hover:bg-red-700 active:scale-[0.98] text-white font-heading font-bold text-base sm:text-lg py-3 px-6 rounded-xl shadow-lg shadow-red-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
      >
        <span>CONTINUAR DIAGNÓSTICO</span>
        <ArrowRight className="w-5 h-5 stroke-[3]" />
      </button>
    </div>
  );
};

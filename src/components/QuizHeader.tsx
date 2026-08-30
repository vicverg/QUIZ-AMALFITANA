import React from 'react';
import { ArrowLeft, Volume2, VolumeX, Flame, Activity, ShieldCheck } from 'lucide-react';
import { StepType } from '../types';

interface QuizHeaderProps {
  currentStep: StepType;
  currentQuestionNumber: number;
  totalQuestions: number;
  progressPercent: number;
  onBack: () => void;
  canGoBack: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenPixelInspector: () => void;
}

export const QuizHeader: React.FC<QuizHeaderProps> = ({
  currentStep,
  currentQuestionNumber,
  totalQuestions,
  progressPercent,
  onBack,
  canGoBack,
  isMuted,
  onToggleMute,
  onOpenPixelInspector
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#A8DADC]/40 shadow-sm">
      {/* Top micro bar with live social pulse */}
      <div className="bg-[#1D3557] text-white text-[10px] sm:text-[11px] py-0.5 sm:py-1 px-3 sm:px-4 flex items-center justify-between font-medium">
        <div className="flex items-center gap-1.5 text-[#FFD166]">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span>127 mulheres respondendo agora</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <button 
            onClick={onOpenPixelInspector}
            className="text-[9px] sm:text-[10px] text-[#A8DADC] hover:text-white underline cursor-pointer"
            title="Ver Pixels e Eventos"
          >
            Rastreamento
          </button>
          <button 
            onClick={onToggleMute}
            className="flex items-center gap-1 text-[#A8DADC] hover:text-white transition-colors cursor-pointer"
            title={isMuted ? 'Ativar som' : 'Desativar som'}
            aria-label={isMuted ? 'Ativar som' : 'Desativar som'}
          >
            {isMuted ? <VolumeX className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <Volume2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FFD166]" />}
            <span className="text-[9px] sm:text-[10px]">{isMuted ? 'Mudo' : 'Som'}</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-xl mx-auto px-3 sm:px-4 h-11 sm:h-14 flex items-center justify-between">
        {/* Back Button (44x44px minimum touch target) */}
        <div className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-start">
          {canGoBack ? (
            <button
              id="quiz-back-button"
              onClick={onBack}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#1D3557] hover:bg-[#F1FAEE] active:scale-90 transition-transform cursor-pointer"
              aria-label="Voltar para pergunta anterior"
            >
              <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
            </button>
          ) : (
            <div className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#457B9D]">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#A8DADC]" />
            </div>
          )}
        </div>

        {/* Center Title / Progress Counter */}
        <div className="flex flex-col items-center text-center">
          {currentStep === 'question' ? (
            <>
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#E63946]">
                Etapa {currentQuestionNumber} de {totalQuestions}
              </span>
              <span className="text-[11px] sm:text-xs font-semibold text-[#1D3557]">
                Diagnóstico Metabólico
              </span>
            </>
          ) : currentStep === 'break_validation' ? (
            <span className="text-[11px] sm:text-xs font-bold text-[#1D3557] flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-[#E63946]" /> Análise Metabólica (25%)
            </span>
          ) : currentStep === 'social_proof' ? (
            <span className="text-[11px] sm:text-xs font-bold text-emerald-700 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Casos Reais Verificados (75%)
            </span>
          ) : currentStep === 'loading_diagnostic' ? (
            <span className="text-[11px] sm:text-xs font-bold text-[#E63946] animate-pulse">
              Finalizando Diagnóstico (100%)
            </span>
          ) : currentStep === 'offer' ? (
            <span className="text-[11px] sm:text-xs font-extrabold text-[#E63946] uppercase tracking-wider">
              🎉 Protocolo Liberado
            </span>
          ) : (
            <span className="text-[11px] sm:text-xs font-extrabold text-[#1D3557] uppercase tracking-wider">
              Lipo Amalfitana
            </span>
          )}
        </div>

        {/* Right Percentage Badge */}
        <div className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-end">
          <span className="text-[10px] sm:text-xs font-bold text-[#1D3557] bg-[#F1FAEE] border border-[#A8DADC] px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
            {progressPercent}%
          </span>
        </div>
      </div>

      {/* Sticky 8px 23-Segment Progress Bar */}
      <div className="w-full h-2 bg-gray-100 relative overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-[#A8DADC] via-[#457B9D] to-[#E63946] transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
        {/* Subtle 23 segment guides */}
        <div className="absolute inset-0 grid grid-cols-23 pointer-events-none opacity-30">
          {Array.from({ length: 23 }).map((_, i) => (
            <div key={i} className="border-r border-white h-full" />
          ))}
        </div>
      </div>
    </header>
  );
};

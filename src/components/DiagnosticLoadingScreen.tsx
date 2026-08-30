import React, { useState, useEffect } from 'react';
import { Activity, Flame, CheckCircle, Sparkles, TrendingUp, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ImageVisual } from './ImageVisual';
import { playSuccessChime } from '../utils/soundEffects';

interface DiagnosticLoadingScreenProps {
  onComplete: () => void;
  isMuted: boolean;
}

export const DiagnosticLoadingScreen: React.FC<DiagnosticLoadingScreenProps> = ({
  onComplete,
  isMuted
}) => {
  const [progressStep, setProgressStep] = useState(1);
  const [overallProgress, setOverallProgress] = useState(15);
  const [isFinished, setIsFinished] = useState(false);

  const steps = [
    { id: 1, text: 'Processando histórico metabólico e sintomas...', target: 40 },
    { id: 2, text: 'Analisando resistência ao cortisol e bloqueio celular...', target: 72 },
    { id: 3, text: 'Calculando dosagem ideal de bioativos amalfitanos...', target: 95 },
    { id: 4, text: 'Gerando seu Protocolo Personalizado + Cupom 35%...', target: 100 }
  ];

  useEffect(() => {
    // Extended Step Timers for optimal reading comprehension
    const timer1 = setTimeout(() => {
      setProgressStep(2);
      setOverallProgress(45);
    }, 4000);

    const timer2 = setTimeout(() => {
      setProgressStep(3);
      setOverallProgress(75);
    }, 8200);

    const timer3 = setTimeout(() => {
      setProgressStep(4);
      setOverallProgress(95);
    }, 12400);

    const timer4 = setTimeout(() => {
      setOverallProgress(100);
      setIsFinished(true);
      playSuccessChime(isMuted);
      
      // Fire celebratory confetti
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // Safe fallback
      }

      // Allow 3 seconds to read the final completion state
      setTimeout(() => {
        onComplete();
      }, 3000);
    }, 16000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete, isMuted]);

  return (
    <div className="w-full max-w-lg mx-auto px-4 py-6 flex flex-col items-center text-center">
      {/* Header */}
      <div className="bg-[#E63946]/10 border border-[#E63946] px-4 py-1 rounded-full text-xs font-bold text-[#E63946] flex items-center gap-1.5 mb-2 animate-pulse">
        <Activity className="w-4 h-4" />
        <span>CALCULANDO PROTOCOLO EXCLUSIVO</span>
      </div>

      <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#1D3557] leading-tight mb-1">
        {isFinished ? '🎉 Diagnóstico Concluído!' : 'Analisando Suas Respostas...'}
      </h2>
      <p className="text-xs sm:text-sm text-[#457B9D] font-medium mb-4">
        O sistema está cruzando seus dados com o banco clínico da Universidade de Roma.
      </p>

      {/* Hero Visual Image 33 */}
      <div className="w-full max-w-sm my-2 shadow-2xl rounded-2xl overflow-hidden border-2 border-[#FFD166]">
        <ImageVisual imageId={33} format="9:16" alt="DNA futurista e queima celular" />
      </div>

      {/* Dynamic Fat Burning Curve Graph Simulation */}
      <div className="w-full bg-[#1D3557] text-white p-4 rounded-2xl shadow-lg border border-[#A8DADC]/40 my-3 text-left">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-[#A8DADC] font-bold flex items-center gap-1">
            <TrendingUp className="w-4 h-4 text-emerald-400" /> Projeção de Queima de Gordura
          </span>
          <span className="text-[#FFD166] font-bold">Ativação Lipolítica</span>
        </div>

        {/* Dynamic Simulated SVG Curve */}
        <div className="h-16 w-full flex items-end gap-1.5 pt-2 border-b border-gray-700">
          <div className="w-1/6 bg-red-500/80 rounded-t transition-all duration-1000" style={{ height: '20%' }}></div>
          <div className="w-1/6 bg-yellow-500/80 rounded-t transition-all duration-1000" style={{ height: overallProgress > 30 ? '45%' : '20%' }}></div>
          <div className="w-1/6 bg-emerald-500/80 rounded-t transition-all duration-1000" style={{ height: overallProgress > 55 ? '70%' : '20%' }}></div>
          <div className="w-1/6 bg-emerald-500 rounded-t transition-all duration-1000" style={{ height: overallProgress > 75 ? '88%' : '20%' }}></div>
          <div className="w-1/6 bg-[#FFD166] rounded-t transition-all duration-1000" style={{ height: overallProgress > 90 ? '98%' : '20%' }}></div>
          <div className="w-1/6 bg-white rounded-t transition-all duration-1000" style={{ height: overallProgress === 100 ? '100%' : '20%' }}></div>
        </div>
        <div className="flex justify-between text-[10px] text-gray-400 mt-1">
          <span>Hoje (Bloqueado)</span>
          <span>Semana 1</span>
          <span>Semana 2</span>
          <span>Semana 3 (-5kg)</span>
        </div>
      </div>

      {/* Multi-step progress items */}
      <div className="w-full space-y-2.5 my-3 text-left">
        {steps.map(step => {
          const isDone = progressStep > step.id || isFinished;
          const isCurrent = progressStep === step.id && !isFinished;

          return (
            <div
              key={step.id}
              className={`p-3 rounded-xl border transition-all text-xs font-semibold flex items-center justify-between ${
                isDone
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : isCurrent
                  ? 'bg-white border-[#E63946] text-[#1D3557] shadow-sm animate-pulse-subtle'
                  : 'bg-gray-50 border-gray-200 text-gray-400'
              }`}
            >
              <div className="flex items-center gap-2">
                {isDone ? (
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                ) : isCurrent ? (
                  <Activity className="w-4 h-4 text-[#E63946] animate-spin flex-shrink-0" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-gray-300 flex-shrink-0" />
                )}
                <span>{step.text}</span>
              </div>
              <span className="font-bold text-[11px]">
                {isDone ? '100%' : isCurrent ? 'Calculando...' : 'Pendente'}
              </span>
            </div>
          );
        })}
      </div>

      {/* Main Overall Progress */}
      <div className="w-full mt-2">
        <div className="flex justify-between text-xs font-bold text-[#1D3557] mb-1">
          <span>Progresso do Diagnóstico</span>
          <span className="text-[#E63946]">{overallProgress}%</span>
        </div>
        <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden border border-gray-300">
          <div
            className="bg-gradient-to-r from-[#A8DADC] via-[#457B9D] to-[#E63946] h-full transition-all duration-500 ease-out"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

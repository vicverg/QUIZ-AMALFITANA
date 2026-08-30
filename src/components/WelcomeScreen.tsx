import React, { useState, useEffect } from 'react';
import { Sparkles, Shield, Clock, Flame, ArrowRight, AlertTriangle, Users } from 'lucide-react';
import heroBeachImg from '../assets/images/hero_beach_toned_1788051935955.jpg';

interface WelcomeScreenProps {
  onStartQuiz: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStartQuiz }) => {
  // 7:00 Minutes Urgency Countdown
  const [timeLeft, setTimeLeft] = useState(7 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Top Scarcity Bar */}
      <div className="w-full bg-gradient-to-r from-amber-500 via-[#FFD166] to-amber-500 text-[#1D3557] py-2 px-3 text-center text-xs sm:text-sm font-bold shadow-sm flex items-center justify-center gap-1.5 border-b border-amber-400">
        <AlertTriangle className="w-4 h-4 text-[#E63946] flex-shrink-0" />
        <span>Aviso: Teste programado para 1 única realização por pessoa</span>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-lg mx-auto px-4 py-5 flex flex-col items-center text-center">
        {/* Floating Urgency Timer Header */}
        <div className="w-full bg-white border border-[#A8DADC] rounded-xl p-3 mb-4 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-2 text-left">
            <Clock className="w-5 h-5 text-[#E63946] animate-pulse" />
            <div>
              <p className="text-[11px] uppercase font-bold text-[#457B9D] tracking-wider">Vaga reservada por</p>
              <p className="text-sm font-extrabold text-[#E63946]">{formatTime(timeLeft)} minutos</p>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-[#F1FAEE] text-[#1D3557] px-3 py-1.5 rounded-lg border border-[#A8DADC] text-xs font-bold">
            <Users className="w-3.5 h-3.5 text-[#457B9D]" />
            <span>47 vagas restantes</span>
          </div>
        </div>

        {/* Primary Headline */}
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1D3557] leading-tight mb-3">
          Descubra nos próximos <span className="text-[#E63946] underline decoration-[#FFD166] decoration-4">2 minutos</span> se o cortisol trava seu corpo e como destravar com a <span className="text-[#457B9D]">Lipo Amalfitana</span>
        </h1>

        {/* Subheadline */}
        <p className="text-sm sm:text-base text-[#457B9D] font-medium leading-relaxed mb-4">
          Eliminando até <strong>5 kg nas próximas 3 semanas</strong>. Desbloqueie o segredo das modelos italianas: ser linda, magra, jovem e bonita não importando a idade.
        </p>

        {/* Hero Visual Image - Clean without any overlays */}
        <div className="w-full max-w-sm mb-5 shadow-xl rounded-2xl overflow-hidden border-2 border-[#A8DADC] bg-slate-900">
          <img 
            src={heroBeachImg} 
            alt="Abdômen tonificado e definido na praia" 
            className="w-full h-auto object-cover" 
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Credibility badges */}
        <div className="w-full grid grid-cols-3 gap-2 mb-6 text-[11px] font-semibold text-[#1D3557]">
          <div className="bg-white p-2 rounded-lg border border-gray-200 flex flex-col items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#FFD166] mb-1" />
            <span>100% Natural</span>
          </div>
          <div className="bg-white p-2 rounded-lg border border-gray-200 flex flex-col items-center justify-center">
            <Shield className="w-4 h-4 text-[#457B9D] mb-1" />
            <span>Sem Remédios</span>
          </div>
          <div className="bg-white p-2 rounded-lg border border-gray-200 flex flex-col items-center justify-center">
            <Flame className="w-4 h-4 text-[#E63946] mb-1" />
            <span>Resultados Rápidos</span>
          </div>
        </div>

        {/* Big CTA Button (min 60px height) */}
        <button
          id="btn-start-quiz"
          onClick={onStartQuiz}
          className="w-full min-h-[64px] bg-[#E63946] hover:bg-red-700 active:scale-[0.98] text-white font-heading font-bold text-lg sm:text-xl py-4 px-6 rounded-2xl shadow-xl shadow-red-500/30 flex items-center justify-center gap-3 transition-all cursor-pointer animate-pulse-subtle"
        >
          <span>SIM, ESTOU PRONTA PARA COMEÇAR AGORA</span>
          <ArrowRight className="w-6 h-6 stroke-[3]" />
        </button>

        <p className="text-[11px] text-[#457B9D] mt-3 flex items-center gap-1">
          <Shield className="w-3.5 h-3.5 text-emerald-600" /> Diagnóstico sigiloso e 100% gratuito
        </p>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { ShoppingBag, CheckCircle2, X } from 'lucide-react';

const RECENT_BUYERS = [
  { name: 'Joana P.', city: 'São Paulo, SP', time: 'há 32 segundos', discount: '35% OFF' },
  { name: 'Carla M.', city: 'Curitiba, PR', time: 'há 1 minuto', discount: '35% OFF' },
  { name: 'Luciana R.', city: 'Belo Horizonte, MG', time: 'há 2 minutos', discount: '35% OFF' },
  { name: 'Patrícia S.', city: 'Rio de Janeiro, RJ', time: 'há 45 segundos', discount: '35% OFF' },
  { name: 'Sandra F.', city: 'Porto Alegre, RS', time: 'há 1 minuto', discount: '35% OFF' },
  { name: 'Renata B.', city: 'Campinas, SP', time: 'há 18 segundos', discount: '35% OFF' }
];

export const SocialProofToast: React.FC = () => {
  const [currentBuyer, setCurrentBuyer] = useState<typeof RECENT_BUYERS[0] | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show first toast after 8 seconds, then every 35-45 seconds
    const showRandomToast = () => {
      const randomBuyer = RECENT_BUYERS[Math.floor(Math.random() * RECENT_BUYERS.length)];
      setCurrentBuyer(randomBuyer);
      setIsVisible(true);

      // Auto-hide after 5 seconds
      setTimeout(() => {
        setIsVisible(false);
      }, 5000);
    };

    const initialTimer = setTimeout(showRandomToast, 6000);
    const interval = setInterval(showRandomToast, 38000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  if (!isVisible || !currentBuyer) return null;

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-xs bg-white/95 backdrop-blur-md border border-[#A8DADC] rounded-2xl p-3 shadow-xl flex items-center gap-3 animate-slide-up border-l-4 border-l-[#E63946]">
      <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-[#E63946] flex-shrink-0">
        <ShoppingBag className="w-5 h-5" />
      </div>
      <div className="flex-1 text-left">
        <div className="flex items-center gap-1 text-[11px] font-bold text-[#1D3557]">
          <span>{currentBuyer.name}</span>
          <span className="text-gray-400">•</span>
          <span className="text-gray-500 font-normal">{currentBuyer.city}</span>
        </div>
        <p className="text-[10px] text-emerald-700 font-bold flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Garantiu o Protocolo ({currentBuyer.discount})
        </p>
        <span className="text-[9px] text-gray-400">{currentBuyer.time}</span>
      </div>
      <button 
        onClick={() => setIsVisible(false)}
        className="text-gray-400 hover:text-gray-600 -mt-5 -mr-1"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

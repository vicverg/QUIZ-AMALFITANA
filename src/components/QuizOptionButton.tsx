import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { QuizOption } from '../types';

interface QuizOptionButtonProps {
  option: QuizOption;
  isSelected: boolean;
  onSelect: () => void;
  index: number;
}

export const QuizOptionButton: React.FC<QuizOptionButtonProps> = ({
  option,
  isSelected,
  onSelect,
  index
}) => {
  const isCoupon = option.text.includes('MODELO');

  return (
    <button
      id={`quiz-option-${option.id}`}
      onClick={onSelect}
      className={`
        relative w-full min-h-[46px] sm:min-h-[56px] px-3 py-2 sm:px-4 sm:py-3 rounded-xl text-left font-body text-xs sm:text-base font-semibold
        flex items-center justify-between gap-2.5 sm:gap-3 transition-all duration-200 cursor-pointer
        active:scale-[0.98] focus:outline-none select-none
        ${isSelected 
          ? 'bg-[#E63946] text-white shadow-md shadow-red-500/30 border-2 border-[#E63946]' 
          : isCoupon && option.isHighlighted
            ? 'bg-gradient-to-r from-[#FFD166]/20 to-[#FFD166]/10 text-[#1D3557] border-2 border-[#FFD166] shadow-sm hover:border-[#E63946]'
            : 'bg-white text-[#1D3557] border border-gray-200 hover:border-[#457B9D] shadow-xs hover:shadow-sm'
        }
      `}
      style={{ touchAction: 'manipulation' }}
    >
      <div className="flex items-center gap-2.5 sm:gap-3 w-full pr-1 sm:pr-2">
        {/* Letter indicator / Index */}
        <span 
          className={`
            w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[11px] sm:text-xs font-bold font-heading flex-shrink-0 transition-colors
            ${isSelected 
              ? 'bg-white text-[#E63946]' 
              : isCoupon && option.isHighlighted
                ? 'bg-[#FFD166] text-[#1D3557]'
                : 'bg-[#F1FAEE] text-[#457B9D] border border-[#A8DADC]'
            }
          `}
        >
          {String.fromCharCode(65 + index)}
        </span>

        {/* Option text & subtitle */}
        <div className="flex flex-col">
          <span className="leading-snug text-xs sm:text-sm">
            {option.text}
          </span>
          {option.subtitle && (
            <span className={`text-[10px] sm:text-xs mt-0.5 ${isSelected ? 'text-white/80' : 'text-[#457B9D]'}`}>
              {option.subtitle}
            </span>
          )}
        </div>
      </div>

      {/* Right side: Badge or Checkmark */}
      <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
        {option.badge && (
          <span className={`
            text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-1.5 sm:px-2 py-0.5 rounded-full flex items-center gap-0.5 sm:gap-1
            ${isSelected 
              ? 'bg-white text-[#E63946]' 
              : 'bg-[#FFD166] text-[#1D3557] shadow-xs'
            }
          `}>
            <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current" />
            {option.badge}
          </span>
        )}

        <div 
          className={`
            w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center border transition-colors
            ${isSelected 
              ? 'bg-white border-white text-[#E63946]' 
              : 'border-gray-300 text-transparent bg-gray-50'
            }
          `}
        >
          <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3]" />
        </div>
      </div>
    </button>
  );
};

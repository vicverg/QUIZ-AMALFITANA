import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, FileText, Upload, Link as LinkIcon, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { ImageVisual } from './ImageVisual';
import { MINI_VSL_1_SCRIPT } from '../data/quizData';

interface MiniVSL1ScreenProps {
  onContinue: () => void;
}

export const MiniVSL1Screen: React.FC<MiniVSL1ScreenProps> = ({ onContinue }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);
  const [videoProgress, setVideoProgress] = useState(0);
  const [showScriptModal, setShowScriptModal] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [inputUrl, setInputUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomVideoUrl(url);
      setIsPlaying(true);
    }
  };

  const handleApplyUrl = () => {
    if (inputUrl.trim()) {
      setCustomVideoUrl(inputUrl.trim());
      setShowUrlInput(false);
      setIsPlaying(true);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto px-4 py-5 flex flex-col items-center text-center">
      {/* Header milestone */}
      <div className="bg-[#A8DADC]/20 border border-[#457B9D] px-3.5 py-1 rounded-full text-xs font-bold text-[#1D3557] flex items-center gap-1.5 mb-2">
        <Sparkles className="w-4 h-4 text-[#FFD166]" />
        <span>Ponto Crítico: 50% do Quiz Concluído</span>
      </div>

      <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#1D3557] leading-tight mb-1">
        Assista a Revelação Médica
      </h2>
      <p className="text-xs sm:text-sm text-[#457B9D] font-medium mb-3">
        Descubra como desarmar o freio de mão metabólico antes de calibrar sua dosagem (90 segundos).
      </p>

      {/* Video Player Container (16:9) */}
      <div className="w-full relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border-2 border-[#1D3557] mb-3 group">
        {customVideoUrl ? (
          <video
            src={customVideoUrl}
            className="w-full h-full object-cover"
            controls
            autoPlay
            onEnded={() => setVideoProgress(100)}
          />
        ) : !isPlaying ? (
          /* Thumbnail with 80x80px Play Button */
          <div className="relative w-full h-full">
            <ImageVisual imageId={17} format="16:9" alt="Thumbnail Segredo Revelado" />
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px] flex items-center justify-center">
              <button
                id="btn-play-vsl-1"
                onClick={() => setIsPlaying(true)}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#E63946] text-white flex items-center justify-center shadow-2xl border-4 border-white active:scale-95 transition-all hover:bg-red-700 animate-pulse-subtle cursor-pointer"
                aria-label="Assistir vídeo de 90 segundos"
              >
                <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-current ml-1" />
              </button>
            </div>
          </div>
        ) : (
          /* Simulated Interactive Audio-Visual Presentation */
          <div className="relative w-full h-full bg-gradient-to-br from-[#1D3557] via-[#2B2D42] to-[#1D3557] p-4 text-white flex flex-col justify-between">
            <div className="flex justify-between items-center text-xs">
              <span className="bg-[#E63946] px-2 py-0.5 rounded font-bold uppercase text-[10px]">Apresentação Ativa</span>
              <button onClick={() => setIsPlaying(false)} className="text-gray-300 hover:text-white">
                <Pause className="w-4 h-4" />
              </button>
            </div>

            <div className="my-auto text-left space-y-2">
              <p className="text-xs text-[#FFD166] font-bold uppercase tracking-wider">A analogia do carro e o freio de mão:</p>
              <p className="text-xs sm:text-sm text-gray-100 font-medium italic bg-black/40 p-2.5 rounded-lg border-l-4 border-[#E63946]">
                "Fazer dieta com cortisol alto é como pisar fundo no acelerador com o freio de mão puxado: o motor ferve e o carro não sai do lugar."
              </p>
            </div>

            <div className="w-full">
              <div className="flex justify-between text-[10px] text-gray-300 mb-1">
                <span>Dra. Consultora Metabólica</span>
                <span>01:14 / 01:30</span>
              </div>
              <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#E63946] h-full w-[82%] transition-all"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="text-xs text-[#457B9D] font-semibold mb-3 flex items-center gap-1">
        <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Assista antes de continuar para entender sua dosagem
      </p>

      {/* Video Controls / Attach Video Options */}
      <div className="w-full flex items-center justify-center gap-2 mb-4">
        <button
          onClick={() => setShowScriptModal(true)}
          className="text-xs bg-white text-[#1D3557] border border-gray-300 px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 hover:bg-[#F1FAEE] cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5 text-[#457B9D]" />
          <span>Ver Roteiro do Vídeo</span>
        </button>

        <button
          onClick={() => fileInputRef.current?.click()}
          className="text-xs bg-white text-[#1D3557] border border-gray-300 px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 hover:bg-[#F1FAEE] cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5 text-[#457B9D]" />
          <span>Anexar MP4/MOV</span>
        </button>
        <input 
          ref={fileInputRef} 
          type="file" 
          accept="video/mp4,video/quicktime" 
          className="hidden" 
          onChange={handleFileUpload} 
        />

        <button
          onClick={() => setShowUrlInput(!showUrlInput)}
          className="text-xs bg-white text-[#1D3557] border border-gray-300 px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 hover:bg-[#F1FAEE] cursor-pointer"
        >
          <LinkIcon className="w-3.5 h-3.5 text-[#457B9D]" />
          <span>URL</span>
        </button>
      </div>

      {showUrlInput && (
        <div className="w-full bg-white p-3 rounded-xl border border-gray-300 mb-3 flex gap-2">
          <input
            type="url"
            placeholder="Cole o link do YouTube ou Vimeo..."
            value={inputUrl}
            onChange={e => setInputUrl(e.target.value)}
            className="flex-1 text-xs p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#457B9D]"
          />
          <button
            onClick={handleApplyUrl}
            className="bg-[#1D3557] text-white text-xs px-3 py-2 rounded-lg font-bold"
          >
            Carregar
          </button>
        </div>
      )}

      {/* Main Continue CTA Button */}
      <button
        id="btn-continue-vsl-1"
        onClick={onContinue}
        className="w-full min-h-[60px] bg-[#E63946] hover:bg-red-700 active:scale-[0.98] text-white font-heading font-bold text-base sm:text-lg py-3 px-6 rounded-xl shadow-lg shadow-red-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
      >
        <span>CONTINUAR MEU DIAGNÓSTICO</span>
        <ArrowRight className="w-5 h-5 stroke-[3]" />
      </button>

      {/* Script Modal */}
      {showScriptModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 max-h-[85vh] overflow-y-auto text-left shadow-2xl">
            <div className="flex justify-between items-center border-b pb-3 mb-3">
              <h3 className="font-heading font-bold text-base text-[#1D3557]">Roteiro Oficial da Mini VSL 1</h3>
              <button onClick={() => setShowScriptModal(false)} className="text-gray-500 hover:text-black font-bold text-lg">✕</button>
            </div>
            <div className="space-y-3 text-xs sm:text-sm text-[#1D3557] leading-relaxed whitespace-pre-line font-body">
              {MINI_VSL_1_SCRIPT}
            </div>
            <button
              onClick={() => setShowScriptModal(false)}
              className="mt-4 w-full bg-[#1D3557] text-white font-bold py-2.5 rounded-xl text-xs"
            >
              Fechar Roteiro
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

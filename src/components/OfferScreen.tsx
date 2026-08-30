import React, { useState, useEffect, useRef } from 'react';
import { 
  Clock, 
  Flame, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Gift, 
  Star, 
  CreditCard, 
  Zap, 
  Play, 
  Pause, 
  FileText, 
  Upload, 
  Link as LinkIcon, 
  Lock, 
  ArrowRight,
  TrendingDown,
  AlertTriangle,
  Users
} from 'lucide-react';
import { ImageVisual } from './ImageVisual';
import { BONUS_ITEMS, MINI_VSL_2_SCRIPT } from '../data/quizData';

interface OfferScreenProps {
  onOpenCheckout: () => void;
  couponName: string;
}

export const OfferScreen: React.FC<OfferScreenProps> = ({
  onOpenCheckout,
  couponName = 'MODELO 35%'
}) => {
  // 14:59 Urgency Timer
  const [timeLeft, setTimeLeft] = useState(14 * 60 + 59);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);
  const [showScriptModal, setShowScriptModal] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [inputUrl, setInputUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomVideoUrl(url);
      setIsPlayingVideo(true);
    }
  };

  const handleApplyUrl = () => {
    if (inputUrl.trim()) {
      setCustomVideoUrl(inputUrl.trim());
      setShowUrlInput(false);
      setIsPlayingVideo(true);
    }
  };

  return (
    <div className="w-full flex flex-col items-center pb-28">
      {/* Sticky Urgency Top Timer Bar (50px height) */}
      <div className="sticky top-14 z-30 w-full bg-[#E63946] text-white py-2 px-4 shadow-md flex items-center justify-between font-heading">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
          <Clock className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} />
          <span>DESCONTO 35% EXPIRA EM:</span>
        </div>
        <div className="bg-white text-[#E63946] font-black text-sm sm:text-base px-3 py-1 rounded-lg tracking-widest shadow-inner">
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-lg mx-auto px-4 py-5 flex flex-col items-center text-center">
        
        {/* Approved Badge */}
        <div className="bg-emerald-100 border border-emerald-400 text-emerald-800 text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1.5 mb-3 shadow-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>VOCÊ FOI SELECIONADA: PACIENTE MODELO</span>
        </div>

        {/* Primary Headline */}
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#1D3557] leading-tight mb-2">
          PARABÉNS! SEU PROTOCOLO <span className="text-[#E63946]">LIPO AMALFITANA</span> ESTÁ PRONTO
        </h1>

        {/* Subheadline */}
        <p className="text-xs sm:text-sm text-[#457B9D] font-medium leading-relaxed mb-4">
          Você foi selecionada para acesso imediato ao método italiano que já transformou mais de <strong>12.847 mulheres</strong> entre 35 e 60 anos.
        </p>

        {/* Mini VSL 2 (Video de Vendas 2-3 min) */}
        <div className="w-full mb-4">
          <div className="w-full relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border-2 border-[#FFD166] group">
            {customVideoUrl ? (
              <video
                src={customVideoUrl}
                className="w-full h-full object-cover"
                controls
                autoPlay
              />
            ) : !isPlayingVideo ? (
              <div className="relative w-full h-full">
                <ImageVisual imageId={34} format="16:9" alt="Mini VSL 2 Thumbnail" />
                <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                  <button
                    id="btn-play-vsl-2"
                    onClick={() => setIsPlayingVideo(true)}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#E63946] text-white flex items-center justify-center shadow-2xl border-4 border-white active:scale-95 transition-all hover:bg-red-700 animate-pulse-subtle cursor-pointer"
                    aria-label="Assistir Vídeo Oficial da Apresentação"
                  >
                    <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-current ml-1" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative w-full h-full bg-gradient-to-br from-[#1D3557] via-[#2B2D42] to-[#1D3557] p-4 text-white flex flex-col justify-between">
                <div className="flex justify-between items-center text-xs">
                  <span className="bg-[#E63946] px-2 py-0.5 rounded font-bold uppercase text-[10px]">Apresentação Oficial da Fórmula</span>
                  <button onClick={() => setIsPlayingVideo(false)} className="text-gray-300 hover:text-white">
                    <Pause className="w-4 h-4" />
                  </button>
                </div>
                <div className="my-auto text-left space-y-2">
                  <p className="text-xs text-[#FFD166] font-bold uppercase">Ativação Lipolítica Amalfitana:</p>
                  <p className="text-xs sm:text-sm text-gray-100 font-medium italic bg-black/40 p-2.5 rounded-lg border-l-4 border-[#FFD166]">
                    "Elimine de 3 a 7 kg em 3 a 4 semanas desarmando a resistência ao cortisol com 3 bioativos puros da Costa Amalfitana."
                  </p>
                </div>
                <div className="w-full">
                  <div className="flex justify-between text-[10px] text-gray-300 mb-1">
                    <span>Protocolo Oficial</span>
                    <span>02:15 / 02:45</span>
                  </div>
                  <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#E63946] h-full w-[80%]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-center gap-2 mt-2">
            <button
              onClick={() => setShowScriptModal(true)}
              className="text-xs bg-white text-[#1D3557] border border-gray-300 px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 hover:bg-[#F1FAEE] cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#457B9D]" />
              <span>Ver Roteiro VSL 2</span>
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="text-xs bg-white text-[#1D3557] border border-gray-300 px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 hover:bg-[#F1FAEE] cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-[#457B9D]" />
              <span>Anexar Vídeo</span>
            </button>
            <input ref={fileInputRef} type="file" accept="video/mp4,video/quicktime" className="hidden" onChange={handleFileUpload} />
          </div>
        </div>

        {/* Hero Image 35 */}
        <div className="w-full max-w-sm mb-4 shadow-xl rounded-2xl overflow-hidden border-2 border-[#FFD166]">
          <ImageVisual imageId={35} format="9:16" alt="Hero Oferta Final" />
        </div>

        {/* ========================================================================= */}
        {/* HIGHLIGHTED OFFER CARD (Borda Dourada 3px, Fundo #FFD166) */}
        {/* ========================================================================= */}
        <div className="w-full bg-gradient-to-b from-[#FFF9E6] via-amber-50 to-white border-3 border-[#FFD166] rounded-3xl p-5 shadow-2xl my-4 text-center relative overflow-hidden">
          {/* Coupon Tag */}
          <div className="absolute top-0 right-0 bg-[#E63946] text-white text-[11px] font-black uppercase px-4 py-1 rounded-bl-xl shadow-md">
            CUPOM {couponName.toUpperCase()} APLICADO
          </div>

          <p className="text-xs font-bold uppercase tracking-wider text-[#457B9D] mt-2">
            Condição Especial para Paciente Modelo
          </p>

          {/* Product Bottle Visual Image 36 */}
          <div className="w-36 h-36 mx-auto my-3">
            <ImageVisual imageId={36} format="1:1" alt="Frasco Lipo Amalfitana" />
          </div>

          {/* Pricing Box */}
          <div className="my-3 space-y-1">
            <p className="text-sm font-semibold text-gray-500 line-through">
              DE: R$ 297,00
            </p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-xs font-bold text-[#E63946]">POR APENAS:</span>
              <p className="text-4xl sm:text-5xl font-heading font-black text-[#E63946] tracking-tight">
                R$ 193,00
              </p>
            </div>
            <p className="text-xs text-[#1D3557] font-semibold">
              ou 12x de <strong className="text-base text-[#1D3557]">R$ 19,30</strong> no cartão
            </p>
            <div className="inline-block bg-[#FFD166] text-[#1D3557] text-xs font-black px-3 py-1 rounded-full uppercase shadow-sm animate-pulse">
              🔥 Economia Imediata de R$ 104,00 (35% OFF)
            </div>
          </div>

          {/* Stock Scarcity Counter (Image 39 visual element integrated) */}
          <div className="w-full bg-[#1D3557] text-white p-3 rounded-xl border border-red-500/50 my-3">
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="text-[#FFD166] font-bold flex items-center gap-1">
                <AlertTriangle className="w-4 h-4 text-[#E63946] animate-pulse" /> Estoque Promocional
              </span>
              <span className="bg-[#E63946] text-white font-extrabold px-2 py-0.5 rounded text-[10px]">
                RESTAM 47/150
              </span>
            </div>
            <div className="w-full bg-gray-700 h-2.5 rounded-full overflow-hidden border border-gray-600">
              <div className="bg-gradient-to-r from-yellow-400 to-[#E63946] h-full w-[31%] animate-pulse"></div>
            </div>
            <p className="text-[10px] text-gray-300 mt-1">⚠️ 847 unidades vendidas hoje. Preço volta a R$ 297 ao zerar o lote.</p>
          </div>

          {/* Giant CTA Button (80px height) */}
          <button
            id="btn-cta-buy-offer"
            onClick={onOpenCheckout}
            className="w-full min-h-[76px] sm:min-h-[80px] bg-[#E63946] hover:bg-red-700 active:scale-[0.98] text-white font-heading font-black text-xl sm:text-2xl py-4 px-6 rounded-2xl shadow-2xl shadow-red-600/40 flex flex-col items-center justify-center gap-1 cursor-pointer transition-all animate-pulse-subtle border-2 border-white"
          >
            <div className="flex items-center gap-2">
              <span>QUERO MEU PROTOCOLO AGORA</span>
              <ArrowRight className="w-6 h-6 stroke-[3]" />
            </div>
            <span className="text-xs font-normal text-red-100">Clique para garantir 35% OFF + Bônus</span>
          </button>

          {/* Payment Methods */}
          <div className="flex items-center justify-center gap-3 mt-3 text-xs text-gray-500">
            <span className="flex items-center gap-1"><Zap className="w-3.5 h-3.5 text-emerald-600" /> PIX Imediato</span>
            <span>•</span>
            <span className="flex items-center gap-1"><CreditCard className="w-3.5 h-3.5 text-blue-600" /> Cartão até 12x</span>
            <span>•</span>
            <span>Boleto</span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* EXCLUSIVE BONUSES STACK (R$ 311 GRÁTIS) */}
        {/* ========================================================================= */}
        <div className="w-full my-4 text-left">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-heading text-lg font-bold text-[#1D3557] flex items-center gap-1.5">
              <Gift className="w-5 h-5 text-[#E63946]" /> 3 Bônus Exclusivos Inclusos
            </h3>
            <span className="bg-[#FFD166] text-[#1D3557] text-xs font-extrabold px-2.5 py-1 rounded-full">
              R$ 311 GRÁTIS
            </span>
          </div>

          <div className="space-y-3">
            {BONUS_ITEMS.map((bonus, idx) => (
              <div 
                key={bonus.id}
                className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm flex items-start gap-3 hover:border-[#A8DADC] transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F1FAEE] border border-[#A8DADC] text-[#1D3557] font-black text-sm flex items-center justify-center flex-shrink-0">
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-[#1D3557]">{bonus.title}</h4>
                    <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      GRÁTIS
                    </span>
                  </div>
                  <p className="text-xs text-[#457B9D] mt-1 leading-snug">{bonus.subtitle}</p>
                  <p className="text-[11px] text-gray-400 mt-1 line-through">Valor normal: R$ {bonus.value},00</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bonus Stack Visual Image 37 */}
          <div className="w-full my-4 shadow-lg rounded-2xl overflow-hidden border-2 border-[#FFD166]">
            <ImageVisual imageId={37} format="9:16" alt="Stack de Bônus Grátis" />
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 30 DAYS GUARANTEE SEAL (Image 38) */}
        {/* ========================================================================= */}
        <div className="w-full bg-white border-2 border-[#FFD166] rounded-2xl p-4 shadow-md my-4 flex flex-col items-center text-center">
          <div className="w-24 h-24 mb-2">
            <ImageVisual imageId={38} format="1:1" alt="Selo de Garantia de 30 Dias" />
          </div>
          <h4 className="font-heading text-base font-extrabold text-[#1D3557]">
            Garantia Incondicional de 30 Dias
          </h4>
          <p className="text-xs text-[#457B9D] mt-1 leading-relaxed max-w-sm">
            Tome a Lipo Amalfitana conforme as orientações. Se dentro de 30 dias você não notar a eliminação de medidas e mais disposição, basta nos enviar um e-mail e devolveremos <strong>100% do seu dinheiro</strong>. Sem perguntas, sem burocracia.
          </p>
        </div>

        {/* Security and Trust seals */}
        <div className="w-full grid grid-cols-3 gap-2 my-4 text-[10px] font-bold text-[#1D3557]">
          <div className="bg-white p-2.5 rounded-xl border border-gray-200 flex flex-col items-center text-center">
            <Lock className="w-5 h-5 text-emerald-600 mb-1" />
            <span>Compra 100% Segura</span>
          </div>
          <div className="bg-white p-2.5 rounded-xl border border-gray-200 flex flex-col items-center text-center">
            <ShieldCheck className="w-5 h-5 text-[#457B9D] mb-1" />
            <span>30 Dias de Garantia</span>
          </div>
          <div className="bg-white p-2.5 rounded-xl border border-gray-200 flex flex-col items-center text-center">
            <Zap className="w-5 h-5 text-[#FFD166] mb-1" />
            <span>Entrega Imediata</span>
          </div>
        </div>

        {/* Footer */}
        <footer className="w-full text-center text-[10px] text-gray-500 pt-6 border-t border-gray-200 space-y-1">
          <p>Seus dados estão 100% seguros sob criptografia SSL de 256 bits.</p>
          <p>Lipo Amalfitana © 2026 • Política de Privacidade • Termos de Uso • LGPD Compliant</p>
        </footer>
      </div>

      {/* Sticky Bottom CTA Bar (Mobile First) */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 p-3 shadow-2xl max-w-lg mx-auto">
        <button
          id="btn-sticky-buy-bottom"
          onClick={onOpenCheckout}
          className="w-full min-h-[60px] bg-[#E63946] hover:bg-red-700 active:scale-[0.98] text-white font-heading font-black text-lg py-3 px-4 rounded-xl shadow-lg shadow-red-600/30 flex items-center justify-between cursor-pointer transition-all"
        >
          <div className="flex flex-col text-left">
            <span className="text-[10px] text-red-100 uppercase font-semibold">Desconto 35% + 3 Bônus</span>
            <span className="text-base font-extrabold">GARANTIR POR R$ 193</span>
          </div>
          <div className="flex items-center gap-1 bg-white text-[#E63946] px-3 py-1.5 rounded-lg font-black text-xs">
            <span>RESGATAR</span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </div>
        </button>
      </div>

      {/* VSL 2 Script Modal */}
      {showScriptModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 max-h-[85vh] overflow-y-auto text-left shadow-2xl">
            <div className="flex justify-between items-center border-b pb-3 mb-3">
              <h3 className="font-heading font-bold text-base text-[#1D3557]">Roteiro Oficial da Mini VSL 2 (Vendas)</h3>
              <button onClick={() => setShowScriptModal(false)} className="text-gray-500 hover:text-black font-bold text-lg">✕</button>
            </div>
            <div className="space-y-3 text-xs sm:text-sm text-[#1D3557] leading-relaxed whitespace-pre-line font-body">
              {MINI_VSL_2_SCRIPT}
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

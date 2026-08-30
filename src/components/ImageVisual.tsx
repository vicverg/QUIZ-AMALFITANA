import React from 'react';
import heroBeachImg from '../assets/images/hero_beach_toned_1788051935955.jpg';
import q1ComparisonImg from '../assets/images/q1_comparison_exact_1788052484015.jpg';
import q3Etapa3Img from '../assets/images/q3_husband_couch_scale_1788054008991.jpg';
import q4FrustrationImg from '../assets/images/q4_frustration_scale_1788052966957.jpg';
import { 
  Sparkles, 
  Flame, 
  Activity, 
  Heart, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Tag, 
  Award,
  Zap,
  TrendingDown,
  Layers,
  Scale,
  Smile,
  Search,
  Check
} from 'lucide-react';

interface ImageVisualProps {
  imageId: number;
  className?: string;
  format?: '9:16' | '1:1' | '16:9';
  alt?: string;
  customOverlayText?: string;
}

export const ImageVisual: React.FC<ImageVisualProps> = ({
  imageId,
  className = '',
  format = '9:16',
  alt = '',
  customOverlayText
}) => {
  // Determine aspect ratio class with mobile-first height constraint (20-30% of viewport)
  const aspectClass = 
    format === '1:1' 
      ? 'aspect-square max-h-[22vh] sm:max-h-[26vh] md:max-h-[260px]' 
      : format === '16:9' 
        ? 'aspect-video max-h-[20vh] sm:max-h-[24vh] md:max-h-[240px]' 
        : 'aspect-[9/16] max-h-[22vh] sm:max-h-[28vh] md:max-h-[300px]';

  // Render specific visual based on imageId (1 to 39)
  const renderVisualContent = () => {
    switch (imageId) {
      // 1. Tela Inicial
      case 1:
        return (
          <div className="w-full h-full bg-slate-900 overflow-hidden flex items-center justify-center">
            <img 
              src={heroBeachImg} 
              alt="Abdômen tonificado e definido na praia" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
            />
          </div>
        );

      // 2. Pergunta 1: Split screen antes/depois (Etapa 1/23)
      case 2:
        return (
          <div className="w-full h-full bg-slate-900 overflow-hidden flex items-center justify-center">
            <img 
              src={q1ComparisonImg} 
              alt="Comparação 1 vs 2: Gordura abdominal localizada vs abdômen plano e tonificado" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
            />
          </div>
        );

      // 3. Pergunta 2 - Card 1 (24-34 anos)
      case 3:
        return (
          <div className="relative w-full h-full bg-white flex flex-col items-center justify-center p-3 text-center border-2 border-[#A8DADC]/40 rounded-xl overflow-hidden shadow-sm">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden mb-2 border-2 border-[#A8DADC] shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" 
                alt="24 a 34 anos" 
                className="w-full h-full object-cover" 
                crossOrigin="anonymous"
              />
            </div>
            <p className="text-xs font-bold text-[#1D3557]">24 a 34 anos</p>
            <span className="text-[10px] text-[#457B9D] font-medium mt-0.5">Fase Metabólica 1</span>
          </div>
        );

      // 4. Pergunta 2 - Card 2 (35-44 anos)
      case 4:
        return (
          <div className="relative w-full h-full bg-white flex flex-col items-center justify-center p-3 text-center border-2 border-[#A8DADC]/40 rounded-xl overflow-hidden shadow-sm">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden mb-2 border-2 border-[#E63946] shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80" 
                alt="35 a 44 anos" 
                className="w-full h-full object-cover" 
                crossOrigin="anonymous"
              />
            </div>
            <p className="text-xs font-bold text-[#1D3557]">35 a 44 anos</p>
            <span className="text-[10px] text-[#E63946] font-semibold mt-0.5">Início do Bloqueio</span>
          </div>
        );

      // 5. Pergunta 2 - Card 3 (45-54 anos)
      case 5:
        return (
          <div className="relative w-full h-full bg-white flex flex-col items-center justify-center p-3 text-center border-2 border-[#A8DADC]/40 rounded-xl overflow-hidden shadow-sm">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden mb-2 border-2 border-[#FFD166] shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=300&q=80" 
                alt="45 a 54 anos" 
                className="w-full h-full object-cover" 
                crossOrigin="anonymous"
              />
            </div>
            <p className="text-xs font-bold text-[#1D3557]">45 a 54 anos</p>
            <span className="text-[10px] text-[#1D3557] font-semibold mt-0.5">Queda Hormonal</span>
          </div>
        );

      // 6. Pergunta 2 - Card 4 (55 a 60+ anos)
      case 6:
        return (
          <div className="relative w-full h-full bg-white flex flex-col items-center justify-center p-3 text-center border-2 border-[#A8DADC]/40 rounded-xl overflow-hidden shadow-sm">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden mb-2 border-2 border-[#457B9D] shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80" 
                alt="55 a 60+ anos" 
                className="w-full h-full object-cover" 
                crossOrigin="anonymous"
              />
            </div>
            <p className="text-xs font-bold text-[#1D3557]">55 a 60+ anos</p>
            <span className="text-[10px] text-[#457B9D] font-semibold mt-0.5">Resistência Máxima</span>
          </div>
        );

      // 7. Pergunta 3 (Etapa 3/23): Relação, desejo do marido e autoimagem
      case 7:
        return (
          <div className="w-full h-full bg-slate-900 overflow-hidden flex items-center justify-center">
            <img 
              src={q3Etapa3Img} 
              alt="Homem de braços cruzados em primeiro plano e mulher sentada no sofá reflexiva" 
              className="w-full h-full object-contain max-h-[140px] sm:max-h-[180px]" 
              referrerPolicy="no-referrer"
            />
          </div>
        );

      // 8. Pergunta 4 (Etapa 4/23): Mulher frustrada sentada no chão ao lado da balança
      case 8:
        return (
          <div className="w-full h-full bg-slate-900 overflow-hidden flex items-center justify-center">
            <img 
              src={q4FrustrationImg} 
              alt="Mulher reflexiva e frustrada no chão ao lado da balança e fita métrica" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
            />
          </div>
        );

      // 9. Pergunta 5: Tentativas frustradas anteriores
      case 9:
        return (
          <div className="relative w-full h-full bg-[#1D3557] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs text-red-400">
              <span className="font-semibold flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> O Ciclo da Frustração
              </span>
              <span className="bg-red-950/60 border border-red-500/30 px-2 py-0.5 rounded text-[10px]">Dietas Falhas</span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-red-400/50 mb-3 shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80" 
                  alt="Produtos de dieta e cansaço" 
                  className="w-full h-full object-cover opacity-80" 
                  crossOrigin="anonymous"
                />
              </div>
              <p className="text-xs text-red-300 font-semibold">95% das dietas falham</p>
              <p className="text-[11px] text-gray-300 max-w-[200px] mt-0.5">Porque atacam as calorias em vez de destravar os receptores de cortisol.</p>
            </div>
            <div className="bg-black/40 rounded-lg p-2 text-center text-[11px] text-[#A8DADC]">
              A culpa NUNCA foi da sua força de vontade
            </div>
          </div>
        );

      // 10. Break Validação: DNA duplo hélice & queima
      case 10:
        return (
          <div className="relative w-full h-full bg-gradient-to-b from-[#0B1A30] via-[#1D3557] to-[#0B1A30] flex flex-col items-center justify-between p-6 text-white overflow-hidden">
            <div className="z-10 bg-[#A8DADC]/10 border border-[#A8DADC]/40 px-3 py-1 rounded-full text-xs text-[#A8DADC] flex items-center gap-1.5 animate-pulse">
              <Activity className="w-3.5 h-3.5 text-[#FFD166]" /> MAPEAMENTO BIOLÓGICO
            </div>

            {/* Futuristic DNA Graphic */}
            <div className="z-10 my-auto flex flex-col items-center text-center">
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-tr from-[#A8DADC]/20 to-[#E63946]/20 border border-[#A8DADC]/50 flex items-center justify-center p-4 shadow-[0_0_30px_rgba(168,218,220,0.3)]">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#A8DADC]/40 animate-spin" style={{ animationDuration: '10s' }}></div>
                <div className="flex flex-col items-center">
                  <Flame className="w-10 h-10 text-[#FFD166] animate-pulse" />
                  <span className="text-[11px] font-bold text-[#A8DADC] mt-1">RECEPTORES</span>
                  <span className="text-[10px] text-red-400 font-bold">BLOQUEADOS</span>
                </div>
              </div>
              <p className="text-xs text-[#FFD166] font-bold mt-3 uppercase tracking-wider">Padrão Metabólico Identificado</p>
              <p className="text-[11px] text-gray-300 mt-1 max-w-[220px]">Sensibilidade adrenérgica em nível crítico.</p>
            </div>

            <div className="z-10 w-full bg-[#A8DADC]/10 border border-[#A8DADC]/30 rounded-xl p-2.5 text-center text-xs text-[#F1FAEE]">
              Grupo de 89% com receptores celulares travados
            </div>
          </div>
        );

      // 11. Pergunta 6: Infográfico glândula adrenal + cortisol
      case 11:
        return (
          <div className="relative w-full h-full bg-[#1D3557] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs">
              <span className="text-[#A8DADC] font-bold flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-[#E63946]" /> EIXO HORMONAL
              </span>
              <span className="bg-red-500/20 text-red-300 border border-red-500/40 px-2 py-0.5 rounded text-[10px]">CORTISOL ELEVADO</span>
            </div>
            
            <div className="my-auto flex flex-col items-center">
              <div className="w-full bg-[#0B1A30]/80 border border-[#A8DADC]/30 rounded-xl p-3 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2">
                  <span className="text-gray-300">Glândula Adrenal:</span>
                  <span className="text-red-400 font-bold">Hiperativada</span>
                </div>
                <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2">
                  <span className="text-gray-300">Modo Metabólico:</span>
                  <span className="text-[#FFD166] font-bold">Armazenamento</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-300">Queima Celular:</span>
                  <span className="text-red-400 font-bold">Paralisada (0%)</span>
                </div>
              </div>
              <p className="text-xs text-[#A8DADC] font-semibold mt-3 text-center">
                O cortisol atua como freio biológico da queima de gordura
              </p>
            </div>

            <div className="bg-black/30 rounded-lg p-2 text-center text-[10px] text-gray-300">
              Mecanismo científico comprovado em mulheres 35+
            </div>
          </div>
        );

      // 12. Pergunta 7: Destaque de gordura em barriga / rosto / pescoço
      case 12:
        return (
          <div className="relative w-full h-full bg-gradient-to-b from-[#2B2D42] to-[#1D3557] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs">
              <span className="text-red-400 font-bold flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> RECEPTOR DE CORTISOL
              </span>
              <span className="bg-red-500/20 text-red-300 px-2 py-0.5 rounded text-[10px]">3 Zonas Críticas</span>
            </div>

            <div className="my-auto flex flex-col items-center text-center">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-red-500 shadow-xl mb-2">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" 
                  alt="Zonas de acúmulo de gordura" 
                  className="w-full h-full object-cover" 
                  crossOrigin="anonymous"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-600/50 via-transparent to-transparent"></div>
              </div>
              <div className="flex flex-wrap gap-1.5 justify-center mt-1">
                <span className="bg-red-500/30 border border-red-500/60 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">1. Abdômen</span>
                <span className="bg-red-500/30 border border-red-500/60 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">2. Papada / Rosto</span>
                <span className="bg-red-500/30 border border-red-500/60 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">3. Flancos</span>
              </div>
            </div>

            <div className="bg-black/30 rounded-lg p-2 text-center text-[10px] text-gray-300">
              Essas áreas possuem 4x mais receptores de cortisol que o resto do corpo
            </div>
          </div>
        );

      // 13. Pergunta 8: Multitarefa / rotina exaustiva
      case 13:
        return (
          <div className="relative w-full h-full bg-[#1D3557] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs text-yellow-300">
              <span className="font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Sobrecarga Diária
              </span>
              <span className="bg-yellow-500/20 px-2 py-0.5 rounded text-[10px]">Zero Tempo Pessoal</span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-yellow-400 mb-2 shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" 
                  alt="Mulher multitarefa exausta" 
                  className="w-full h-full object-cover" 
                  crossOrigin="anonymous"
                />
              </div>
              <p className="text-xs text-yellow-300 font-bold">Cuidando de tudo e de todos...</p>
              <p className="text-[11px] text-gray-300 max-w-[210px] mt-0.5">...enquanto seu corpo acumula as toxinas do estresse crônico.</p>
            </div>
            <div className="bg-black/30 rounded-lg p-2 text-center text-[10px] text-[#A8DADC]">
              O protocolo foi feito exatamente para quem não tem tempo a perder
            </div>
          </div>
        );

      // 14. Pergunta 9: Acordar inchada e cansada
      case 14:
        return (
          <div className="relative w-full h-full bg-gradient-to-b from-[#2B2D42] to-[#1D3557] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs text-blue-300">
              <span className="font-semibold flex items-center gap-1">
                <Activity className="w-3.5 h-3.5" /> Retenção & Cansaço Matinal
              </span>
              <span className="bg-blue-500/20 px-2 py-0.5 rounded text-[10px]">Sono Não Reparador</span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-blue-400 mb-2 shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" 
                  alt="Mulher com olheiras e cansaço" 
                  className="w-full h-full object-cover opacity-90" 
                  crossOrigin="anonymous"
                />
              </div>
              <p className="text-xs text-blue-200 font-semibold">Inflamação Celular</p>
              <p className="text-[11px] text-gray-300 max-w-[210px]">Acordar pesada e inchada é sinal clássico de cortisol noturno desregulado.</p>
            </div>
            <div className="bg-black/30 rounded-lg p-2 text-center text-[10px] text-gray-300">
              Desinflamação em 7 dias com o ativador natural
            </div>
          </div>
        );

      // 15. Pergunta 10: Futuro e maturidade sem doenças
      case 15:
        return (
          <div className="relative w-full h-full bg-gradient-to-b from-[#457B9D] via-[#1D3557] to-[#0B1A30] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs text-[#FFD166]">
              <span className="font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Longevidade & Saúde
              </span>
              <span className="bg-yellow-500/20 px-2 py-0.5 rounded text-[10px]">Próximos 10-20 Anos</span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-[#FFD166] mb-2 shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=400&q=80" 
                  alt="Mulher madura olhando o horizonte" 
                  className="w-full h-full object-cover" 
                  crossOrigin="anonymous"
                />
              </div>
              <p className="text-xs text-[#FFD166] font-bold">Chegar aos 60, 70 com vitalidade</p>
              <p className="text-[11px] text-[#A8DADC] max-w-[200px]">Sem depender de remédios, com autonomia e beleza.</p>
            </div>
            <div className="bg-black/40 rounded-lg p-2 text-center text-[10px] text-gray-300">
              Sua saúde futura depende da decisão que você toma hoje
            </div>
          </div>
        );

      // 16. Pergunta 11: Compulsão por doces e carboidratos
      case 16:
        return (
          <div className="relative w-full h-full bg-[#1D3557] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs text-red-300">
              <span className="font-semibold flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Fome Emocional
              </span>
              <span className="bg-red-500/20 px-2 py-0.5 rounded text-[10px]">Pico de Glicose</span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-red-400 mb-2 shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80" 
                  alt="Fome noturna de doces" 
                  className="w-full h-full object-cover opacity-85" 
                  crossOrigin="anonymous"
                />
              </div>
              <p className="text-xs text-red-300 font-semibold">Vontade no Automático</p>
              <p className="text-[11px] text-gray-300 max-w-[210px]">O cérebro sob cortisol exige açúcar instantâneo para aliviar a tensão.</p>
            </div>
            <div className="bg-black/40 rounded-lg p-2 text-center text-[10px] text-[#A8DADC]">
              Estabilização biológica do apetite sem sofrimento
            </div>
          </div>
        );

      // 17. Mini VSL 1 - Thumbnail (16:9)
      case 17:
        return (
          <div className="relative w-full h-full bg-gradient-to-r from-[#1D3557] via-[#457B9D] to-[#1D3557] flex items-center justify-between p-6 text-white overflow-hidden">
            <div className="z-10 flex flex-col max-w-[65%]">
              <span className="bg-[#E63946] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full w-max mb-1 uppercase tracking-wider">
                Segredo Revelado
              </span>
              <h3 className="text-sm sm:text-base font-extrabold text-[#FFD166]">O Freio de Mão do Metabolismo</h3>
              <p className="text-xs text-gray-200 mt-1 line-clamp-2">Descubra por que dietas não funcionam se o cortisol estiver alto (90 segundos).</p>
            </div>
            <div className="z-10 flex flex-col items-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-[#FFD166] shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80" 
                  alt="Dra. Especialista" 
                  className="w-full h-full object-cover" 
                  crossOrigin="anonymous"
                />
              </div>
            </div>
          </div>
        );

      // 18. Pergunta 12: Mulher italiana 55-60 anos na Costa Amalfitana
      case 18:
        return (
          <div className="relative w-full h-full bg-gradient-to-b from-[#A8DADC] via-[#457B9D] to-[#1D3557] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs">
              <span className="bg-[#1D3557]/80 text-[#FFD166] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                🇮🇹 Costa Amalfitana
              </span>
              <span className="bg-white/20 text-white px-2 py-0.5 rounded text-[10px]">Longevidade Recorde</span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-3 border-[#FFD166] mb-2 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" 
                  alt="Mulher italiana elegante na Costa Amalfitana" 
                  className="w-full h-full object-cover" 
                  crossOrigin="anonymous"
                />
              </div>
              <p className="text-xs text-[#FFD166] font-bold">Elegantes & Magras aos 60+</p>
              <p className="text-[11px] text-[#F1FAEE] max-w-[210px]">Mesmo comendo massas, queijos e vinhos da região.</p>
            </div>
            <div className="bg-black/40 rounded-lg p-2 text-center text-[10px] text-[#A8DADC]">
              O segredo dos nutrientes anti-cortisol da Itália
            </div>
          </div>
        );

      // 19. Pergunta 13: Split screen brasileira vs italiana
      case 19:
        return (
          <div className="relative w-full h-full bg-[#1D3557] flex flex-col text-white overflow-hidden">
            <div className="grid grid-cols-2 h-full">
              <div className="bg-[#2B2D42] p-3 flex flex-col justify-between border-r border-[#A8DADC]/30">
                <span className="bg-red-500/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded w-max">
                  Mulher 50a
                </span>
                <div className="my-auto flex flex-col items-center text-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border border-red-400 mb-1 grayscale">
                    <img 
                      src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80" 
                      alt="Brasileira estressada" 
                      className="w-full h-full object-cover" 
                      crossOrigin="anonymous"
                    />
                  </div>
                  <p className="text-[11px] text-red-300 font-bold">Cortisol Alto</p>
                  <p className="text-[9px] text-gray-400">Envelhecimento precoce</p>
                </div>
                <div className="text-[9px] text-gray-400 text-center bg-black/40 py-0.5 rounded">Metabolismo travado</div>
              </div>

              <div className="bg-gradient-to-b from-[#1D3557] to-[#457B9D] p-3 flex flex-col justify-between">
                <span className="bg-emerald-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded w-max self-end">
                  Italiana 60a
                </span>
                <div className="my-auto flex flex-col items-center text-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-[#FFD166] mb-1">
                    <img 
                      src="https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=200&q=80" 
                      alt="Italiana radiante" 
                      className="w-full h-full object-cover" 
                      crossOrigin="anonymous"
                    />
                  </div>
                  <p className="text-[11px] text-[#FFD166] font-bold">Cortisol Zerado</p>
                  <p className="text-[9px] text-[#A8DADC]">Pele firme & jovem</p>
                </div>
                <div className="text-[9px] text-emerald-300 font-semibold text-center bg-emerald-950/60 py-0.5 rounded">Queima ativa 24h</div>
              </div>
            </div>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#1D3557] border border-[#FFD166] text-[#FFD166] text-[10px] font-bold px-2 py-0.5 rounded-full">
              Menos de 7% é Genética
            </div>
          </div>
        );

      // 20. Pergunta 14: Universidade de Roma + gráficos
      case 20:
        return (
          <div className="relative w-full h-full bg-[#1D3557] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs">
              <span className="text-[#A8DADC] font-bold flex items-center gap-1">
                🏛️ ESTUDO CIENTÍFICO
              </span>
              <span className="bg-white/10 px-2 py-0.5 rounded text-[10px]">Univ. de Roma</span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-full bg-[#0B1A30] border border-[#A8DADC]/40 rounded-xl p-3 mb-2">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-300">Queda no Cortisol:</span>
                  <span className="text-emerald-400 font-bold">-84.2%</span>
                </div>
                <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden mb-2">
                  <div className="bg-emerald-500 h-full w-[84%]"></div>
                </div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-300">Ativação Lipolítica:</span>
                  <span className="text-[#FFD166] font-bold">+312%</span>
                </div>
                <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#FFD166] h-full w-[95%]"></div>
                </div>
              </div>
              <p className="text-xs text-[#FFD166] font-semibold">Nutrientes bioativos da Costa Amalfitana</p>
            </div>
            <div className="bg-black/30 rounded-lg p-2 text-center text-[10px] text-gray-300">
              Descoberta médica publicada e comprovada
            </div>
          </div>
        );

      // 21. Pergunta 15: Split screen -5kg vs +5kg com balança
      case 21:
        return (
          <div className="relative w-full h-full bg-gradient-to-b from-[#1D3557] to-[#457B9D] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs">
              <span className="text-[#FFD166] font-bold flex items-center gap-1">
                <Scale className="w-3.5 h-3.5" /> META DE RESULTADO
              </span>
              <span className="bg-[#E63946] text-white px-2 py-0.5 rounded text-[10px] font-bold">3 SEMANAS</span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-[#FFD166] mb-2 shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" 
                  alt="Mulher com fita métrica feliz" 
                  className="w-full h-full object-cover" 
                  crossOrigin="anonymous"
                />
              </div>
              <div className="bg-[#1D3557]/90 border border-[#FFD166] px-4 py-1.5 rounded-full text-xs font-bold text-[#FFD166] shadow-lg">
                Até 5 kg em 3 semanas
              </div>
              <p className="text-[11px] text-[#A8DADC] mt-1">Sem passar fome e sem efeito sanfona</p>
            </div>
            <div className="bg-black/30 rounded-lg p-2 text-center text-[10px] text-gray-200">
              Calibração personalizada de acordo com sua meta
            </div>
          </div>
        );

      // 22. Pergunta 16: Mulher com arrependimento olhando espelho
      case 22:
        return (
          <div className="relative w-full h-full bg-gradient-to-b from-[#2B2D42] to-[#1D3557] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs text-red-400">
              <span className="font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> O CUSTO DA INAÇÃO
              </span>
              <span className="bg-red-500/20 px-2 py-0.5 rounded text-[10px]">Daqui a 1 Ano</span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-red-400 mb-2 shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" 
                  alt="Expressão de arrependimento" 
                  className="w-full h-full object-cover filter contrast-125" 
                  crossOrigin="anonymous"
                />
              </div>
              <p className="text-xs text-red-300 font-bold">"E se eu não fizer nada agora?"</p>
              <p className="text-[11px] text-gray-300 max-w-[210px] mt-0.5">Mais quilos acumulados, mais cansaço e a sensação de impotência.</p>
            </div>
            <div className="bg-black/40 rounded-lg p-2 text-center text-[10px] text-[#A8DADC]">
              Você tem a oportunidade de escolher um caminho diferente hoje
            </div>
          </div>
        );

      // 23. Pergunta 17: Intimidade e confiança
      case 23:
        return (
          <div className="relative w-full h-full bg-gradient-to-b from-[#1D3557] via-[#2B2D42] to-[#1D3557] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs text-pink-300">
              <span className="font-semibold flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 fill-current" /> Intimidade & Desejo
              </span>
              <span className="bg-pink-500/20 px-2 py-0.5 rounded text-[10px]">Amor Próprio</span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-pink-400 mb-2 shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" 
                  alt="Insegurança com o próprio corpo" 
                  className="w-full h-full object-cover" 
                  crossOrigin="anonymous"
                />
              </div>
              <p className="text-xs text-pink-200 font-semibold">Voltar a se sentir desejada</p>
              <p className="text-[11px] text-gray-300 max-w-[210px] mt-0.5">Acender novamente a chama do relacionamento com confiança total.</p>
            </div>
            <div className="bg-black/40 rounded-lg p-2 text-center text-[10px] text-gray-300">
              O poder de se olhar no espelho e se apaixonar por você mesma
            </div>
          </div>
        );

      // 24. Prova Social 1: Maria 47 anos (1:1)
      case 24:
        return (
          <div className="relative w-full h-full bg-white flex flex-col justify-between p-3 rounded-xl border-2 border-emerald-500/30 overflow-hidden shadow-md">
            <div className="flex justify-between items-center text-[10px]">
              <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Verificado
              </span>
              <span className="text-gray-500 font-medium">São Paulo, SP</span>
            </div>
            <div className="my-auto flex items-center gap-3">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 border-emerald-500 flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80" 
                  alt="Maria, 47 anos" 
                  className="w-full h-full object-cover" 
                  crossOrigin="anonymous"
                />
              </div>
              <div>
                <p className="text-xs font-bold text-[#1D3557]">Maria Silveira, 47a</p>
                <p className="text-xs text-[#E63946] font-extrabold">-7,4 kg em 4 semanas</p>
                <p className="text-[11px] text-gray-600 italic mt-1 line-clamp-2">"Minhas roupas antigas voltaram a servir perfeitamente!"</p>
              </div>
            </div>
            <div className="bg-emerald-50 text-[10px] text-emerald-800 font-medium py-1 px-2 rounded text-center">
              Protocolo Lipo Amalfitana aplicado
            </div>
          </div>
        );

      // 25. Prova Social 2: Carla 52 anos (1:1)
      case 25:
        return (
          <div className="relative w-full h-full bg-white flex flex-col justify-between p-3 rounded-xl border-2 border-emerald-500/30 overflow-hidden shadow-md">
            <div className="flex justify-between items-center text-[10px]">
              <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Verificado
              </span>
              <span className="text-gray-500 font-medium">Curitiba, PR</span>
            </div>
            <div className="my-auto flex items-center gap-3">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 border-emerald-500 flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=300&q=80" 
                  alt="Carla, 52 anos" 
                  className="w-full h-full object-cover" 
                  crossOrigin="anonymous"
                />
              </div>
              <div>
                <p className="text-xs font-bold text-[#1D3557]">Carla Mendonça, 52a</p>
                <p className="text-xs text-[#E63946] font-extrabold">-6,1 kg em 3 semanas</p>
                <p className="text-[11px] text-gray-600 italic mt-1 line-clamp-2">"Meu marido voltou a me olhar como na época do namoro!"</p>
              </div>
            </div>
            <div className="bg-emerald-50 text-[10px] text-emerald-800 font-medium py-1 px-2 rounded text-center">
              Pele firme e desinchaço facial
            </div>
          </div>
        );

      // 26. Prova Social 3: Helena 58 anos (1:1)
      case 26:
        return (
          <div className="relative w-full h-full bg-white flex flex-col justify-between p-3 rounded-xl border-2 border-emerald-500/30 overflow-hidden shadow-md">
            <div className="flex justify-between items-center text-[10px]">
              <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Verificado
              </span>
              <span className="text-gray-500 font-medium">Belo Horizonte, MG</span>
            </div>
            <div className="my-auto flex items-center gap-3">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 border-emerald-500 flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80" 
                  alt="Helena, 58 anos" 
                  className="w-full h-full object-cover" 
                  crossOrigin="anonymous"
                />
              </div>
              <div>
                <p className="text-xs font-bold text-[#1D3557]">Helena Duarte, 58a</p>
                <p className="text-xs text-[#E63946] font-extrabold">-8,2 kg em 5 semanas</p>
                <p className="text-[11px] text-gray-600 italic mt-1 line-clamp-2">"Pareço 10 anos mais jovem! Meus netos ficaram impressionados."</p>
              </div>
            </div>
            <div className="bg-emerald-50 text-[10px] text-emerald-800 font-medium py-1 px-2 rounded text-center">
              Eliminação da papada e barriga
            </div>
          </div>
        );

      // 27. Pergunta 18: Pose de poder / autoestima
      case 27:
        return (
          <div className="relative w-full h-full bg-gradient-to-b from-[#1D3557] to-[#457B9D] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs">
              <span className="text-[#FFD166] font-bold flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 fill-current" /> PRIORIDADE MÁXIMA
              </span>
              <span className="bg-white/10 px-2 py-0.5 rounded text-[10px]">Empoderamento</span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-[#FFD166] mb-2 shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" 
                  alt="Mulher confiante em pose de poder" 
                  className="w-full h-full object-cover" 
                  crossOrigin="anonymous"
                />
              </div>
              <p className="text-xs text-[#FFD166] font-bold">Você no Controle de Novo</p>
              <p className="text-[11px] text-[#F1FAEE] max-w-[210px]">Sua saúde e autoestima são inegociáveis a partir de agora.</p>
            </div>
            <div className="bg-black/30 rounded-lg p-2 text-center text-[10px] text-[#A8DADC]">
              O primeiro passo para a virada definitiva
            </div>
          </div>
        );

      // 28. Pergunta 19: Expressão decidida
      case 28:
        return (
          <div className="relative w-full h-full bg-[#1D3557] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs text-emerald-400">
              <span className="font-bold flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-current text-[#FFD166]" /> DECISÃO FIRME
              </span>
              <span className="bg-emerald-500/20 px-2 py-0.5 rounded text-[10px]">Começar Hoje</span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-emerald-400 mb-2 shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" 
                  alt="Olhar focado e punho cerrado" 
                  className="w-full h-full object-cover" 
                  crossOrigin="anonymous"
                />
              </div>
              <p className="text-xs text-emerald-300 font-bold">Solução 100% Natural e Segura</p>
              <p className="text-[11px] text-gray-300 max-w-[210px] mt-0.5">Sem remédios pesados, sem efeito colateral.</p>
            </div>
            <div className="bg-black/40 rounded-lg p-2 text-center text-[10px] text-[#FFD166]">
              Acesso garantido ao protocolo calibrado
            </div>
          </div>
        );

      // 29. Pergunta 20: Gastos anteriores em dietas
      case 29:
        return (
          <div className="relative w-full h-full bg-[#2B2D42] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs text-red-400">
              <span className="font-bold flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" /> DINHEIRO PERDIDO
              </span>
              <span className="bg-red-500/20 px-2 py-0.5 rounded text-[10px]">Investimento Passado</span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-red-400 mb-2 shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80" 
                  alt="Recibos e tratamentos caros" 
                  className="w-full h-full object-cover opacity-80" 
                  crossOrigin="anonymous"
                />
              </div>
              <p className="text-xs text-red-300 font-bold">Chega de jogar dinheiro fora</p>
              <p className="text-[11px] text-gray-300 max-w-[210px] mt-0.5">Com remédios caros e consultas que não resolvem a causa biológica.</p>
            </div>
            <div className="bg-black/40 rounded-lg p-2 text-center text-[10px] text-[#A8DADC]">
              Investimento acessível com garantia blindada
            </div>
          </div>
        );

      // 30. Pergunta 21: Ícones flutuantes dos impedimentos
      case 30:
        return (
          <div className="relative w-full h-full bg-[#1D3557] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs">
              <span className="text-[#FFD166] font-bold flex items-center gap-1">
                <Search className="w-3.5 h-3.5" /> BARREIRAS METABÓLICAS
              </span>
              <span className="bg-white/10 px-2 py-0.5 rounded text-[10px]">Diagnóstico</span>
            </div>
            <div className="my-auto grid grid-cols-2 gap-2 w-full max-w-[240px]">
              <div className="bg-[#0B1A30] border border-[#A8DADC]/40 rounded-lg p-2 flex flex-col items-center text-center">
                <Clock className="w-5 h-5 text-[#FFD166] mb-1" />
                <span className="text-[10px] font-bold text-gray-200">Falta de Tempo</span>
              </div>
              <div className="bg-[#0B1A30] border border-[#A8DADC]/40 rounded-lg p-2 flex flex-col items-center text-center">
                <Activity className="w-5 h-5 text-[#E63946] mb-1" />
                <span className="text-[10px] font-bold text-gray-200">Metabolismo Lento</span>
              </div>
              <div className="bg-[#0B1A30] border border-[#A8DADC]/40 rounded-lg p-2 flex flex-col items-center text-center">
                <Flame className="w-5 h-5 text-yellow-400 mb-1" />
                <span className="text-[10px] font-bold text-gray-200">Compulsão Doce</span>
              </div>
              <div className="bg-[#0B1A30] border border-[#A8DADC]/40 rounded-lg p-2 flex flex-col items-center text-center">
                <Zap className="w-5 h-5 text-blue-400 mb-1" />
                <span className="text-[10px] font-bold text-gray-200">Cansaço Extremo</span>
              </div>
            </div>
            <div className="bg-black/30 rounded-lg p-2 text-center text-[10px] text-[#A8DADC]">
              Todas essas 4 travas são resolvidas no mesmo protocolo
            </div>
          </div>
        );

      // 31. Pergunta 22: Assinatura de compromisso
      case 31:
        return (
          <div className="relative w-full h-full bg-gradient-to-b from-[#1D3557] to-[#457B9D] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs text-emerald-300">
              <span className="font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> TERMO DE ADESÃO
              </span>
              <span className="bg-emerald-500/20 px-2 py-0.5 rounded text-[10px]">100% Comprometida</span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-[#FFD166] mb-2 shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" 
                  alt="Mulher assinando compromisso com a própria saúde" 
                  className="w-full h-full object-cover" 
                  crossOrigin="anonymous"
                />
              </div>
              <p className="text-xs text-[#FFD166] font-bold">Apenas 2 minutos por dia</p>
              <p className="text-[11px] text-[#F1FAEE] max-w-[210px] mt-0.5">Sem rotinas complexas ou exercícios extenuantes.</p>
            </div>
            <div className="bg-black/30 rounded-lg p-2 text-center text-[10px] text-gray-200">
              Milhares de vidas transformadas com simplicidade
            </div>
          </div>
        );

      // 32. Pergunta 23: Cupom MODELO 35% OFF com confetes
      case 32:
        return (
          <div className="relative w-full h-full bg-gradient-to-b from-[#1D3557] via-[#2B2D42] to-[#1D3557] flex flex-col justify-between p-5 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs">
              <span className="bg-[#FFD166] text-[#1D3557] font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> PACIENTE MODELO
              </span>
              <span className="bg-[#E63946] text-white px-2 py-0.5 rounded text-[10px] font-bold">DESCONTO MÁXIMO</span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-full max-w-[220px] bg-gradient-to-tr from-[#FFD166] via-amber-200 to-[#FFD166] text-[#1D3557] p-4 rounded-xl shadow-2xl border-2 border-white animate-pulse-subtle">
                <p className="text-[10px] uppercase font-bold tracking-widest text-[#1D3557]/80">Cupom de Acesso</p>
                <h4 className="text-2xl font-black text-[#1D3557] my-1">35% OFF</h4>
                <div className="bg-[#1D3557] text-[#FFD166] text-[10px] font-bold py-1 rounded tracking-wider">
                  CÓDIGO: MODELO35
                </div>
              </div>
              <p className="text-xs text-[#A8DADC] mt-3 font-semibold">Economia garantida + Bônus Inclusos</p>
            </div>
            <div className="bg-black/40 rounded-lg p-2 text-center text-[10px] text-gray-300">
              Válido para liberação imediata do protocolo
            </div>
          </div>
        );

      // 33. Loading Diagnóstico (DNA futurista & partículas)
      case 33:
        return (
          <div className="relative w-full h-full bg-gradient-to-b from-[#0B1A30] via-[#1D3557] to-[#0B1A30] flex flex-col items-center justify-between p-6 text-white overflow-hidden">
            <div className="z-10 bg-[#A8DADC]/10 border border-[#A8DADC]/40 px-3 py-1 rounded-full text-xs text-[#A8DADC] flex items-center gap-1.5 animate-pulse">
              <Activity className="w-3.5 h-3.5 text-[#FFD166]" /> SISTEMA DE CÁLCULO ATIVADO
            </div>

            <div className="z-10 my-auto flex flex-col items-center text-center">
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-tr from-[#A8DADC]/30 to-[#E63946]/30 border-2 border-[#A8DADC] flex items-center justify-center p-4 shadow-[0_0_40px_rgba(230,57,70,0.4)]">
                <Flame className="w-12 h-12 text-[#FFD166] animate-bounce" />
              </div>
              <p className="text-sm font-bold text-[#FFD166] mt-3">Calibrando Fórmula Celular</p>
              <p className="text-xs text-gray-300 mt-0.5">Adaptando miligramagem para sua faixa etária</p>
            </div>

            <div className="z-10 w-full text-center text-xs text-[#A8DADC]">
              Quase pronto para exibição...
            </div>
          </div>
        );

      // 34. Mini VSL 2 - Thumbnail (16:9)
      case 34:
        return (
          <div className="relative w-full h-full bg-gradient-to-r from-[#1D3557] via-[#457B9D] to-[#1D3557] flex items-center justify-between p-5 text-white overflow-hidden">
            <div className="z-10 flex flex-col max-w-[65%]">
              <span className="bg-[#E63946] text-white text-[10px] font-bold px-2 py-0.5 rounded-full w-max mb-1 uppercase tracking-wider">
                Apresentação Oficial
              </span>
              <h3 className="text-sm sm:text-base font-extrabold text-[#FFD166]">Lipo Amalfitana em Ação</h3>
              <p className="text-[11px] text-gray-200 mt-1 line-clamp-2">Veja como o ativador biológico queima até 5kg em 3 semanas (2 minutos).</p>
            </div>
            <div className="z-10 flex flex-col items-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-[#FFD166] shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80" 
                  alt="Apresentação do Produto" 
                  className="w-full h-full object-cover" 
                  crossOrigin="anonymous"
                />
              </div>
            </div>
          </div>
        );

      // 35. Oferta Final - Hero (9:16)
      case 35:
        return (
          <div className="relative w-full h-full bg-gradient-to-b from-[#1D3557] via-[#457B9D] to-[#1D3557] flex flex-col justify-between p-6 text-white overflow-hidden">
            <div className="w-full flex justify-between items-center text-xs">
              <span className="bg-[#FFD166] text-[#1D3557] font-extrabold px-2.5 py-0.5 rounded-full">
                35% OFF LIBERADO
              </span>
              <span className="bg-[#E63946] text-white font-bold px-2 py-0.5 rounded text-[10px]">
                + R$ 311 EM BÔNUS
              </span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border-3 border-[#FFD166] mb-3 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" 
                  alt="Mulher radiante e em forma segurando produto" 
                  className="w-full h-full object-cover" 
                  crossOrigin="anonymous"
                />
              </div>
              <h3 className="text-base font-extrabold text-[#FFD166]">Protocolo Lipo Amalfitana</h3>
              <p className="text-xs text-[#F1FAEE] mt-0.5">Sua vaga como Paciente Modelo foi confirmada!</p>
            </div>
            <div className="bg-black/40 rounded-xl p-2.5 text-center text-xs text-[#A8DADC] border border-white/10">
              Garantia Incondicional de 30 Dias
            </div>
          </div>
        );

      // 36. Produto Frasco (1:1)
      case 36:
        return (
          <div className="relative w-full h-full bg-gradient-to-b from-white to-[#F1FAEE] flex flex-col items-center justify-center p-4 border-2 border-[#A8DADC] rounded-2xl overflow-hidden shadow-xl">
            <div className="absolute top-2 right-2 bg-[#E63946] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              Fórmula Original
            </div>
            <div className="relative my-auto flex flex-col items-center">
              <div className="w-28 h-36 bg-gradient-to-b from-amber-700 via-amber-900 to-amber-950 rounded-2xl shadow-2xl border-4 border-amber-950/30 flex flex-col items-center justify-between p-2 text-center text-white relative">
                {/* Bottle Cap */}
                <div className="absolute -top-3 w-12 h-4 bg-amber-950 rounded-t border-t border-amber-500"></div>
                {/* Bottle Label */}
                <div className="w-full h-full bg-[#1D3557] rounded-lg border border-[#FFD166]/60 p-1.5 flex flex-col justify-between items-center shadow-inner">
                  <span className="text-[8px] tracking-widest text-[#A8DADC] font-bold">COSTA AMALFITANA</span>
                  <div className="my-auto">
                    <p className="text-[11px] font-black text-[#FFD166] leading-tight">LIPO</p>
                    <p className="text-[9px] font-extrabold text-white tracking-wider">AMALFITANA</p>
                  </div>
                  <span className="text-[7px] text-emerald-300 font-bold">ATIVADOR BIOLÓGICO</span>
                </div>
              </div>
            </div>
            <p className="text-xs font-black text-[#1D3557] mt-2">Frasco Oficial 60 Doses</p>
            <p className="text-[10px] text-[#457B9D]">Nutracêutico Italiano Puro</p>
          </div>
        );

      // 37. Bônus Stack (9:16 ou 1:1)
      case 37:
        return (
          <div className="relative w-full h-full bg-gradient-to-b from-[#1D3557] to-[#457B9D] flex flex-col justify-between p-4 text-white overflow-hidden rounded-2xl border-2 border-[#FFD166]">
            <div className="w-full flex justify-between items-center text-xs">
              <span className="bg-[#FFD166] text-[#1D3557] font-bold px-2 py-0.5 rounded text-[10px]">
                3 PRESENTES EXCLUSIVOS
              </span>
              <span className="text-emerald-300 font-bold text-[11px]">100% GRÁTIS</span>
            </div>
            <div className="my-auto flex flex-col gap-1.5 w-full">
              <div className="bg-white/10 border border-white/20 rounded-lg p-2 flex items-center gap-2">
                <span className="bg-[#FFD166] text-[#1D3557] font-black text-xs w-6 h-6 rounded flex items-center justify-center">1</span>
                <div>
                  <p className="text-xs font-bold text-white">Guia Detox 7 Dias</p>
                  <p className="text-[10px] text-gray-300">Valor real: R$ 97,00</p>
                </div>
              </div>
              <div className="bg-white/10 border border-white/20 rounded-lg p-2 flex items-center gap-2">
                <span className="bg-[#FFD166] text-[#1D3557] font-black text-xs w-6 h-6 rounded flex items-center justify-center">2</span>
                <div>
                  <p className="text-xs font-bold text-white">Sono Anti-Cortisol</p>
                  <p className="text-[10px] text-gray-300">Valor real: R$ 67,00</p>
                </div>
              </div>
              <div className="bg-white/10 border border-white/20 rounded-lg p-2 flex items-center gap-2">
                <span className="bg-[#FFD166] text-[#1D3557] font-black text-xs w-6 h-6 rounded flex items-center justify-center">3</span>
                <div>
                  <p className="text-xs font-bold text-white">Comunidade VIP</p>
                  <p className="text-[10px] text-gray-300">Valor real: R$ 147,00</p>
                </div>
              </div>
            </div>
            <div className="bg-[#FFD166] text-[#1D3557] font-extrabold text-center py-1.5 rounded-lg text-xs shadow-md">
              Economia Extra: R$ 311,00 GRÁTIS
            </div>
          </div>
        );

      // 38. Selo de Garantia 30 Dias (1:1)
      case 38:
        return (
          <div className="relative w-full h-full bg-white flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-[#FFD166] shadow-lg">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-[#FFD166] via-amber-200 to-[#FFD166] border-4 border-white shadow-xl flex flex-col items-center justify-center text-center p-2">
              <ShieldCheck className="w-8 h-8 text-[#1D3557] mb-0.5" />
              <span className="text-[10px] font-black text-[#1D3557] leading-none">30 DIAS</span>
              <span className="text-[8px] font-extrabold text-[#1D3557] tracking-wider">GARANTIA</span>
              <span className="text-[7px] text-[#E63946] font-black">RISCO ZERO</span>
            </div>
            <p className="text-xs font-bold text-[#1D3557] mt-2 text-center">Garantia Blindada</p>
            <p className="text-[10px] text-[#457B9D] text-center">Ou você ama seus resultados ou devolvemos 100%</p>
          </div>
        );

      // 39. Contador de Escassez 47/150 (16:9)
      case 39:
        return (
          <div className="relative w-full h-full bg-[#1D3557] flex flex-col justify-between p-4 rounded-xl border-2 border-[#E63946] text-white shadow-lg">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#FFD166] font-bold flex items-center gap-1">
                <AlertTriangle className="w-4 h-4 text-[#E63946] animate-pulse" /> ESTOQUE CRÍTICO
              </span>
              <span className="bg-[#E63946] text-white font-extrabold px-2 py-0.5 rounded text-[10px] animate-pulse">
                ÚLTIMOS FRASCOS
              </span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <div className="text-2xl font-black text-[#FFD166] tracking-wider">
                47 <span className="text-sm font-semibold text-gray-400">/ 150 unidades</span>
              </div>
              <div className="w-full bg-gray-700 h-3 rounded-full overflow-hidden mt-2 border border-gray-600">
                <div className="bg-gradient-to-r from-yellow-500 to-[#E63946] h-full w-[31%] animate-pulse"></div>
              </div>
            </div>
            <p className="text-[10px] text-gray-300 text-center">Devido ao desconto de paciente modelo, o lote pode esgotar a qualquer momento.</p>
          </div>
        );

      default:
        return (
          <div className="w-full h-full bg-[#1D3557] flex items-center justify-center p-4 text-white text-center">
            <div>
              <Sparkles className="w-8 h-8 text-[#FFD166] mx-auto mb-2" />
              <p className="text-xs font-semibold">Lipo Amalfitana</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div 
      id={`image-visual-${imageId}`}
      className={`relative w-full overflow-hidden rounded-2xl shadow-md select-none ${aspectClass} ${className}`}
    >
      {renderVisualContent()}
      
      {customOverlayText && (
        <div className="absolute bottom-0 inset-x-0 bg-black/70 backdrop-blur-sm text-white text-xs py-1.5 px-3 text-center font-medium">
          {customOverlayText}
        </div>
      )}
    </div>
  );
};

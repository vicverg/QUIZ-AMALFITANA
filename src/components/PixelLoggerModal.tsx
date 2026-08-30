import React from 'react';
import { X, Activity, CheckCircle2, Copy, Check } from 'lucide-react';
import { PixelEvent } from '../types';

interface PixelLoggerModalProps {
  isOpen: boolean;
  onClose: () => void;
  events: PixelEvent[];
}

export const PixelLoggerModal: React.FC<PixelLoggerModalProps> = ({
  isOpen,
  onClose,
  events
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen) return null;

  const handleCopyLogs = () => {
    navigator.clipboard.writeText(JSON.stringify(events, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl relative max-h-[85vh] flex flex-col text-left">
        <div className="flex justify-between items-center border-b pb-3 mb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#E63946]" />
            <h3 className="font-heading font-bold text-base text-[#1D3557]">
              Eventos de Rastreamento (Pixel / GA4)
            </h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-black font-bold">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-[#457B9D] mb-3">
          Monitoramento em tempo real dos gatilhos de conversão e eventos de funil:
        </p>

        {/* Events List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {events.length === 0 ? (
            <p className="text-xs text-gray-400 italic">Nenhum evento registrado ainda.</p>
          ) : (
            events.map((evt) => (
              <div 
                key={evt.id} 
                className="bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs font-mono flex flex-col gap-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#1D3557] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {evt.name}
                  </span>
                  <span className="text-[10px] text-gray-400">{evt.timestamp}</span>
                </div>
                <pre className="text-[10px] text-gray-600 bg-white p-1.5 rounded border overflow-x-auto">
                  {JSON.stringify(evt.payload, null, 2)}
                </pre>
              </div>
            ))
          )}
        </div>

        <div className="pt-3 border-t mt-3 flex items-center gap-2">
          <button
            onClick={handleCopyLogs}
            className="flex-1 bg-[#1D3557] hover:bg-[#457B9D] text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copiado!' : 'Copiar JSON dos Eventos'}</span>
          </button>
          <button
            onClick={onClose}
            className="bg-gray-200 hover:bg-gray-300 text-[#1D3557] text-xs font-bold py-2.5 px-4 rounded-xl cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

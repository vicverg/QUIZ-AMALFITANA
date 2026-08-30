import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  CreditCard, 
  Zap, 
  FileText, 
  Copy, 
  Check, 
  Sparkles, 
  Clock,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CustomerOrder } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  coupon: string;
  onPurchaseComplete: (order: CustomerOrder) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  coupon = 'MODELO 35%',
  onPurchaseComplete
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit_card' | 'boleto'>('pix');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cpf, setCpf] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardInstallments, setCardInstallments] = useState('12');
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [copiedPix, setCopiedPix] = useState(false);

  if (!isOpen) return null;

  const originalPrice = 297;
  const discount = 104;
  const finalPrice = 193;

  const mockPixCode = '00020101021226830014br.gov.bcb.pix2561pix.lipoamalfitana.com/qr/8947291837492174892305204000053039865802BR5920LIPO AMALFITANA LTDA6009SAO PAULO62070503***6304E8A2';

  const handleCopyPix = () => {
    navigator.clipboard.writeText(mockPixCode);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      alert('Por favor, preencha nome, e-mail e telefone.');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsCompleted(true);
      
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.5 }
        });
      } catch (e) {}

      onPurchaseComplete({
        name,
        email,
        phone,
        cpf,
        paymentMethod,
        coupon,
        discount,
        finalPrice
      });
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl relative my-auto border border-gray-100 max-h-[92vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!isCompleted ? (
          <div>
            {/* Header */}
            <div className="text-center mb-4">
              <div className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[11px] font-extrabold px-3 py-1 rounded-full mb-1">
                <Lock className="w-3.5 h-3.5 text-emerald-600" /> Checkout Seguro SSL 256-bit
              </div>
              <h3 className="font-heading text-xl font-extrabold text-[#1D3557]">
                Finalizar Pedido Oficial
              </h3>
              <p className="text-xs text-[#457B9D]">
                Lipo Amalfitana 60 Doses + 3 Bônus Exclusivos
              </p>
            </div>

            {/* Order Summary Pill */}
            <div className="bg-[#F1FAEE] border border-[#A8DADC] rounded-2xl p-3.5 mb-4 text-xs space-y-1.5">
              <div className="flex justify-between text-gray-600">
                <span>Protocolo Lipo Amalfitana</span>
                <span className="line-through">R$ 297,00</span>
              </div>
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Desconto Paciente Modelo ({coupon})</span>
                <span>- R$ 104,00</span>
              </div>
              <div className="flex justify-between text-[#457B9D]">
                <span>3 Bônus Exclusivos</span>
                <span className="text-emerald-600 font-bold">GRÁTIS</span>
              </div>
              <div className="border-t border-gray-300 pt-1.5 flex justify-between items-center text-sm font-extrabold text-[#1D3557]">
                <span>Total a Pagar:</span>
                <span className="text-xl text-[#E63946]">R$ 193,00</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Payment Method Selector */}
              <div>
                <label className="block text-xs font-bold text-[#1D3557] mb-1.5">
                  Escolha a Forma de Pagamento:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('pix')}
                    className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                      paymentMethod === 'pix'
                        ? 'bg-[#E63946]/10 border-[#E63946] text-[#E63946] shadow-sm'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Zap className="w-4 h-4 fill-current" />
                    <span>PIX (Instantâneo)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('credit_card')}
                    className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                      paymentMethod === 'credit_card'
                        ? 'bg-[#E63946]/10 border-[#E63946] text-[#E63946] shadow-sm'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Cartão (12x)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('boleto')}
                    className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                      paymentMethod === 'boleto'
                        ? 'bg-[#E63946]/10 border-[#E63946] text-[#E63946] shadow-sm'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    <span>Boleto</span>
                  </button>
                </div>
              </div>

              {/* Personal Details */}
              <div className="space-y-2">
                <div>
                  <label className="block text-xs font-semibold text-[#1D3557] mb-1">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Maria Silva"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full text-xs p-2.5 border border-gray-300 rounded-xl focus:outline-none focus:border-[#E63946]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#1D3557] mb-1">
                      E-mail para Receber o Protocolo
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="seuemail@exemplo.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full text-xs p-2.5 border border-gray-300 rounded-xl focus:outline-none focus:border-[#E63946]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1D3557] mb-1">
                      WhatsApp / Celular (com DDD)
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(11) 99999-9999"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full text-xs p-2.5 border border-gray-300 rounded-xl focus:outline-none focus:border-[#E63946]"
                    />
                  </div>
                </div>
              </div>

              {/* Specific Payment Input Fields */}
              {paymentMethod === 'credit_card' && (
                <div className="p-3 bg-gray-50 border border-gray-200 rounded-2xl space-y-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">Número do Cartão</label>
                    <input
                      type="text"
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber}
                      onChange={e => setCardNumber(e.target.value)}
                      className="w-full text-xs p-2 border border-gray-300 rounded-lg bg-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1">Validade</label>
                      <input
                        type="text"
                        placeholder="MM/AA"
                        value={cardExpiry}
                        onChange={e => setCardExpiry(e.target.value)}
                        className="w-full text-xs p-2 border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        value={cardCvv}
                        onChange={e => setCardCvv(e.target.value)}
                        className="w-full text-xs p-2 border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">Parcelamento</label>
                    <select
                      value={cardInstallments}
                      onChange={e => setCardInstallments(e.target.value)}
                      className="w-full text-xs p-2 border border-gray-300 rounded-lg bg-white font-medium"
                    >
                      <option value="1">1x de R$ 193,00 (à vista)</option>
                      <option value="2">2x de R$ 96,50 sem juros</option>
                      <option value="3">3x de R$ 64,33 sem juros</option>
                      <option value="6">6x de R$ 35,20</option>
                      <option value="12">12x de R$ 19,30 (Recomendado)</option>
                    </select>
                  </div>
                </div>
              )}

              {paymentMethod === 'pix' && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-2">
                  <span className="text-xs font-bold text-emerald-800 flex items-center justify-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-emerald-600" /> Liberação Imediata via PIX
                  </span>
                  <div className="bg-white p-3 rounded-xl border border-dashed border-emerald-300 flex flex-col items-center">
                    <div className="w-28 h-28 bg-gray-900 rounded-lg p-2 flex items-center justify-center text-white text-[10px] text-center mb-2">
                      [QR CODE PIX R$ 193,00]
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyPix}
                      className="w-full bg-[#1D3557] hover:bg-[#457B9D] text-white text-xs font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {copiedPix ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedPix ? 'CÓDIGO COPIADO!' : 'COPIAR CÓDIGO PIX'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full min-h-[60px] bg-[#E63946] hover:bg-red-700 active:scale-[0.98] text-white font-heading font-black text-lg py-3 px-6 rounded-2xl shadow-xl shadow-red-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all mt-3"
              >
                {isProcessing ? (
                  <span>PROCESSANDO PAGAMENTO SEGURO...</span>
                ) : (
                  <>
                    <span>CONFIRMAR PEDIDO (R$ 193,00)</span>
                    <ArrowRight className="w-5 h-5 stroke-[3]" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-gray-500 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Garantia de 30 dias com devolução integral</span>
              </div>
            </form>
          </div>
        ) : (
          /* Success Screen */
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg animate-bounce">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>

            <h3 className="font-heading text-2xl font-extrabold text-[#1D3557]">
              Parabéns, {name.split(' ')[0]}!
            </h3>
            <p className="text-sm text-emerald-700 font-bold bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
              Seu pedido da Lipo Amalfitana foi confirmado com sucesso!
            </p>

            <div className="bg-[#F1FAEE] p-4 rounded-2xl text-left text-xs space-y-2 text-[#1D3557]">
              <p><strong>E-mail de confirmação:</strong> {email}</p>
              <p><strong>WhatsApp cadastrado:</strong> {phone}</p>
              <p><strong>Código de Rastreio:</strong> AMALF-9482BR</p>
              <p className="text-gray-600 pt-2 border-t border-gray-200">
                Os acessos aos <strong>3 Bônus Digitais</strong> (Guia Detox, Sono Anti-Cortisol e Grupo VIP) acabam de ser enviados para sua caixa de entrada.
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-[#1D3557] hover:bg-[#457B9D] text-white font-bold py-3 rounded-xl text-sm cursor-pointer"
            >
              Concluir e Voltar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

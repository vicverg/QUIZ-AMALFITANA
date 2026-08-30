/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { QuizHeader } from './components/QuizHeader';
import { WelcomeScreen } from './components/WelcomeScreen';
import { QuizOptionButton } from './components/QuizOptionButton';
import { ValidationBreakScreen } from './components/ValidationBreakScreen';
import { SocialProofScreen } from './components/SocialProofScreen';
import { DiagnosticLoadingScreen } from './components/DiagnosticLoadingScreen';
import { OfferScreen } from './components/OfferScreen';
import { CheckoutModal } from './components/CheckoutModal';
import { PixelLoggerModal } from './components/PixelLoggerModal';
import { ImageVisual } from './components/ImageVisual';
import { QUIZ_QUESTIONS } from './data/quizData';
import { StepType, PixelEvent, CustomerOrder } from './types';
import { playClickSound, playVibration } from './utils/soundEffects';

export default function App() {
  // Navigation & Flow State
  const [currentStep, setCurrentStep] = useState<StepType>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0); // 0 to 22 (for Questions 1 to 23)
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [selectedCoupon, setSelectedCoupon] = useState<string>('MODELO 35%');
  const [isMuted, setIsMuted] = useState(false);

  // Modals
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isPixelInspectorOpen, setIsPixelInspectorOpen] = useState(false);
  const [pixelEvents, setPixelEvents] = useState<PixelEvent[]>([]);

  // Track Pixel Events
  const trackPixel = (name: string, payload: Record<string, any> = {}) => {
    const newEvent: PixelEvent = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      timestamp: new Date().toLocaleTimeString(),
      payload
    };
    setPixelEvents(prev => [newEvent, ...prev]);

    // Send to simulated console / GA4 / Meta
    if (typeof window !== 'undefined') {
      try {
        (window as any).dataLayer = (window as any).dataLayer || [];
        (window as any).dataLayer.push({ event: name, ...payload });
      } catch (e) {}
    }
  };

  // LocalStorage state restoration
  useEffect(() => {
    try {
      const savedAnswers = localStorage.getItem('lipo_amalfitana_answers');
      if (savedAnswers) {
        setAnswers(JSON.parse(savedAnswers));
      }
    } catch (e) {}
  }, []);

  // Save answers to localStorage
  const saveAnswer = (questionNumber: number, optionText: string) => {
    const updated = { ...answers, [questionNumber]: optionText };
    setAnswers(updated);
    try {
      localStorage.setItem('lipo_amalfitana_answers', JSON.stringify(updated));
    } catch (e) {}
  };

  // Progress Calculation (23 questions + milestones)
  const getProgressPercentage = (): number => {
    if (currentStep === 'welcome') return 0;
    if (currentStep === 'break_validation') return 25;
    if (currentStep === 'social_proof') return 75;
    if (currentStep === 'loading_diagnostic' || currentStep === 'offer') return 100;

    const questionNumber = currentQuestionIndex + 1;
    return Math.round((questionNumber / 23) * 100);
  };

  // Start Quiz from Welcome
  const handleStartQuiz = () => {
    playClickSound(isMuted);
    playVibration();
    trackPixel('Quiz Iniciado', { step: 1, total_steps: 23 });
    setCurrentStep('question');
    setCurrentQuestionIndex(0);
  };

  // Option selection in standard questions
  const handleSelectOption = (optionText: string) => {
    playClickSound(isMuted);
    playVibration();
    
    const currentQ = QUIZ_QUESTIONS[currentQuestionIndex];
    saveAnswer(currentQ.questionNumber, optionText);

    setTimeout(() => {
      // If Question 23 (Coupons)
      if (currentQ.questionNumber === 23) {
        setSelectedCoupon(optionText);
        trackPixel('Quiz Completo', { coupon: optionText });
        setCurrentStep('loading_diagnostic');
        return;
      }

      // Step Interceptors (Breaks):
      // After Question 5 -> Break Validação
      if (currentQ.questionNumber === 5) {
        trackPixel('Quiz 25%', { completed_block: 'situation' });
        setCurrentStep('break_validation');
        return;
      }

      // After Question 17 -> Prova Social
      if (currentQ.questionNumber === 17) {
        trackPixel('Quiz 75%', { completed_block: 'implication' });
        setCurrentStep('social_proof');
        return;
      }

      // Standard Next Question
      setCurrentQuestionIndex(prev => prev + 1);
    }, 220);
  };

  // Back Navigation
  const handleBack = () => {
    playClickSound(isMuted);
    
    if (currentStep === 'question') {
      if (currentQuestionIndex > 0) {
        setCurrentQuestionIndex(prev => prev - 1);
      } else {
        setCurrentStep('welcome');
      }
    } else if (currentStep === 'break_validation') {
      setCurrentStep('question');
      setCurrentQuestionIndex(4); // Q5
    } else if (currentStep === 'social_proof') {
      setCurrentStep('question');
      setCurrentQuestionIndex(16); // Q17
    } else if (currentStep === 'offer') {
      setCurrentStep('question');
      setCurrentQuestionIndex(22); // Q23
    }
  };

  const canGoBack = currentStep !== 'welcome' && currentStep !== 'loading_diagnostic';

  // Advancing from breaks
  const handleContinueFromBreak1 = () => {
    playClickSound(isMuted);
    setCurrentStep('question');
    setCurrentQuestionIndex(5); // Q6 (Question 6)
  };

  const handleContinueFromSocialProof = () => {
    playClickSound(isMuted);
    setCurrentStep('question');
    setCurrentQuestionIndex(17); // Q18 (Question 18)
  };

  const handleCompleteDiagnostic = () => {
    trackPixel('Oferta Visualizada', { coupon: selectedCoupon, price: 193 });
    setCurrentStep('offer');
  };

  const handleOpenCheckout = () => {
    playClickSound(isMuted);
    trackPixel('Compra Iniciada', { coupon: selectedCoupon, value: 193 });
    setIsCheckoutOpen(true);
  };

  const handlePurchaseComplete = (order: CustomerOrder) => {
    trackPixel('Compra Concluída', {
      order_id: Math.floor(100000 + Math.random() * 900000),
      value: order.finalPrice,
      payment_method: order.paymentMethod,
      customer_email: order.email
    });
  };

  // Current Question Object
  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-[#F1FAEE] text-[#1D3557] flex flex-col justify-between selection:bg-[#A8DADC] selection:text-[#1D3557]">
      {/* Quiz Top Navigation Bar */}
      <QuizHeader
        currentStep={currentStep}
        currentQuestionNumber={currentQuestionIndex + 1}
        totalQuestions={23}
        progressPercent={getProgressPercentage()}
        onBack={handleBack}
        canGoBack={canGoBack}
        isMuted={isMuted}
        onToggleMute={() => setIsMuted(!isMuted)}
        onOpenPixelInspector={() => setIsPixelInspectorOpen(true)}
      />

      {/* Main Screen Router */}
      <main className="flex-1 w-full flex flex-col items-center justify-start">
        {/* 1. Welcome Screen */}
        {currentStep === 'welcome' && (
          <WelcomeScreen onStartQuiz={handleStartQuiz} />
        )}

        {/* 2. Standard 23 Sequential Questions */}
        {currentStep === 'question' && currentQuestion && (
          <div className="w-full max-w-lg mx-auto px-3 sm:px-4 py-1.5 sm:py-3 flex flex-col items-center text-center justify-start flex-1 min-h-[calc(100dvh-100px)]">
            
            {/* Block Category Pill */}
            <div className="inline-flex items-center gap-1.5 bg-[#A8DADC]/20 border border-[#457B9D]/30 text-[#1D3557] text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-1">
              <span>{currentQuestion.blockTitle}</span>
            </div>

            {/* Question Title - Highlighted styling when hideImage is true */}
            {currentQuestion.hideImage ? (
              <div className="w-full my-2 sm:my-3 p-4 sm:p-5 bg-gradient-to-br from-white via-[#F1FAEE]/60 to-[#A8DADC]/10 border-2 border-[#A8DADC]/50 rounded-2xl shadow-sm text-left">
                <div className="flex items-center gap-2 mb-2 text-[#E63946] text-xs font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#E63946] animate-pulse"></span>
                  Estudo Científico & Revelação
                </div>
                <h2 className="font-heading text-sm sm:text-base md:text-lg font-bold text-[#1D3557] leading-relaxed">
                  {currentQuestion.title}
                </h2>
                {currentQuestion.subtitle && (
                  <p className="text-xs sm:text-sm text-[#457B9D] font-medium mt-2.5 pt-2 border-t border-[#A8DADC]/40">
                    💡 {currentQuestion.subtitle}
                  </p>
                )}
              </div>
            ) : (
              <>
                <h2 className="font-heading text-sm sm:text-lg font-extrabold text-[#1D3557] leading-tight mb-0.5 sm:mb-1">
                  {currentQuestion.title}
                </h2>

                {/* Subtitle helper */}
                {currentQuestion.subtitle && (
                  <p className="text-[11px] sm:text-xs text-[#457B9D] font-medium mb-1 sm:mb-2 max-w-md line-clamp-2">
                    {currentQuestion.subtitle}
                  </p>
                )}
              </>
            )}

            {/* Visual Image Presentation for the Question (between 110px and 150px on mobile, object-contain) */}
            {!currentQuestion.isGrid && !currentQuestion.hideImage && (
              <div className={`w-full ${currentQuestion.imageFormat === '16:9' ? 'max-w-xs sm:max-w-md max-h-[120px] sm:max-h-[150px]' : 'max-w-[220px] sm:max-w-xs max-h-[140px]'} my-1 sm:my-1.5 shadow-md rounded-xl overflow-hidden border border-[#A8DADC]/40 flex items-center justify-center mx-auto bg-slate-900`}>
                <ImageVisual 
                  imageId={currentQuestion.imageId} 
                  format={currentQuestion.imageFormat}
                  alt={currentQuestion.imageAlt}
                />
              </div>
            )}

            {/* If Question 2 (Grid with 4 Age Cards dividing and filling the screen equally) */}
            {currentQuestion.isGrid ? (
              <div className="w-full flex-1 grid grid-cols-2 grid-rows-2 gap-2.5 sm:gap-3.5 my-2 sm:my-3 min-h-[380px] sm:min-h-[460px]">
                {currentQuestion.options.map((opt, idx) => {
                  const ageImages = [
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
                    'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
                    'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=400&q=80',
                    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80'
                  ];
                  const borderColors = [
                    'border-[#A8DADC]',
                    'border-[#E63946]',
                    'border-[#FFD166]',
                    'border-[#457B9D]'
                  ];
                  const badgeColors = [
                    'bg-[#A8DADC]/25 text-[#1D3557]',
                    'bg-[#E63946]/15 text-[#E63946]',
                    'bg-[#FFD166]/40 text-[#1D3557]',
                    'bg-[#457B9D]/20 text-[#1D3557]'
                  ];
                  const imgSrc = ageImages[idx] || ageImages[0];
                  const borderColor = borderColors[idx] || 'border-[#A8DADC]';
                  const badgeColor = badgeColors[idx] || 'bg-gray-100 text-[#1D3557]';

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectOption(opt.text)}
                      className="group relative w-full h-full bg-white border-2 border-gray-200 hover:border-[#E63946] active:scale-[0.97] rounded-2xl p-2.5 sm:p-4 flex flex-col items-center justify-center text-center shadow-xs hover:shadow-md transition-all cursor-pointer select-none"
                    >
                      <div className={`w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full overflow-hidden mb-1.5 sm:mb-2.5 border-2 ${borderColor} shadow-md group-hover:scale-105 transition-transform duration-200 flex-shrink-0`}>
                        <img 
                          src={imgSrc} 
                          alt={opt.text} 
                          className="w-full h-full object-cover" 
                          crossOrigin="anonymous" 
                        />
                      </div>
                      <span className="font-heading font-extrabold text-xs sm:text-base md:text-lg text-[#1D3557] leading-tight">
                        {opt.text}
                      </span>
                      {opt.subtitle && (
                        <span className={`text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full mt-1 ${badgeColor}`}>
                          {opt.subtitle}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              /* Standard Options Stack (Mobile-optimized touch targets) */
              <div className="w-full space-y-1.5 sm:space-y-2.5 my-1.5 sm:my-2.5">
                {currentQuestion.options.map((option, idx) => (
                  <QuizOptionButton
                    key={option.id}
                    option={option}
                    index={idx}
                    isSelected={answers[currentQuestion.questionNumber] === option.text}
                    onSelect={() => handleSelectOption(option.text)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* 3. Break de Validação (after Q5) */}
        {currentStep === 'break_validation' && (
          <ValidationBreakScreen onContinue={handleContinueFromBreak1} />
        )}

        {/* 4. Prova Social (after Q17) */}
        {currentStep === 'social_proof' && (
          <SocialProofScreen onContinue={handleContinueFromSocialProof} />
        )}

        {/* 6. Loading de Diagnóstico (after Q23) */}
        {currentStep === 'loading_diagnostic' && (
          <DiagnosticLoadingScreen 
            onComplete={handleCompleteDiagnostic} 
            isMuted={isMuted} 
          />
        )}

        {/* 7. Oferta Final com Cronômetro */}
        {currentStep === 'offer' && (
          <OfferScreen 
            onOpenCheckout={handleOpenCheckout}
            couponName={selectedCoupon}
          />
        )}
      </main>

      {/* Full Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        coupon={selectedCoupon}
        onPurchaseComplete={handlePurchaseComplete}
      />

      {/* Pixel Event Inspector */}
      <PixelLoggerModal
        isOpen={isPixelInspectorOpen}
        onClose={() => setIsPixelInspectorOpen(false)}
        events={pixelEvents}
      />
    </div>
  );
}


import React, { useState } from 'react';

interface OnboardingProps {
  onComplete: () => void;
}

type Step = 'greeting' | 'interest' | 'partner' | 'force' | 'final_happy' | 'final_sad' | 'success';

// Extract components outside to avoid re-creation on render and potential TS issues
const CardWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="relative z-10 bg-white/10 backdrop-blur-xl border border-pink-500/30 p-8 rounded-3xl shadow-[0_0_50px_rgba(236,72,153,0.3)] max-w-md w-full text-center animate-[float_6s_ease-in-out_infinite]">
    {children}
  </div>
);

const Button: React.FC<{ onClick: () => void; text: string; primary?: boolean }> = ({ onClick, text, primary = true }) => (
  <button
    onClick={onClick}
    className={`
      px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg
      ${primary 
        ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:shadow-pink-500/50' 
        : 'bg-white text-pink-600 hover:bg-pink-50'
      }
    `}
  >
    {text}
  </button>
);

const FloatingHearts = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {[...Array(20)].map((_, i) => (
      <i
        key={i}
        className="fa-solid fa-heart absolute text-pink-500/20 animate-[floatUp_10s_linear_infinite]"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100 + 100}%`,
          fontSize: `${Math.random() * 2 + 1}rem`,
          animationDelay: `${Math.random() * 5}s`,
          animationDuration: `${Math.random() * 10 + 10}s`
        }}
      />
    ))}
  </div>
);

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState<Step>('greeting');
  const [isExiting, setIsExiting] = useState(false);

  const handleNext = (nextStep: Step) => {
    setStep(nextStep);
  };

  const finish = () => {
    setIsExiting(true);
    setTimeout(onComplete, 1000); // Allow exit animation to play
  };

  if (isExiting) {
    return (
      <div className="fixed inset-0 z-[60] bg-black flex items-center justify-center transition-opacity duration-1000 opacity-0 pointer-events-none">
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] bg-[#1a0510] flex items-center justify-center p-4 overflow-hidden">
      <FloatingHearts />
      
      {/* Background Gradient Spotlights */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-pink-600/30 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-rose-600/20 blur-[120px] rounded-full"></div>

      {/* Step 1: Greeting */}
      {step === 'greeting' && (
        <CardWrapper>
          <div className="mb-6 animate-[bounce_2s_infinite]">
             <i className="fa-solid fa-heart text-5xl text-pink-500 drop-shadow-lg"></i>
          </div>
          <h2 className="text-3xl font-bold text-white mb-8 font-serif">Hello Nancy ji kese ho? 🌹</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button text="Badiya" onClick={() => handleNext('interest')} primary={false} />
            <Button text="Bhut Badiya" onClick={() => handleNext('interest')} />
          </div>
        </CardWrapper>
      )}

      {/* Step 2: Interest */}
      {step === 'interest' && (
        <CardWrapper>
          <div className="mb-6">
             <i className="fa-solid fa-plane-departure text-5xl text-rose-400 animate-pulse"></i>
          </div>
          <h2 className="text-3xl font-bold text-white mb-8 font-serif">Acha to aapko ghumna hai? 🏔️</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button text="Right" onClick={() => handleNext('partner')} primary={false} />
            <Button text="Extra Right" onClick={() => handleNext('partner')} />
          </div>
        </CardWrapper>
      )}

      {/* Step 3: Partner */}
      {step === 'partner' && (
        <CardWrapper>
          <div className="mb-6">
             <i className="fa-solid fa-user-group text-5xl text-pink-400"></i>
          </div>
          <h2 className="text-3xl font-bold text-white mb-8 font-serif">Mere saath jaana h? 🥺</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button text="Naa" onClick={() => handleNext('force')} primary={false} />
            <Button text="Haan" onClick={() => handleNext('success')} />
          </div>
        </CardWrapper>
      )}

      {/* Step 4: Force (If Naa) */}
      {step === 'force' && (
        <CardWrapper>
          <div className="mb-6">
             <i className="fa-solid fa-handcuffs text-5xl text-red-400"></i>
          </div>
          <h2 className="text-2xl font-bold text-white mb-8 font-serif leading-relaxed">
            Jana to mere saath hi pdega,<br/> haan ho ya naa! 😤
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button text="Whatever" onClick={() => handleNext('final_sad')} primary={false} />
            <Button text="Okay ji" onClick={() => handleNext('final_happy')} />
          </div>
        </CardWrapper>
      )}

      {/* Step 5a: Final Happy (From Force -> Okay ji) */}
      {step === 'final_happy' && (
        <CardWrapper>
          <div className="mb-6 animate-[bounce_1s_infinite]">
             <i className="fa-regular fa-face-laugh-beam text-6xl text-yellow-400"></i>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2 font-serif">Good Girl! 😘</h2>
          <p className="text-pink-200 mb-8">Chalo ab plan dekhte hain!</p>
          <Button text="Let's Go!" onClick={finish} />
        </CardWrapper>
      )}

      {/* Step 5b: Final Sad (From Force -> Whatever) */}
      {step === 'final_sad' && (
        <CardWrapper>
          <div className="mb-6 animate-[pulse_0.5s_infinite]">
             <i className="fa-regular fa-face-sad-tear text-6xl text-blue-400"></i>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2 font-serif">Hmph! 😤</h2>
          <p className="text-pink-200 mb-8">Still taking you anyway!</p>
          <Button text="Fine, Let's Go" onClick={finish} />
        </CardWrapper>
      )}

      {/* Success (From Haan) */}
      {step === 'success' && (
        <CardWrapper>
          <div className="mb-6 animate-spin-slow">
             <i className="fa-solid fa-stars text-5xl text-yellow-300"></i>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4 font-serif">Acha to chlo phir! ✨</h2>
          <p className="text-pink-200 mb-8 text-lg">Pack your bags, we are going to the mountains!</p>
          <Button text="Open Itinerary" onClick={finish} />
        </CardWrapper>
      )}

    </div>
  );
};

export default Onboarding;

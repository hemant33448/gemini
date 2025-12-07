
import React, { useState, useEffect, useRef } from 'react';
import { TRIP_DATA } from './constants';
import TripCard from './components/TripCard';
import InfoModal from './components/InfoModal';
import Onboarding from './components/Onboarding';
import { Stop } from './types';

// TODO: REPLACE THIS URL WITH THE LINK TO YOUR GIRLFRIEND'S PHOTO
// You can use a local path like '/nancy.jpg' if you put the file in the public folder,
// or a hosted URL.
const BACKGROUND_IMAGE_URL = "https://i.ibb.co/6Sv7jSF/IMG-20251005-WA0107.jpg"; 

const App: React.FC = () => {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [selectedStop, setSelectedStop] = useState<Stop | null>(null);
  const [scrollPercentage, setScrollPercentage] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [pathHeight, setPathHeight] = useState(1000);

  // Initial Check for Onboarding
  useEffect(() => {
    const hasOnboarded = localStorage.getItem('nancy_onboarding_completed');
    if (hasOnboarded) {
      setShowOnboarding(false);
    }
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('nancy_onboarding_completed', 'true');
    setShowOnboarding(false);
  };

  // Update path height based on content
  useEffect(() => {
    if (containerRef.current) {
        setPathHeight(containerRef.current.scrollHeight);
    }
  }, [selectedStop, showOnboarding]);

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height);
      setScrollPercentage(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling while onboarding is active
  useEffect(() => {
    if (showOnboarding) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [showOnboarding]);

  return (
    <div className="relative min-h-screen overflow-x-hidden selection:bg-emerald-500 selection:text-white bg-[#0f172a]">
      
      {/* Onboarding Overlay */}
      {showOnboarding && <Onboarding onComplete={handleOnboardingComplete} />}

      {/* --- CUSTOM BACKGROUND IMAGE --- */}
      {/* This layer sits behind everything but in front of the base background color */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* The Image - Increased opacity for better visibility */}
        <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50 md:opacity-40 transition-opacity duration-1000"
            style={{ backgroundImage: `url('${BACKGROUND_IMAGE_URL}')` }} 
        />
        {/* Gradient Overlay - Reduced opacity in the middle to let image show through */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/90 via-[#0f172a]/50 to-[#0f172a]"></div>
        
        {/* Subtle Topography Pattern Overlay */}
        <svg width="100%" height="100%" className="absolute inset-0 opacity-[0.03]">
          <pattern id="topo" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
             <path d="M0 100 C 20 0 50 0 100 100 Z" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#topo)" />
        </svg>
      </div>

      {/* Main Container */}
      <div ref={containerRef} className={`relative z-10 max-w-6xl mx-auto px-4 py-20 md:py-32 transition-opacity duration-1000 ${showOnboarding ? 'opacity-0' : 'opacity-100'}`}>
        
        {/* Header */}
        <header className="text-center mb-24 animate-[fadeIn_1s_ease-out] relative z-20">
            <div className="inline-block p-3 rounded-full border border-emerald-500/30 bg-emerald-500/10 mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                <i className="fa-solid fa-mountain-sun text-emerald-400 text-3xl mx-2"></i>
            </div>
            <h1 className="text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-200 via-white to-emerald-200 mb-6 drop-shadow-sm tracking-tight leading-tight">
            Winter in the Himalayas
            </h1>
            <p className="text-slate-200 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed px-4 font-medium drop-shadow-md">
            Welcome Nancy! ❤️
            <br/>
            A journey from the bustling streets of Delhi to the serene valleys of Jibhi and the snowy peaks of Manali.
            <br />
            <span className="text-emerald-400 font-bold text-base mt-2 block tracking-widest uppercase">Dec 25 - Jan 1</span>
            </p>
        </header>

        {/* The Winding Path (SVG) */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-visible">
           <svg 
             className="w-full h-full visible"
             preserveAspectRatio="none"
           >
             {/* Background Track (Dark Line) - Desktop Only */}
             <path 
               d={`M 50% 200 L 50% ${pathHeight}`} 
               stroke="#1e293b" 
               strokeWidth="4" 
               strokeDasharray="12 12"
               fill="none"
               className="hidden md:block"
             />

             {/* Animated Progress Line (Green) - Desktop Only */}
             <path 
               d={`M 50% 200 L 50% ${pathHeight}`} 
               stroke="#10b981" 
               strokeWidth="4" 
               strokeDasharray="12 12"
               fill="none"
               pathLength={1}
               strokeDashoffset={1 - Math.min(scrollPercentage * 1.5, 1)}
               className="hidden md:block transition-all duration-75 ease-linear drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]"
             />
           </svg>
        </div>

        {/* Nodes */}
        <div className="relative z-10 mt-12">
          {TRIP_DATA.stops.map((stop, index) => (
            <TripCard 
              key={stop.id}
              stop={stop}
              index={index}
              isLast={index === TRIP_DATA.stops.length - 1}
              onExplore={setSelectedStop}
            />
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-32 text-center text-slate-400 text-sm pb-10 px-4">
            <p className="tracking-widest uppercase text-xs mb-4 font-semibold">Travel Itinerary • 2025 • For Nancy ❤️</p>
            <div className="mt-4 flex justify-center gap-6 text-xl">
                <i className="fa-solid fa-snowflake hover:text-emerald-400 transition-colors cursor-pointer"></i>
                <i className="fa-solid fa-heart text-rose-500 animate-pulse cursor-pointer"></i>
                <i className="fa-solid fa-camera hover:text-emerald-400 transition-colors cursor-pointer"></i>
            </div>
            
            {/* Dev Helper to Reset Onboarding (Hidden in normal view, useful for testing) */}
            <button 
                onClick={() => {
                    localStorage.removeItem('nancy_onboarding_completed');
                    window.location.reload();
                }}
                className="mt-8 text-[10px] text-slate-500 hover:text-white uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity"
            >
                Reset Intro
            </button>
        </footer>

      </div>

      {/* Modal */}
      {selectedStop && (
        <InfoModal 
            stop={selectedStop} 
            onClose={() => setSelectedStop(null)} 
        />
      )}
    </div>
  );
};

export default App;


import React, { useEffect, useRef, useState } from 'react';
import { Stop } from '../types';

interface TripCardProps {
  stop: Stop;
  index: number;
  isLast: boolean;
  onExplore: (stop: Stop) => void;
}

const TripCard: React.FC<TripCardProps> = ({ stop, index, isLast, onExplore }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const isLeft = index % 2 === 0;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={cardRef}
      className="relative w-full mb-16 md:mb-32"
    >
        {/* Layout Container */}
        {/* 
            Structure:
            1. Mobile View (Stack: Card on right of line)
            2. Desktop View (Grid: Card left/right of line)
        */}
        <div className="flex flex-col md:grid md:grid-cols-2 items-start md:items-center gap-0">
            
            {/* --- MOBILE VIEW (Below md) --- */}
            {/* Only renders on mobile. Pushes content to right of line (at 32px) */}
            <div className="md:hidden flex w-full pl-20 pr-0 relative z-10 order-2">
                 <CardContent stop={stop} isVisible={isVisible} onExplore={onExplore} align="left" />
            </div>


            {/* --- DESKTOP VIEW LEFT SLOT --- */}
            {/* Only renders on desktop. Visible only if !isLeft */}
            <div className={`hidden md:flex order-1 justify-end w-full pr-16 ${!isLeft ? 'invisible' : ''}`}>
                 <CardContent stop={stop} isVisible={isVisible} onExplore={onExplore} align="right" />
            </div>

            {/* --- DESKTOP VIEW RIGHT SLOT --- */}
            {/* Only renders on desktop. Visible only if isLeft */}
            <div className={`hidden md:flex order-2 justify-start w-full pl-16 ${isLeft ? 'invisible' : ''}`}>
                 <CardContent stop={stop} isVisible={isVisible} onExplore={onExplore} align="left" />
            </div>


            {/* --- CENTER DOT / MOBILE DOT --- */}
            {/* 
                Desktop: Centered (left-1/2) 
                Mobile:  Aligned to 32px line (left-8 is 32px) 
            */}
            <div className="absolute top-0 md:top-1/2 left-8 md:left-1/2 transform -translate-x-1/2 md:-translate-y-1/2 z-20 flex flex-col items-center">
                <div 
                className={`relative flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full border-4 transition-all duration-700 ease-out
                ${isVisible ? 'bg-slate-900 border-emerald-500 scale-100 shadow-[0_0_20px_rgba(16,185,129,0.6)]' : 'bg-slate-800 border-slate-600 scale-75 opacity-50'}
                `}
                >
                    {/* Inner Dot Icon */}
                    <i className={`fa-solid ${stop.icon} text-[10px] md:text-xs ${isVisible ? 'text-white' : 'text-slate-500'}`}></i>
                </div>
            </div>

        </div>
    </div>
  );
};

// Extracted for cleaner logic
const CardContent = ({ stop, isVisible, onExplore, align }: { stop: Stop, isVisible: boolean, onExplore: (stop: Stop) => void, align: 'left' | 'right' }) => {
    return (
        <div className={`relative w-full md:max-w-md transition-all duration-1000 transform
            ${isVisible 
              ? 'opacity-100 translate-y-0 translate-x-0' 
              : `opacity-0 translate-y-8 ${align === 'right' ? 'md:-translate-x-8' : 'translate-x-8'}`
            }
        `}>
            <div className={`group relative bg-slate-800/80 backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-2xl hover:bg-slate-800 hover:border-emerald-500/30 hover:shadow-2xl transition-all duration-300 ${align === 'right' ? 'md:text-right' : 'text-left'}`}>
                {/* Date Tag */}
                <div className={`flex items-center gap-3 mb-4 ${align === 'right' ? 'md:flex-row-reverse' : ''}`}>
                   <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">{stop.date}</span>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight">{stop.title}</h3>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6 font-light">{stop.desc}</p>
                
                {stop.type === 'stay' && (
                    <div className={`flex ${align === 'right' ? 'md:justify-end' : 'justify-start'}`}>
                        <button
                        onClick={() => onExplore(stop)}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-all shadow-lg shadow-emerald-900/20 hover:shadow-emerald-900/40 transform hover:-translate-y-0.5"
                        >
                        <span>Visit & Explore</span>
                        <i className="fa-solid fa-arrow-right-long"></i>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TripCard;

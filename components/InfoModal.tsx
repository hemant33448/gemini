import React from 'react';
import { Stop } from '../types';

interface InfoModalProps {
  stop: Stop;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ stop, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 sm:px-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-[fadeIn_0.3s]"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-4xl bg-[#0f172a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-[fadeInScale_0.3s_ease-out]">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-slate-800/30">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">{stop.title}</h2>
            <p className="text-emerald-400 text-sm mt-1 uppercase tracking-wider font-semibold">{stop.date}</p>
          </div>
          <button 
            onClick={onClose}
            className="group w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors"
          >
            <i className="fa-solid fa-xmark text-white/60 group-hover:text-white transition-colors text-lg"></i>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto custom-scrollbar p-6 space-y-10 bg-[#0f172a]">
          
          {/* Accommodations */}
          {stop.accommodations && stop.accommodations.length > 0 && (
            <section>
              <h3 className="text-lg font-semibold text-slate-200 mb-5 flex items-center gap-2 border-l-4 border-emerald-500 pl-3">
                <i className="fa-solid fa-bed text-emerald-400"></i> Recommended Stays
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {stop.accommodations.map((stay, idx) => (
                  <div key={idx} className="group bg-slate-800/50 border border-white/5 rounded-xl overflow-hidden hover:border-emerald-500/40 hover:bg-slate-800 transition-all duration-300 shadow-lg">
                    <div className="h-44 overflow-hidden relative">
                      <img 
                        src={stay.img} 
                        alt={stay.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80"></div>
                      <div className="absolute bottom-3 left-3 right-3">
                        <h4 className="text-base font-medium text-white line-clamp-2 leading-tight drop-shadow-md">{stay.name}</h4>
                      </div>
                    </div>
                    <div className="p-4 pt-3">
                      <a 
                        href={stay.link} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 w-full py-2.5 bg-emerald-600/10 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-600/30 hover:border-emerald-500 rounded-lg text-sm font-semibold transition-all duration-300"
                      >
                        Visit
                        <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Places to Visit */}
          {stop.places_to_visit && stop.places_to_visit.length > 0 && (
            <section>
              <h3 className="text-lg font-semibold text-slate-200 mb-5 flex items-center gap-2 border-l-4 border-blue-500 pl-3">
                <i className="fa-solid fa-camera text-blue-400"></i> Places to Visit
              </h3>
              <div className="flex flex-wrap gap-3">
                {stop.places_to_visit.map((place, idx) => (
                  <a 
                    key={idx}
                    href={place.link}
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-3 px-5 py-3 bg-slate-800 hover:bg-slate-700 border border-white/5 hover:border-blue-400/50 rounded-full text-slate-300 transition-all duration-300 group shadow-md"
                  >
                    <i className="fa-solid fa-map-pin text-blue-400 group-hover:text-blue-300 transition-colors"></i>
                    <span className="group-hover:text-white transition-colors font-medium">{place.name}</span>
                  </a>
                ))}
              </div>
            </section>
          )}

        </div>

        {/* Footer */}
        {stop.search_url && (
          <div className="p-5 border-t border-white/10 bg-slate-800/30 flex justify-end">
            <a 
              href={stop.search_url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-white/70 hover:text-emerald-400 font-medium transition-colors text-sm"
            >
              View full list on Airbnb <i className="fa-solid fa-chevron-right text-xs"></i>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default InfoModal;
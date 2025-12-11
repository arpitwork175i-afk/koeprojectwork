import React, { useState } from 'react';

const FinaleOffer: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-2 md:p-4 animate-slide-up">
      <div className="max-w-4xl mx-auto bg-gradient-to-r from-gold-600 to-gold-500 text-coffee-950 rounded-lg shadow-[0_-10px_40px_rgba(0,0,0,0.5)] p-1 relative overflow-hidden border border-white/20">
        
        <button 
            onClick={() => setIsVisible(false)}
            className="absolute top-2 right-2 p-1 hover:bg-black/10 rounded-full transition z-20"
        >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div className="flex flex-col md:flex-row items-center justify-between p-4 relative z-10 gap-4 bg-white/5 backdrop-blur-sm rounded">
            <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                    <span className="bg-coffee-950 text-gold-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded animate-pulse">Finale Offer</span>
                    <span className="text-xs font-bold text-coffee-900 opacity-80">First 50 Guests Today</span>
                </div>
                <h3 className="font-serif text-xl md:text-2xl font-bold leading-none text-coffee-950">
                  Free Opera Cake Slice <span className="font-sans text-base font-normal opacity-80 block md:inline md:ml-1">+ Vinyl Session</span>
                </h3>
            </div>
            <div className="flex-shrink-0">
                <button className="bg-coffee-950 text-gold-100 hover:bg-coffee-900 px-8 py-3 font-bold uppercase text-xs md:text-sm tracking-widest transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5">
                    Claim at Counter
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default FinaleOffer;
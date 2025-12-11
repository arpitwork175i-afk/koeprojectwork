import React, { useState, useEffect } from 'react';
import { SectionId } from '../types';

interface HeroProps {
  scrollToSection: (id: SectionId) => void;
}

// Curated images to match KOE The Kafe's real aesthetic (Gold, Rooftop, Jazz, Luxury)
const heroImages = [
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80", // Gold/Luxury Interior (Matches the Gold Arches vibe)
  "https://images.unsplash.com/photo-1533105079780-3780053151b0?auto=format&fit=crop&q=80", // Rooftop Terrace with Light Furniture (Matches Rooftop/White Chairs)
  "https://images.unsplash.com/photo-1525268771113-32d9e9021a97?auto=format&fit=crop&q=80", // Live Saxophone (Matches Jazz Nights)
  "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80", // Dark Moody Jazz Club Atmosphere
  "https://images.unsplash.com/photo-1568205494290-7c0500e5728a?auto=format&fit=crop&q=80", // Gold Texture/Signage Background
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80", // Upscale Cafe Interior with Arches
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80", // Gourmet Chocolate/Opera Cake (Matches Menu)
  "https://images.unsplash.com/photo-1486049170120-3172dcc83975?auto=format&fit=crop&q=80", // Dark/Blue Door Entryway vibe
  "https://images.unsplash.com/photo-1514525253440-b393452e8d2e?auto=format&fit=crop&q=80", // Night Patio/Rooftop Vibe
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80"  // Artisan Coffee Art
];

const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Opening hours logic
  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      
      // Open 12:00 PM to 11:30 PM
      const isOpenTime = hours >= 12;
      const isCloseTime = hours < 23 || (hours === 23 && minutes <= 30);
      
      setIsOpen(isOpenTime && isCloseTime);
    };
    
    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  // Image Carousel Logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section id={SectionId.HOME} className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Carousel */}
      {heroImages.map((img, index) => (
        <div 
          key={index}
          className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img 
            src={img} 
            alt={`KOE Atmosphere ${index + 1}`} 
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-coffee-950 via-coffee-950/60 to-black/40"></div>
        </div>
      ))}

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-8 animate-fade-in-up">
        <div className="flex justify-center items-center space-x-4 mb-4">
            <span className="h-[1px] w-12 bg-gold-400/50"></span>
            <span className="text-gold-400 tracking-[0.3em] text-sm uppercase font-light">Vesu's Midnight Muse</span>
            <span className="h-[1px] w-12 bg-gold-400/50"></span>
        </div>
        
        <h1 className="font-serif text-7xl md:text-9xl text-stone-50 leading-none tracking-tight drop-shadow-2xl">
          KOE
        </h1>
        
        <p className="text-xl md:text-3xl font-light text-stone-200 italic font-serif">
          "Where Coffee Meets Symphony"
        </p>
        
        <p className="text-sm md:text-base text-gold-500/80 uppercase tracking-widest font-sans mt-2">
          205 IFC, Opposite Fire Station, Vesu
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-10">
          <button 
            onClick={() => scrollToSection(SectionId.RESERVATIONS)}
            className="group relative px-10 py-4 bg-gold-600 text-coffee-950 font-bold uppercase tracking-widest hover:bg-gold-500 transition-all duration-300 transform hover:scale-105 shadow-[0_0_30px_rgba(217,119,6,0.4)] overflow-hidden"
          >
            <span className="relative z-10">Reserve Stage</span>
            <div className="absolute inset-0 bg-white/20 transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
          </button>
          <button 
            onClick={() => scrollToSection(SectionId.CONCIERGE)}
            className="px-10 py-4 border border-gold-500/30 text-gold-100 font-light uppercase tracking-widest hover:bg-gold-500/10 transition-all duration-300 backdrop-blur-sm"
          >
            Ask Concierge
          </button>
        </div>

        <div className={`mt-12 p-4 backdrop-blur-md border rounded-lg inline-block transition-colors duration-500 ${isOpen ? 'bg-black/40 border-green-500/30' : 'bg-black/60 border-red-500/30'}`}>
          <div className="flex items-center gap-3">
            <span className={`relative flex h-3 w-3`}>
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isOpen ? 'bg-green-400' : 'bg-red-400'}`}></span>
              <span className={`relative inline-flex rounded-full h-3 w-3 ${isOpen ? 'bg-green-500' : 'bg-red-500'}`}></span>
            </span>
            <p className="text-sm text-gold-100 font-medium tracking-wide">
              {isOpen ? 'Now Open! 12 PM - 11:30 PM' : 'Currently Closed (Opens 12 PM)'}
            </p>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-gold-400/50">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
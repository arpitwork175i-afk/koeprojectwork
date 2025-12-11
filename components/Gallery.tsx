import React, { useRef, useState, useEffect } from 'react';
import { SectionId } from '../types';

// Initial curated images for the gallery
const INITIAL_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80",
    alt: "The Golden Entrance"
  },
  {
    url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80",
    alt: "Al Fresco Rooftop"
  },
  {
    url: "https://images.unsplash.com/photo-1507226983735-a838615193b0?auto=format&fit=crop&q=80",
    alt: "Artisan Coffee Bar"
  },
  {
    url: "https://images.unsplash.com/photo-1574966739987-65e38a396388?auto=format&fit=crop&q=80",
    alt: "Interior Symphony"
  }
];

// Additional images loaded on request to simulate "KOE" depth
const HIDDEN_GEMS = [
  {
    url: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80",
    alt: "Live Jazz Sessions"
  },
  {
    url: "https://images.unsplash.com/photo-1551024601-569d6f44aa43?auto=format&fit=crop&q=80",
    alt: "Gourmet Pastries"
  },
  {
    url: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80",
    alt: "Midnight Ambiance"
  },
  {
    url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80",
    alt: "Signature Pour Over"
  },
  {
    url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80",
    alt: "Social Gatherings"
  },
  {
    url: "https://images.unsplash.com/photo-1485872297924-c4b3684e2806?auto=format&fit=crop&q=80",
    alt: "Melody in Air"
  },
  {
    url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80",
    alt: "The Dark Roast"
  },
  {
    url: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80",
    alt: "Evening Mood"
  }
];

const Gallery: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [visibleImages, setVisibleImages] = useState(INITIAL_IMAGES);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = window.innerWidth < 768 ? window.innerWidth * 0.85 : 400;
      if (direction === 'left') {
        current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    // Simulate network latency for a premium feel
    setTimeout(() => {
      setVisibleImages((prev) => [...prev, ...HIDDEN_GEMS]);
      setHasMore(false);
      setIsLoadingMore(false);
    }, 800);
  };

  const openModal = (url: string) => {
    setSelectedImage(url);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    if (selectedImage) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage]);

  return (
    <section id={SectionId.GALLERY} className="py-24 bg-black relative border-t border-stone-900">
       <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
         <div className="flex justify-between items-end mb-10">
            <div>
                <span className="text-gold-500 tracking-[0.2em] uppercase text-xs font-bold mb-2 block">The Visuals</span>
                <h2 className="text-3xl md:text-5xl font-serif text-white mb-2">Visual Symphony</h2>
                <p className="text-stone-400 font-light max-w-sm">Swipe to explore the midnight muse and the art of coffee. Tap an image to expand.</p>
            </div>
            <div className="flex gap-4">
                 <button 
                    onClick={() => scroll('left')} 
                    className="p-3 rounded-full border border-stone-800 bg-stone-900/50 hover:bg-gold-600 hover:border-gold-600 hover:text-black text-stone-400 transition-all duration-300"
                    aria-label="Scroll Left"
                 >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" /></svg>
                 </button>
                 <button 
                    onClick={() => scroll('right')} 
                    className="p-3 rounded-full border border-stone-800 bg-stone-900/50 hover:bg-gold-600 hover:border-gold-600 hover:text-black text-stone-400 transition-all duration-300"
                    aria-label="Scroll Right"
                 >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" /></svg>
                 </button>
            </div>
         </div>

         {/* Carousel Container */}
         <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-12 -mx-4 px-4 md:mx-0 md:px-0"
            style={{ WebkitOverflowScrolling: 'touch' }}
         >
            {visibleImages.map((img, idx) => (
                <div 
                    key={idx} 
                    onClick={() => openModal(img.url)}
                    className="relative flex-shrink-0 w-[85vw] md:w-[450px] h-[550px] snap-center rounded-xl overflow-hidden group border border-stone-800 bg-stone-900 cursor-pointer animate-fade-in"
                >
                    <img 
                        src={img.url} 
                        alt={img.alt} 
                        loading="lazy"
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 transition-opacity"></div>
                    
                    <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="w-10 h-0.5 bg-gold-500 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>
                        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest mb-1 block">KOE Gallery</span>
                        <h3 className="text-white font-serif text-2xl">{img.alt}</h3>
                    </div>
                </div>
            ))}

            {/* Load More Card */}
            {hasMore && (
              <div 
                onClick={handleLoadMore}
                className="relative flex-shrink-0 w-[85vw] md:w-[350px] h-[550px] snap-center rounded-xl overflow-hidden border border-gold-900/30 bg-stone-900/50 hover:bg-stone-900 flex flex-col items-center justify-center text-center p-8 group cursor-pointer transition-colors"
              >
                  {isLoadingMore ? (
                    <div className="w-12 h-12 border-2 border-gold-500 border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <div className="w-20 h-20 rounded-full bg-stone-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-stone-700 group-hover:border-gold-500">
                          <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" /></svg>
                      </div>
                      <h3 className="text-2xl font-serif text-white mb-2">Load More</h3>
                      <p className="text-stone-400 max-w-xs text-sm">Unlock hidden moments from our archives.</p>
                    </>
                  )}
              </div>
            )}
            
            {/* Social CTA Card at the end */}
             <div className="relative flex-shrink-0 w-[85vw] md:w-[350px] h-[550px] snap-center rounded-xl overflow-hidden border border-gold-900/30 bg-gradient-to-br from-stone-900 to-black flex flex-col items-center justify-center text-center p-8 group">
                 <div className="w-20 h-20 rounded-full bg-stone-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-stone-700 group-hover:border-gold-500/50">
                    <svg className="w-8 h-8 text-gold-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                 </div>
                 <h3 className="text-2xl font-serif text-white mb-4">See More</h3>
                 <p className="text-stone-400 mb-8 max-w-xs text-sm">Follow our visual journey for daily updates on the hidden menu.</p>
                 <a 
                    href="https://www.instagram.com/koethekafe/?hl=en" 
                    target="_blank" 
                    rel="noreferrer"
                    className="px-8 py-3 bg-transparent border border-gold-600 text-gold-500 font-bold uppercase text-xs tracking-widest hover:bg-gold-600 hover:text-black transition-all duration-300"
                 >
                    @koethekafe
                 </a>
             </div>
         </div>

         {/* Lightbox Modal */}
         {selectedImage && (
            <div 
                className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
                onClick={closeModal}
            >
                <button 
                    onClick={closeModal}
                    className="absolute top-6 right-6 text-stone-400 hover:text-white transition-colors"
                >
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                <div className="relative max-w-5xl w-full h-full flex items-center justify-center">
                    <img 
                        src={selectedImage} 
                        alt="Enlarged gallery view" 
                        className="max-h-[85vh] max-w-full object-contain shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-sm"
                        onClick={(e) => e.stopPropagation()} 
                    />
                </div>
            </div>
         )}
       </div>
    </section>
  );
};

export default Gallery;
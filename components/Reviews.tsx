import React from 'react';
import { SectionId } from '../types';

const GOOGLE_REVIEW_LINK = "https://www.google.com/maps/place/KOE+-+The+Kafe/@21.1416865,72.7807566,17z/data=!3m1!4b1!4m6!3m5!1s0x3be05327ccb9c45f:0xe73ce99228e97293!8m2!3d21.1416865!4d72.7807566!16s%2Fg%2F11vbdr9wgd?entry=ttu&g_ep=EgoyMDI1MTIwNy4wIKXMDSoASAFQAw%3D%3D";

const Reviews: React.FC = () => {
  return (
    <section id={SectionId.REVIEWS} className="bg-coffee-950 py-24 border-t border-stone-900 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-stone-700/10 rounded-full blur-[80px] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <span className="text-gold-500 text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Community</span>
        <h2 className="font-serif text-3xl md:text-5xl text-white mb-8">The Critics' Chorus</h2>
        
        <div className="flex flex-col items-center justify-center gap-4 mb-10 p-6 bg-stone-900/50 backdrop-blur-sm border border-stone-800/50 rounded-lg inline-block hover:border-gold-500/30 transition-colors duration-500">
            <div className="flex items-center gap-1">
                {[1, 2, 3, 4].map((star) => (
                    <svg key={star} className="w-6 h-6 md:w-8 md:h-8 text-gold-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.3)]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                ))}
                {/* 4.3 Star Representation */}
                <div className="relative w-6 h-6 md:w-8 md:h-8">
                     <svg className="w-full h-full text-stone-700 absolute top-0 left-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <div className="absolute top-0 left-0 overflow-hidden w-[30%]">
                        <svg className="w-6 h-6 md:w-8 md:h-8 text-gold-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.3)]" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    </div>
                </div>
            </div>
            <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white">4.3</span>
                <span className="text-stone-500 font-medium">/ 5.0</span>
            </div>
            <p className="text-stone-400 font-light text-sm italic">Based on 340+ Verified Ratings</p>
        </div>

        <p className="text-stone-300 mb-10 max-w-xl mx-auto leading-relaxed font-light">
            "We are not just serving coffee; we are composing a memory. Your verse completes our song. Share your experience at Vesu's Midnight Muse."
        </p>

        <a 
            href={GOOGLE_REVIEW_LINK} 
            target="_blank" 
            rel="noreferrer"
            className="group relative inline-flex items-center gap-3 px-10 py-4 bg-transparent border border-gold-600 text-gold-500 font-bold uppercase tracking-[0.2em] hover:bg-gold-600 hover:text-black hover:border-transparent transition-all duration-500 overflow-hidden rounded-sm shadow-[0_0_20px_rgba(202,138,4,0.1)] hover:shadow-[0_0_30px_rgba(202,138,4,0.4)]"
        >
            <span className="relative z-10">Add Your Review</span>
            <svg className="w-5 h-5 relative z-10 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            <div className="absolute inset-0 bg-gold-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 origin-left"></div>
        </a>
        
        <div className="mt-8 flex justify-center gap-4 text-[10px] uppercase tracking-widest text-stone-600">
             <span>Google Maps Verified</span>
             <span>•</span>
             <span>Vesu, Surat</span>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
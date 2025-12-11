import React from 'react';

const features = [
  {
    title: "Artisan Brews",
    desc: "Single-origin espresso bar with cocoa alchemy and signature pours.",
    icon: (
      <svg className="w-8 h-8 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 1v3M10 1v3M14 1v3" />
      </svg>
    )
  },
  {
    title: "Jazz Nights",
    desc: "Live saxophone performances daily 8PM - Midnight. Pure acoustics.",
    icon: (
      <svg className="w-8 h-8 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      </svg>
    )
  },
  {
    title: "Gourmet Bites",
    desc: "Truffle-infused croissants, edbile art, and chocolate fondue.",
    icon: (
      <svg className="w-8 h-8 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z" />
      </svg>
    )
  },
  {
    title: "VIP Lounge",
    desc: "Private cabanas with dedicated mixology service and exclusive privacy.",
    icon: (
      <svg className="w-8 h-8 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    )
  }
];

const Features: React.FC = () => {
  return (
    <section className="bg-coffee-950 py-24 border-b border-stone-800 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-black to-transparent z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-serif text-white">Awaken Your Senses</h2>
          <div className="w-24 h-1 bg-gold-600 mx-auto"></div>
          <p className="text-stone-400 max-w-2xl mx-auto font-light">
            Every element at KOE is curated to stimulate. From the vibration of the saxophone strings to the aroma of freshly ground artisan beans.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="group p-8 border border-stone-800 bg-gradient-to-b from-stone-900/80 to-stone-950/80 hover:from-stone-900 hover:to-black hover:border-gold-700 transition-all duration-500 rounded-xl text-center shadow-lg hover:shadow-gold-900/20">
              <div className="mb-6 flex justify-center transform group-hover:scale-110 transition-transform duration-500">
                <div className="p-5 rounded-full bg-coffee-800 border border-gold-900/20 group-hover:bg-gold-900/20 group-hover:border-gold-500/50 transition-colors">
                    {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-serif text-gold-100 mb-3">{feature.title}</h3>
              <p className="text-stone-400 font-light leading-relaxed text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
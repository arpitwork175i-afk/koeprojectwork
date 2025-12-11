import React from 'react';

const offers = [
  {
    code: "KOE350",
    title: "Signature Experience",
    subtitle: "For Two • ₹350",
    desc: "A curated tasting flight of our finest single-origins paired with petit fours. The perfect introduction to luxury.",
    action: "Claim Offer",
    link: "#",
    isPrimary: false
  },
  {
    code: "MUSICLOUNGE",
    title: "Front Row Access",
    subtitle: "Jazz Masters • Reserve",
    desc: "Priority seating near the stage during performance hours (8PM-12AM). Immerse yourself in the sound.",
    action: "Book Seat",
    link: "https://wa.me/919274112840?text=I%20would%20like%20to%20reserve%20a%20seat%20for%20the%20Jazz%20Lounge",
    isPrimary: true
  },
  {
    code: "KOE_SECRET",
    title: "Hidden Menu",
    subtitle: "WhatsApp Exclusive",
    desc: "Unlock the unlisted menu. Whisper this code to our digital concierge or send it via WhatsApp.",
    action: "Unlock Now",
    link: "https://wa.me/919274112840?text=I%20have%20the%20code:%20KOE_SECRET",
    isPrimary: false
  }
];

const Offers: React.FC = () => {
  return (
    <section className="py-24 bg-stone-950 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-40 left-0 w-64 h-64 bg-coffee-800/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-gold-500 tracking-[0.2em] uppercase text-xs font-bold border border-gold-500/30 px-3 py-1 rounded-full">Membership Privileges</span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mt-4">Your Golden Ticket</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <div key={index} className={`relative group flex flex-col bg-[#1a1515] border ${offer.isPrimary ? 'border-gold-500/50 shadow-[0_0_30px_rgba(217,119,6,0.15)]' : 'border-stone-800'} p-0 rounded-2xl hover:border-gold-500/80 transition-all duration-500 overflow-hidden`}>
                
                {/* Card Top / Code */}
                <div className="bg-pattern-dots p-8 pb-6 border-b border-white/5 relative">
                   <div className="absolute top-4 right-4 opacity-20">
                        <svg className="w-12 h-12 text-gold-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                   </div>
                   <div className="inline-block px-3 py-1 bg-black/50 text-gold-400 text-xs font-mono tracking-widest border border-gold-900/50 rounded backdrop-blur-sm">
                      {offer.code}
                   </div>
                   <h3 className="text-2xl font-serif text-stone-50 mt-4 leading-tight">{offer.title}</h3>
                   <p className="text-gold-500 font-medium mt-1">{offer.subtitle}</p>
                </div>

                {/* Card Body */}
                <div className="p-8 pt-6 flex-1 flex flex-col justify-between bg-gradient-to-b from-transparent to-black/30">
                    <p className="text-stone-400 text-sm leading-relaxed mb-8">{offer.desc}</p>
                    
                    <a 
                      href={offer.link}
                      target={offer.link.startsWith('http') ? "_blank" : "_self"}
                      rel="noreferrer"
                      className={`w-full py-4 text-center text-sm font-bold uppercase tracking-widest transition-all duration-300 ${
                        offer.isPrimary 
                        ? 'bg-gold-600 text-black hover:bg-gold-500' 
                        : 'border border-stone-600 text-stone-300 hover:border-gold-500 hover:text-gold-400'
                      }`}
                    >
                      {offer.action}
                    </a>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offers;
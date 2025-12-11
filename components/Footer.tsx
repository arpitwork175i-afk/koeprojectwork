
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-coffee-950 border-t border-stone-800 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Brand */}
        <div className="space-y-6">
          <h3 className="font-serif text-4xl text-white">KOE</h3>
          <p className="text-stone-400 font-light italic leading-relaxed max-w-xs">
            "Where every cappuccino foam carries a musical note and dessert plates become canvas for edible art."
          </p>
          <div className="flex items-center gap-3 bg-stone-900/50 p-3 rounded-lg inline-block border border-stone-800">
             <span className="text-2xl font-bold text-gold-500">4.3★</span>
             <div className="flex flex-col">
                 <span className="text-stone-300 text-sm font-medium">Surat's #1 Rated Lifestyle Cafe</span>
                 <span className="text-stone-500 text-xs">(Justdial 2025 • 340+ Ratings)</span>
             </div>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-6">
          <h4 className="text-white font-serif text-xl tracking-wide">Visit The Stage</h4>
          <div className="space-y-4">
            <a href="https://maps.google.com/?q=KOE+The+Kafe+Vesu+Surat" target="_blank" rel="noreferrer" className="flex items-start gap-4 text-stone-400 group hover:text-gold-400 transition-colors">
                <div className="p-2 bg-stone-900 rounded-full group-hover:bg-gold-900/30 transition-colors">
                    <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                    <p className="text-white group-hover:text-gold-400">205 IFC, Opposite Fire Station</p>
                    <p className="text-sm">Vesu, Surat</p>
                </div>
            </a>
            <div className="flex items-start gap-4 text-stone-400 group">
                <div className="p-2 bg-stone-900 rounded-full group-hover:bg-gold-900/30 transition-colors">
                    <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                    <p className="text-white">12:00 PM - 11:30 PM</p>
                    <p className="text-sm">Open Daily</p>
                </div>
            </div>
            <a href="tel:+919274112840" className="flex items-start gap-4 text-stone-400 group hover:text-gold-400 transition-colors">
                <div className="p-2 bg-stone-900 rounded-full group-hover:bg-gold-900/30 transition-colors">
                    <svg className="w-5 h-5 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                    <p className="text-white group-hover:text-gold-400">+91 92741 12840</p>
                    <p className="text-sm">Direct Concierge</p>
                </div>
            </a>
          </div>
        </div>

        {/* QR / Action */}
        <div className="flex flex-col items-start md:items-end text-left md:text-right">
             <h4 className="text-white font-serif text-xl mb-6">Encore Access</h4>
             <a 
                href="https://www.justdial.com/Surat/Koe-The-Kafe-Opposite-Fire-Station-Vesu/0261PX261-X261-240113182828-J2P4_BZDET" 
                target="_blank" 
                rel="noreferrer"
                className="bg-white p-3 rounded-lg mb-4 shadow-[0_0_15px_rgba(255,255,255,0.1)] group hover:scale-105 transition-transform duration-300 block"
             >
                 <img 
                    src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://www.justdial.com/Surat/Koe-The-Kafe-Opposite-Fire-Station-Vesu/0261PX261-X261-240113182828-J2P4_BZDET" 
                    alt="Justdial QR Code" 
                    className="w-28 h-28 mix-blend-multiply" 
                 />
             </a>
             <p className="text-xs text-stone-500 uppercase tracking-widest mb-1">Scan for Instant Table Booking</p>
             <p className="text-xs text-gold-500 font-bold border-b border-gold-500/30 pb-1">Dress Code: Coffee Chic</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center text-stone-600 text-sm">
        <p>&copy; 2025 KOE. All Rights Reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
            <a href="https://www.instagram.com/koethekafe/?hl=en" target="_blank" rel="noreferrer" className="hover:text-gold-500 transition-colors">Instagram</a>
            <a href="https://wa.me/919274112840" target="_blank" rel="noreferrer" className="hover:text-gold-500 transition-colors">WhatsApp</a>
            <a href="https://www.justdial.com/Surat/Koe-The-Kafe-Opposite-Fire-Station-Vesu/0261PX261-X261-240113182828-J2P4_BZDET" target="_blank" rel="noreferrer" className="hover:text-gold-500 transition-colors">Justdial</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

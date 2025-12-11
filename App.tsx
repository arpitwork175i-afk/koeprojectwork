import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Offers from './components/Offers';
import Concierge from './components/Concierge';
import Reviews from './components/Reviews';
import FinaleOffer from './components/FinaleOffer';
import Footer from './components/Footer';
import { SectionId } from './types';

function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(SectionId.HOME);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Reservation State
  const [reservation, setReservation] = useState({
    name: '',
    date: '',
    time: '',
    guests: '2'
  });
  const [isBooked, setIsBooked] = useState(false);

  // Load reservation from local storage
  useEffect(() => {
    const savedBooking = localStorage.getItem('koe_reservation');
    if (savedBooking) {
      setReservation(JSON.parse(savedBooking));
      setIsBooked(true);
    }
  }, []);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: SectionId) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const handleReservationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setReservation(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('koe_reservation', JSON.stringify(reservation));
    setIsBooked(true);
  };

  const cancelReservation = () => {
    localStorage.removeItem('koe_reservation');
    setIsBooked(false);
    setReservation({ name: '', date: '', time: '', guests: '2' });
  };

  return (
    <div className="bg-black min-h-screen text-stone-200 font-sans selection:bg-gold-500 selection:text-black">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-coffee-950/90 backdrop-blur-md py-4 shadow-lg border-b border-stone-800' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div 
            className="font-serif text-2xl font-bold text-white cursor-pointer tracking-wider hover:text-gold-500 transition-colors"
            onClick={() => scrollToSection(SectionId.HOME)}
          >
            KOE
          </div>
          
          <div className="hidden md:flex space-x-8 text-xs uppercase tracking-[0.2em] font-medium text-stone-300">
            <button onClick={() => scrollToSection(SectionId.HOME)} className="hover:text-gold-400 transition-colors">Home</button>
            <button onClick={() => scrollToSection(SectionId.MENU)} className="hover:text-gold-400 transition-colors">Experience</button>
            <button onClick={() => scrollToSection(SectionId.GALLERY)} className="hover:text-gold-400 transition-colors">Visuals</button>
            <button onClick={() => scrollToSection(SectionId.CONCIERGE)} className="text-gold-400 hover:text-white transition-colors">Concierge</button>
            <button onClick={() => scrollToSection(SectionId.RESERVATIONS)} className="hover:text-gold-400 transition-colors">Book</button>
          </div>

          <button 
             className="md:hidden text-white"
             onClick={() => scrollToSection(SectionId.CONCIERGE)}
          >
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Hero scrollToSection={scrollToSection} />
        
        <div id={SectionId.MENU}>
            <Features />
            <Gallery />
            <Offers />
        </div>

        <Concierge id={SectionId.CONCIERGE} />
        
        <Reviews />
        
        <section id={SectionId.RESERVATIONS} className="py-24 bg-gradient-to-t from-black to-stone-900 text-center px-4 relative overflow-hidden">
             {/* Background noise texture */}
            <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
            
            <div className="relative z-10 max-w-4xl mx-auto">
                <h2 className="font-serif text-4xl mb-6 text-white">Secure Your Stage</h2>
                <div className="w-16 h-0.5 bg-gold-600 mx-auto mb-8"></div>
                <p className="text-stone-400 mb-10 leading-relaxed">
                    Reservations are highly recommended for Jazz Nights (8 PM onwards). Experience the symphony from the front row.
                </p>

                {!isBooked ? (
                  <div className="bg-stone-950/80 backdrop-blur-md p-6 md:p-10 rounded-2xl border border-stone-800 shadow-[0_0_50px_rgba(0,0,0,0.5)] text-left">
                    <form onSubmit={handleReservationSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         {/* Name */}
                         <div className="space-y-2">
                            <label htmlFor="name" className="text-xs font-bold text-gold-500 uppercase tracking-widest">Name</label>
                            <input 
                              type="text" 
                              id="name" 
                              name="name"
                              required
                              value={reservation.name}
                              onChange={handleReservationChange}
                              className="w-full bg-stone-900 border border-stone-800 text-stone-200 p-3 rounded focus:outline-none focus:border-gold-600 transition-colors placeholder-stone-600"
                              placeholder="Enter your name"
                            />
                         </div>
                         {/* Guests */}
                         <div className="space-y-2">
                            <label htmlFor="guests" className="text-xs font-bold text-gold-500 uppercase tracking-widest">Guests</label>
                            <select 
                              id="guests" 
                              name="guests"
                              value={reservation.guests}
                              onChange={handleReservationChange}
                              className="w-full bg-stone-900 border border-stone-800 text-stone-200 p-3 rounded focus:outline-none focus:border-gold-600 transition-colors"
                            >
                              {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} Guest{n>1?'s':''}</option>)}
                              <option value="9+">9+ Guests (Call required)</option>
                            </select>
                         </div>
                         {/* Date */}
                         <div className="space-y-2">
                            <label htmlFor="date" className="text-xs font-bold text-gold-500 uppercase tracking-widest">Date</label>
                            <input 
                              type="date" 
                              id="date" 
                              name="date"
                              required
                              min={new Date().toISOString().split('T')[0]}
                              value={reservation.date}
                              onChange={handleReservationChange}
                              className="w-full bg-stone-900 border border-stone-800 text-stone-200 p-3 rounded focus:outline-none focus:border-gold-600 transition-colors [color-scheme:dark]"
                            />
                         </div>
                         {/* Time */}
                         <div className="space-y-2">
                            <label htmlFor="time" className="text-xs font-bold text-gold-500 uppercase tracking-widest">Time</label>
                            <input 
                              type="time" 
                              id="time" 
                              name="time"
                              required
                              min="12:00"
                              max="23:30"
                              value={reservation.time}
                              onChange={handleReservationChange}
                              className="w-full bg-stone-900 border border-stone-800 text-stone-200 p-3 rounded focus:outline-none focus:border-gold-600 transition-colors [color-scheme:dark]"
                            />
                            <p className="text-[10px] text-stone-500 pt-1">Reservations available 12:00 PM – 11:30 PM</p>
                         </div>
                      </div>
                      
                      <button 
                        type="submit"
                        className="w-full bg-gold-600 text-coffee-950 font-bold uppercase py-4 tracking-widest hover:bg-gold-500 transition-all shadow-lg hover:shadow-gold-500/20 transform hover:-translate-y-0.5 mt-4"
                      >
                        Confirm Reservation
                      </button>
                    </form>
                    
                    {/* Divider */}
                    <div className="relative flex py-8 items-center">
                        <div className="flex-grow border-t border-stone-800"></div>
                        <span className="flex-shrink-0 mx-4 text-stone-500 text-xs uppercase tracking-widest">Or Book via Partners</span>
                        <div className="flex-grow border-t border-stone-800"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <a 
                            href="https://www.swiggy.com/restaurants/koe-the-kafe-vesu-surat-885618/dineout"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-center gap-2 border border-stone-700 text-stone-400 py-3 text-xs uppercase tracking-widest hover:border-[#fc8019] hover:text-[#fc8019] transition-colors"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg>
                            Swiggy Dineout
                        </a>
                        <a 
                            href="https://www.zomato.com/surat/koe-the-kafe-vesu"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-center gap-2 border border-stone-700 text-stone-400 py-3 text-xs uppercase tracking-widest hover:border-[#cb202d] hover:text-[#cb202d] transition-colors"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                            Book on Zomato
                        </a>
                        <a 
                            href="https://wa.me/919274112840?text=I%20would%20like%20to%20reserve%20a%20table%20at%20KOE"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-center gap-2 border border-stone-700 text-stone-400 py-3 text-xs uppercase tracking-widest hover:border-gold-500 hover:text-gold-500 transition-colors"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                            WhatsApp
                        </a>
                        <a 
                            href="tel:+919274112840" 
                            className="flex items-center justify-center gap-2 border border-stone-700 text-stone-400 py-3 text-xs uppercase tracking-widest hover:border-gold-500 hover:text-gold-500 transition-colors"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.44-5.15-3.75-6.59-6.59l1.97-1.57c.27-.27.35-.66.24-1.01-.37-1.11-.56-2.3-.56-3.53 0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.55c0-.55-.45-1-1-1z"/></svg>
                            Call Concierge
                        </a>
                    </div>
                  </div>
                ) : (
                  <div className="bg-stone-900/50 backdrop-blur-md p-10 rounded-2xl border border-gold-600/30 shadow-[0_0_50px_rgba(217,119,6,0.1)] animate-fade-in-up max-w-2xl mx-auto">
                     <div className="w-16 h-16 bg-gold-600/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                     </div>
                     <h3 className="font-serif text-2xl text-white mb-2">Reservation Confirmed</h3>
                     <p className="text-stone-400 mb-8">Your table awaits, <span className="text-gold-400">{reservation.name}</span>.</p>
                     
                     <div className="grid grid-cols-3 gap-4 border-t border-b border-stone-800 py-6 mb-8">
                        <div>
                            <p className="text-xs text-stone-500 uppercase tracking-widest mb-1">Date</p>
                            <p className="text-white font-serif text-lg">{reservation.date}</p>
                        </div>
                        <div>
                            <p className="text-xs text-stone-500 uppercase tracking-widest mb-1">Time</p>
                            <p className="text-white font-serif text-lg">{reservation.time}</p>
                        </div>
                         <div>
                            <p className="text-xs text-stone-500 uppercase tracking-widest mb-1">Guests</p>
                            <p className="text-white font-serif text-lg">{reservation.guests}</p>
                        </div>
                     </div>
                     
                     <button 
                        onClick={cancelReservation}
                        className="text-stone-500 hover:text-red-400 text-xs uppercase tracking-widest transition-colors border-b border-transparent hover:border-red-400"
                     >
                        Cancel Reservation
                     </button>
                  </div>
                )}
            </div>
        </section>
      </main>

      <Footer />
      
      <FinaleOffer />
    </div>
  );
}

export default App;
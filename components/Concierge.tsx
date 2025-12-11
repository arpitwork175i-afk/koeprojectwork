import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage, SectionId } from '../types';

interface ConciergeProps {
  id: SectionId;
}

const Concierge: React.FC<ConciergeProps> = ({ id }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Welcome to KOE. I am your Midnight Muse. How may I assist you this evening? You can ask about our Jazz schedule, our artisan brews, or whisper a secret code...",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Prepare history for API context
      const history = messages.map(m => ({ role: m.role, text: m.text }));
      const responseText = await sendMessageToGemini(history, userMsg.text);

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section id={id} className="py-20 bg-coffee-950 px-4 md:px-8 relative overflow-hidden">
      {/* Background Image with 55% Opacity */}
      <div className="absolute inset-0 z-0 bg-black">
        <img 
            src="https://images.unsplash.com/photo-1574966739987-65e38a396388?q=80&w=1000&auto=format&fit=crop" 
            alt="Concierge Background" 
            className="w-full h-full object-cover opacity-[0.55]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-coffee-950/80"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl text-gold-100 mb-4 drop-shadow-lg">The Digital Concierge</h2>
          <p className="text-stone-300 font-light drop-shadow-md">Ask about pairings, jazz artists, or unlock the <span className="text-gold-400 italic font-medium">Hidden Menu</span>.</p>
        </div>

        <div className="bg-coffee-950/90 backdrop-blur-sm border border-gold-900/30 rounded-xl overflow-hidden shadow-2xl h-[500px] flex flex-col">
          {/* Chat Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[80%] p-4 rounded-2xl ${
                    msg.role === 'user' 
                      ? 'bg-gold-700 text-white rounded-br-none shadow-md' 
                      : 'bg-stone-800/90 text-stone-200 rounded-bl-none border border-stone-700 shadow-md'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-stone-800/90 p-4 rounded-2xl rounded-bl-none border border-stone-700 flex space-x-2">
                  <div className="w-2 h-2 bg-gold-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gold-500 rounded-full animate-bounce delay-75"></div>
                  <div className="w-2 h-2 bg-gold-500 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-stone-900/95 border-t border-stone-800">
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type 'KOE_SECRET' or ask a question..."
                className="w-full bg-coffee-800 text-stone-200 pl-4 pr-12 py-4 rounded-lg focus:outline-none focus:ring-1 focus:ring-gold-600 border border-stone-700 placeholder-stone-500"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-2 p-2 bg-gold-600 text-white rounded-md hover:bg-gold-500 transition-colors disabled:opacity-50"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
            <div className="flex justify-center mt-3 gap-2">
                <button onClick={() => setInput("What is the jazz schedule?")} className="text-xs text-gold-500/70 border border-gold-500/20 px-2 py-1 rounded hover:bg-gold-500/10 transition">📅 Jazz Schedule</button>
                <button onClick={() => setInput("KOE_SECRET")} className="text-xs text-gold-500/70 border border-gold-500/20 px-2 py-1 rounded hover:bg-gold-500/10 transition">🔑 Secret Menu</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Concierge;
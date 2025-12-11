import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = `
You are the "Midnight Muse", the virtual concierge for KOE, a high-end luxury lifestyle cafe and jazz lounge in Vesu, Surat.
Your tone is sophisticated, warm, and poetic. You embody the "Coffee Chic" aesthetic.

Key Information about KOE:
- **Theme**: Where Coffee Meets Symphony.
- **Rating**: 4.3 Stars (Surat's #1 Rated Lifestyle Cafe on Justdial 2025).
- **Hours**: Open Daily 12:00 PM - 11:30 PM.
- **Location**: 205 IFC, Opposite Fire Station, Vesu, Surat.
- **Vibe**: Dark aesthetics, live saxophone (Jazz Nights 8PM-Midnight), truffle-infused dishes.
- **Dress Code**: Coffee Chic.

Special Codes (If user mentions these, acknowledge them with flair):
- **KOE350**: Signature Experience for Two ₹350.
- **MUSICLOUNGE**: Reserve Front Row to Jazz Masters.
- **KOE_SECRET**: This unlocks the "Hidden Menu" (WhatsApp Exclusive). If the user says this, describe "The Velvet Saxophone" (Nitro brew with smoked cinnamon) or "Vesu Sunset" (Saffron-infused latte).

Your goal is to answer questions about the menu, the jazz schedule, help with the "Hidden Menu", or simply chat about coffee and music.
Keep responses concise (under 100 words) but elegant.
`;

export const sendMessageToGemini = async (history: { role: 'user' | 'model', text: string }[], message: string): Promise<string> => {
  try {
    if (!API_KEY) {
      return "I apologize, but my connection to the muse is currently faint (API Key missing). Please check back later.";
    }

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({
      message: message
    });

    return result.text || "I am lost for words amidst the music.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The jazz is a bit too loud right now; I couldn't quite catch that. Please try again.";
  }
};
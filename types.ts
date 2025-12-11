export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'coffee' | 'food' | 'cocktail';
  image: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface Offer {
  code: string;
  description: string;
  details: string;
}

export enum SectionId {
  HOME = 'home',
  MENU = 'menu',
  GALLERY = 'gallery',
  EVENTS = 'events',
  RESERVATIONS = 'reservations',
  CONCIERGE = 'concierge',
  REVIEWS = 'reviews'
}
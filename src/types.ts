export interface Service {
  id: string;
  name: string;
  category: string;
  duration: string;
  price: number;
  description: string;
  iconName: string;
  imageUrl: string;
  bestFor?: string;
}

export interface Expert {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  imageUrl: string;
  rating: number;
  bio: string;
  socials: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
}

export interface Booking {
  id: string;
  serviceId: string;
  expertId: string;
  date: string;
  time: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  specialNotes?: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  category: "haircare" | "skincare" | "wellness";
  price: number;
  rating: number;
  imageUrl: string;
  description: string;
  volume: string;
  isBestSeller?: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  beforeUrl: string;
  afterUrl: string;
  description: string;
  expertId: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  treatment: string;
  imageUrl: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export interface Review {
  id: string;
  serviceId: string;
  serviceName: string;
  clientName: string;
  clientEmail?: string;
  rating: number;
  comment: string;
  expertId?: string;
  expertName?: string;
  createdAt: string;
}

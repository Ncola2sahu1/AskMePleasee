export interface TravelPackage {
  id: string;
  title: string;
  location: string;
  duration: string;
  price: number;
  rating: number;
  image: string;
  tag?: string;
  description: string;
  highlights: string[];
  included: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  popular?: boolean;
  features: string[];
}

export interface SearchState {
  destination: string;
  startingPoint: string;
  budget: number;
  travelers: number;
  duration: number;
  travelStyle:
  | "Solo"
  | "Family"
  | "Friends"
  | "Couple"
  | "Luxury"
  | "Adventure";
}

export interface GuaranteeItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface BookingStep {
  stepNumber: number;
  title: string;
  description: string;
  icon: string;
}

export interface StatItem {
  value: string;
  label: string;
  icon: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  location: string;
  rating: number;
}

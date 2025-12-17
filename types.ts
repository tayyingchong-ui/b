export interface ItineraryItem {
  time: string;
  title: string;
  description: string;
  type: 'transport' | 'visit' | 'food' | 'rest';
  duration?: string;
  cost?: string;
  locationLink?: string;
  icon?: string;
}

export interface DaySchedule {
  day: number;
  date: string;
  theme: string;
  items: ItineraryItem[];
}

export interface Restaurant {
  id: string;
  name: string;
  category: 'Pasta/Pizza' | 'Cafe/Breakfast' | 'Dessert/Gelato' | 'Street Food';
  priceRange: string; // e.g., €5-€10
  rating: number;
  description: string;
  locationLink: string;
  image: string;
}

export interface BudgetItem {
  name: string;
  value: number;
  fill: string;
  [key: string]: any;
}

export enum Tab {
  OVERVIEW = 'Overview',
  ITINERARY = 'Itinerary',
  FOOD = 'Food Map',
  TRANSPORT = 'Transport & Stay',
  PREP = 'Preparation'
}
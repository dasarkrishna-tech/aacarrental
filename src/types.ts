export interface Vehicle {
  id: string;
  name: string;
  slug: string;
  category: 'Hatchback' | 'Sedan' | 'SUV' | '7 Seater' | 'Luxury / 4x4';
  fuel: 'Petrol' | 'Diesel' | 'Petrol / CNG';
  transmission: 'Automatic' | 'Manual';
  seats: number;
  luggage: string; // e.g. "2 Large Bags + 2 Small"
  airbags: number;
  pricePerDay: number;
  featured?: boolean;
  images: string[];
  description: string;
  highlights: string[];
  mileage: string; // e.g. "18-20 km/l"
  features: string[];
  deposit: string;
  engine?: string;
  badge?: string;
}

export interface LocationData {
  id: string;
  name: string;
  slug: string;
  region: 'North Goa' | 'South Goa' | 'Airport';
  shortTag: string;
  heroImage: string;
  description: string;
  highlights: string[];
  travelTips: string[];
  popularDestinations: string[];
  distanceToAirports: {
    dabolim: string;
    mopa: string;
  };
  recommendedCars: string[]; // slugs
  faqs: { question: string; answer: string }[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: 'Guide' | 'Comparison' | 'Itinerary' | 'Budget' | 'Family';
  readTime: string;
  publishDate: string;
  image: string;
  author: string;
  content: {
    introduction: string;
    sections: {
      heading: string;
      subheading?: string;
      paragraphs: string[];
      bulletPoints?: string[];
    }[];
    conclusion: string;
  };
  relatedCars: string[]; // slugs
  faqs?: { question: string; answer: string }[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Booking & Payments' | 'Pick-up & Drop-off' | 'Policies & Documents';
}

export interface BookingFormState {
  vehicleName: string;
  pickupLocation: string;
  pickupDate: string;
  pickupTime: string;
  dropoffLocation: string;
  dropoffDate: string;
  dropoffTime: string;
  passengers: string;
  customerName: string;
  customerPhone: string;
  specialRequests: string;
}

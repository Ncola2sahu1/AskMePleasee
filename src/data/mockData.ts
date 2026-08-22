import {
  TravelPackage,
  PricingPlan,
  GuaranteeItem,
  BookingStep,
  StatItem,
  Testimonial
} from '../types';

export const POPULAR_PACKAGES: TravelPackage[] = [
  {
    id: 'pkg-1',
    title: 'Greek Islands Escape',
    location: 'Greece',
    duration: '6 Days / 5 Nights',
    price: 113000,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800&auto=format&fit=crop',
    description:
      'Explore the iconic white-washed architecture of Santorini and Mykonos. Enjoy breathtaking sunsets over the Aegean Sea and authentic Mediterranean cuisine.',
    highlights: [
      'Catamaran Sunset Cruise',
      'Wine Tasting in Santorini',
      'Guided Tour of Ancient Delos',
      'Luxury Cliffside Accommodations'
    ],
    included: [
      'Roundtrip Flights',
      '5-Star Hotel Stay',
      'Daily Breakfast',
      'Airport Transfers',
      'Guided Island Tours'
    ]
  },
  {
    id: 'pkg-2',
    title: 'Maldives Paradise',
    location: 'Maldives',
    duration: '5 Days / 4 Nights',
    price: 139000,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop',
    description:
      'Unwind in a luxurious overwater bungalow surrounded by crystal-clear turquoise waters. Experience world-class snorkeling, spa treatments, and candlelit beach dinners.',
    highlights: [
      'Private Overwater Villa with Pool',
      'Underwater Dining Experience',
      'Coral Reef Snorkeling Tour',
      'Sunset Dolphin Cruise'
    ],
    included: [
      'Sea Plane Transfers',
      'All-Inclusive Dining',
      'Water Sports Equipment',
      'Personal Butler Service',
      'Spa Discount Voucher'
    ]
  },
  {
    id: 'pkg-3',
    title: 'Canadian Rockies',
    location: 'Canada',
    duration: '7 Days / 6 Nights',
    price: 156500,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=800&auto=format&fit=crop',
    description:
      'Immerse yourself in the wild beauty of Banff and Jasper National Parks. Marvel at turquoise lakes, glacier peaks, and majestic mountain wildlife.',
    highlights: [
      'Lake Louise Canoe Excursion',
      'Icefield Parkway Helicopter Ride',
      'Banff Gondola & Hot Springs',
      'Wildlife Safaris'
    ],
    included: [
      'Mountain Lodge Stay',
      'Rental SUV with GPS',
      'National Park Passes',
      'Guided Hiking Tours',
      'Daily Breakfast'
    ]
  },
  {
    id: 'pkg-4',
    title: 'Japan Discovery',
    location: 'Japan',
    duration: '8 Days / 7 Nights',
    price: 191500,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
    description:
      'Journey through the historic temples of Kyoto and the neon energy of Tokyo. Experience high-speed bullet trains, traditional tea ceremonies, and Mount Fuji vistas.',
    highlights: [
      'Kyoto Temple & Bamboo Forest Tour',
      'Shinkansen Bullet Train Experience',
      'Mount Fuji 5th Station Day Trip',
      'Tokyo Street Food Walk'
    ],
    included: [
      '7-Day Japan Rail Pass',
      'Traditional Ryokan Night',
      'Bilingual Local Guide',
      'Cultural Workshop Admission',
      'Daily Breakfast'
    ]
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'economy',
    name: 'Economy',
    subtitle: 'Great value for smart travelers',
    price: 41900,
    features: [
      'Economy Class Flights',
      '20kg Baggage',
      'Standard Hotels',
      'Airport Transfers'
    ]
  },
  {
    id: 'premium',
    name: 'Premium',
    subtitle: 'Comfort and convenience',
    price: 77900,
    popular: true,
    features: [
      'Premium Economy Flights',
      '25kg Baggage',
      '4-Star Hotels',
      'Airport Transfers',
      'City Tours'
    ]
  },
  {
    id: 'business',
    name: 'Business',
    subtitle: 'Luxury and flexibility',
    price: 129900,
    features: [
      'Business Class Flights',
      '30kg Baggage',
      '5-Star Hotels',
      'Airport Transfers',
      'City Tours',
      'Lounge Access'
    ]
  },
  {
    id: 'luxury',
    name: 'Luxury',
    subtitle: 'The ultimate travel experience',
    price: 217900,
    features: [
      'First Class Flights',
      '35kg Baggage',
      'Premium Hotels/Villas',
      'Private Transfers',
      'Exclusive Experiences',
      '24/7 Concierge'
    ]
  }
];

export const GUARANTEES: GuaranteeItem[] = [
  {
    id: 'best-price',
    title: 'Best Price Guarantee',
    description: 'Get the best deals or we match it.',
    icon: 'plane'
  },
  {
    id: 'secure-booking',
    title: 'Secure Booking',
    description: 'Your data is safe with us.',
    icon: 'shield'
  },
  {
    id: 'customer-support',
    title: '24/7 Customer Support',
    description: "We're here to help, anytime.",
    icon: 'headset'
  },
  {
    id: 'custom-packages',
    title: 'Custom Travel Packages',
    description: 'Tailored experiences just for you.',
    icon: 'suitcase'
  }
];

export const BOOKING_STEPS: BookingStep[] = [
  {
    stepNumber: 1,
    title: 'Choose Destination',
    description: 'Pick your dream destination.',
    icon: 'map-pin'
  },
  {
    stepNumber: 2,
    title: 'Select Package',
    description: 'Choose the best package for you.',
    icon: 'package'
  },
  {
    stepNumber: 3,
    title: 'Make Payment',
    description: 'Secure your booking with easy payment.',
    icon: 'credit-card'
  },
  {
    stepNumber: 4,
    title: 'Enjoy Your Trip',
    description: 'Pack your bags and make memories!',
    icon: 'paper-plane'
  }
];

export const STATS: StatItem[] = [
  {
    value: '150+',
    label: 'Destinations',
    icon: 'plane'
  },
  {
    value: '10K+',
    label: 'Happy Travelers',
    icon: 'users'
  },
  {
    value: '500+',
    label: 'Travel Packages',
    icon: 'package'
  },
  {
    value: '24/7',
    label: 'Support',
    icon: 'clock'
  }
];

export const TESTIMONIAL: Testimonial = {
  quote:
    "The best travel experience we've ever had! Everything was perfectly organized.",
  author: 'Sarah J.',
  location: 'New York, USA',
  rating: 5
};
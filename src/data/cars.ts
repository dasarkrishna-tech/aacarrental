import { Vehicle } from '../types';
import balenoImg from '../assets/images/baleno_car_1787499632318.jpg';
import brezzaImg from '../assets/images/brezza_suv_1787499653035.jpg';
import cretaImg from '../assets/images/creta_venue_1787499732541.jpg';
import dzireImg from '../assets/images/dzire_sedan_1787499747942.jpg';
import ertigaImg from '../assets/images/ertiga_mpv_1787499681594.jpg';
import glanzaImg from '../assets/images/glanza_hatch_1787499761111.jpg';
import i10Img from '../assets/images/i10_nios_1787499719956.jpg';
import innovaImg from '../assets/images/innova_crysta_1787499694305.jpg';
import swiftImg from '../assets/images/swift_car_1787499666135.jpg';
import tharImg from '../assets/images/thar_suv_1787499707751.jpg';

export const VEHICLES: Vehicle[] = [
  {
    id: 'maruti-suzuki-baleno-manual',
    name: 'Maruti Suzuki Baleno Manual',
    slug: 'maruti-suzuki-baleno-manual',
    category: 'Hatchback',
    fuel: 'Petrol',
    transmission: 'Manual',
    seats: 5,
    luggage: '2 Medium Suitcases + 1 Backpack',
    airbags: 2,
    pricePerDay: 1300,
    featured: true,
    badge: 'Budget Friendly',
    mileage: '20-22 km/l',
    deposit: '₹2,000 (Refundable upon vehicle return)',
    engine: '1.2L K-Series DualJet Petrol',
    images: [
      balenoImg,
      glanzaImg,
      swiftImg
    ],
    description: 'The Maruti Suzuki Baleno Manual is an economical, spacious, and highly efficient premium hatchback for exploring Goa. Features a crisp 5-speed manual gearbox, expansive rear legroom, and powerful air-conditioning for beach hopping.',
    highlights: [
      'Low rental rate starting at just ₹1,300 per day with exceptional fuel economy',
      'Class-leading rear legroom and shoulder room for 5 passengers',
      'Smooth 5-speed manual gearbox with light clutch action for easy city driving',
      'Compact footprint for effortless parking in Calangute, Baga, and Panjim'
    ],
    features: [
      '5-Speed Slick Manual Gearbox',
      'Audio Infotainment with Bluetooth & USB',
      'Front & Rear Power Windows',
      'Dual Airbags & ABS with EBD',
      'Powerful Air Conditioning System',
      'Remote Central Locking'
    ]
  },
  {
    id: 'maruti-suzuki-baleno-automatic',
    name: 'Maruti Suzuki Baleno Automatic',
    slug: 'maruti-suzuki-baleno-automatic',
    category: 'Hatchback',
    fuel: 'Petrol',
    transmission: 'Automatic',
    seats: 5,
    luggage: '2 Medium Suitcases + 1 Backpack',
    airbags: 2,
    pricePerDay: 1500,
    featured: true,
    badge: 'Top Tourist Pick',
    mileage: '19-21 km/l',
    deposit: '₹2,000 (Refundable upon vehicle return)',
    engine: '1.2L K-Series DualJet',
    images: [
      balenoImg,
      glanzaImg,
      swiftImg
    ],
    description: 'The Maruti Suzuki Baleno Automatic combines premium hatchback styling with seamless automatic shifting. Highly maneuverable in tight beach lanes like Anjuna and Calangute with zero clutch fatigue.',
    highlights: [
      'Effortless automatic driving in Goa traffic and coastal roads',
      'Generous cabin space and comfortable seating for up to 5 adults',
      'Modern digital cockpit with smartphone connectivity and crisp AC',
      'Best-in-class luggage capacity among premium hatchbacks'
    ],
    features: [
      'CVT / AMT Automatic Transmission',
      'Touchscreen Infotainment with Bluetooth & Apple CarPlay / Android Auto',
      'Automatic Climate Control',
      'LED Projector Headlamps & DRLs',
      'Rear Parking Camera & Sensors',
      'Dual Airbags & ABS with EBD'
    ]
  },
  {
    id: 'maruti-suzuki-brezza-manual',
    name: 'Maruti Suzuki Brezza Manual',
    slug: 'maruti-suzuki-brezza-manual',
    category: 'SUV',
    fuel: 'Petrol',
    transmission: 'Manual',
    seats: 5,
    luggage: '3 Medium Suitcases + 2 Backpacks',
    airbags: 2,
    pricePerDay: 1600,
    featured: true,
    badge: 'Compact Urban SUV',
    mileage: '17-19 km/l',
    deposit: '₹2,500 (Refundable upon vehicle return)',
    engine: '1.5L K15C Smart Petrol',
    images: [
      brezzaImg,
      cretaImg,
      tharImg
    ],
    description: 'The Maruti Suzuki Brezza Manual SUV offers commanding road visibility, 200mm high ground clearance, and an SUV stance that easily navigates speed humps and beach trail approaches across North and South Goa.',
    highlights: [
      'High 200mm ground clearance suited for rough coastal roads and fort trails',
      'Upright SUV driving position offering panoramic views of scenic Goa roads',
      'Powerful 1.5L petrol engine with punchy climbing torque',
      'Spacious 328-litre boot for holiday luggage and sports gear'
    ],
    features: [
      '5-Speed Slick Manual Transmission',
      'SmartPlay Touchscreen Infotainment with Bluetooth',
      'Rear Parking Sensors & Camera',
      'High-Performance Climate Control AC',
      'Dual Airbags & ABS with Electronic Brakeforce Distribution',
      'Electrically Foldable ORVMs & Roof Rails'
    ]
  },
  {
    id: 'maruti-suzuki-ertiga',
    name: 'Maruti Suzuki Ertiga Manual',
    slug: 'maruti-suzuki-ertiga',
    category: '7 Seater',
    fuel: 'Petrol',
    transmission: 'Manual',
    seats: 7,
    luggage: '3 Large Bags + 2 Small Bags',
    airbags: 2,
    pricePerDay: 2000,
    featured: true,
    badge: 'Value 7-Seater',
    mileage: '17-19 km/l',
    deposit: '₹2,500 (Refundable upon vehicle return)',
    engine: '1.5L K15C Smart Hybrid',
    images: [
      ertigaImg,
      innovaImg,
      brezzaImg
    ],
    description: 'The Maruti Suzuki Ertiga Manual is the smart choice for medium-to-large families seeking an economical 7-seater car rental in Goa. Featuring smart hybrid efficiency, comfortable split-folding seats, and roof-mounted AC.',
    highlights: [
      'Affordable 7-seater rental rate at ₹2,000/day with low petrol consumption',
      'Roof-mounted second and third row air conditioning vents',
      'Flexible foldable rear seats for expanded cargo storage on airport runs',
      'Smooth driving dynamics ideal for Zuari Bridge and NH66 highways'
    ],
    features: [
      '1.5L Smart Hybrid Petrol Engine with 5-Speed Manual',
      'Independent Roof AC with Blower Controls for All 3 Rows',
      'Steering-Mounted Audio Controls & Bluetooth',
      'Rear Parking Sensors',
      'Central Locking with Keyless Entry',
      '60:40 Split Foldable 2nd Row & 50:50 Split 3rd Row'
    ]
  },
  {
    id: 'toyota-innova-crysta-7-seater',
    name: 'Toyota Innova Crysta Manual',
    slug: 'toyota-innova-crysta-7-seater',
    category: '7 Seater',
    fuel: 'Diesel',
    transmission: 'Manual',
    seats: 7,
    luggage: '4 Large Bags + 2 Small Bags',
    airbags: 3,
    pricePerDay: 3000,
    featured: true,
    badge: 'Popular Family MPV',
    mileage: '13-15 km/l',
    deposit: '₹3,000 (Refundable upon vehicle return)',
    engine: '2.4L GD Turbo Diesel',
    images: [
      innovaImg,
      ertigaImg,
      tharImg
    ],
    description: 'The Toyota Innova Crysta Manual 7 Seater is the gold standard for group travel, family holidays, and airport transfers in Goa. Boasting captain seats, strong diesel torque, and tri-zone cooling across all rows.',
    highlights: [
      'Spacious 7-passenger seating with middle-row luxury captain seats',
      'Massive luggage space for all group suitcases and airport bags',
      'Robust GD diesel engine built for highway stability and hill climbs',
      'Chilling air conditioning with dedicated vents for all three rows'
    ],
    features: [
      'Tri-Zone Automatic Climate Control with Rear Controls',
      'Touchscreen Infotainment with Bluetooth & USB',
      'Power Steering, Tilt/Telescopic & Power Windows',
      'Anti-lock Braking System (ABS) with EBD',
      'Reverse Parking Sensors & Camera',
      'USB Fast Charging Ports in All Rows'
    ]
  },
  {
    id: 'toyota-innova-crysta-automatic',
    name: 'Toyota Innova Crysta Automatic',
    slug: 'toyota-innova-crysta-automatic',
    category: '7 Seater',
    fuel: 'Diesel',
    transmission: 'Automatic',
    seats: 7,
    luggage: '4 Large Suitcases + 3 Small Bags',
    airbags: 7,
    pricePerDay: 3500,
    featured: true,
    badge: 'Luxury 7-Seater',
    mileage: '12-14 km/l',
    deposit: '₹3,500 (Refundable upon vehicle return)',
    engine: '2.8L / 2.4L Turbo Diesel',
    images: [
      innovaImg,
      ertigaImg,
      tharImg
    ],
    description: 'The premier luxury 7-seater self-drive vehicle in Goa. Featuring a silky automatic diesel transmission, plush captain seating, leather-accented cabin, and maximum safety with up to 7 airbags for executive travel.',
    highlights: [
      'Effortless automatic driving in a full-sized 7-seater luxury MPV',
      'First-class middle row captain seat layout for VIP passenger comfort',
      'Massive luggage carrying capacity for Mopa & Dabolim airport arrivals',
      'Maximum safety equipment with Vehicle Stability Control (VSC)'
    ],
    features: [
      '6-Speed Automatic Transmission with Sequential Shift',
      '7 Airbags & Vehicle Stability Control (VSC)',
      'Rear Automatic Climate Control with individual row vents',
      'Leather Upholstery with Wooden Grain Dashboard Accents',
      '8-inch Touchscreen with Apple CarPlay & Android Auto',
      'Rear Camera & Front/Rear Parking Sensors'
    ]
  },
  {
    id: 'mahindra-thar-automatic',
    name: 'Mahindra Thar Automatic 4x4',
    slug: 'mahindra-thar-automatic',
    category: 'Luxury / 4x4',
    fuel: 'Diesel',
    transmission: 'Automatic',
    seats: 4,
    luggage: '2 Medium Suitcases / Duffel Bags',
    airbags: 2,
    pricePerDay: 3500,
    featured: true,
    badge: 'Iconic Goa 4x4',
    mileage: '11-13 km/l',
    deposit: '₹4,000 (Refundable upon vehicle return)',
    engine: '2.2L mHawk Turbo Diesel',
    images: [
      tharImg,
      cretaImg,
      brezzaImg
    ],
    description: 'Experience the ultimate Goa holiday vibe with the iconic Mahindra Thar 4x4 Automatic. Featuring rugged off-road styling, high seating stance, convertible hardtop comfort, and chilling air conditioning.',
    highlights: [
      'Unmatched road presence and photographic appeal across Goa beaches and forts',
      'Powerful mHawk diesel engine with 6-speed torque converter automatic',
      '226mm ground clearance capable of rough coastal approach roads',
      'Hardtop insulation with touchscreen infotainment and roll cage'
    ],
    features: [
      '6-Speed Torque Converter Automatic with 4x4 Transfer Case',
      'Hardtop with Factory Insulation & Heavy-Duty Chilling AC',
      '7-inch Touchscreen with Adventure Statistics & Car Info',
      'Roll Cage & ESP with Rollover Mitigation',
      'Alloy Wheels & All-Terrain Tyres',
      'Roof-Mounted Splash-Proof Speakers'
    ]
  }
];

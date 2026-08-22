import { LocationData } from '../types';

export const LOCATIONS: LocationData[] = [
  {
    id: 'dabolim-airport',
    name: 'Dabolim Airport (GOI)',
    slug: 'car-rental-dabolim-airport-goa',
    region: 'Airport',
    shortTag: 'Goa International Airport (Central/South)',
    heroImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    description: 'Dabolim International Airport (GOI) is located near Vasco da Gama, right by our Airport Road office in Chicalim. Centrally situated between North and South Goa, it is the most convenient airport for reaching Panjim, Candolim, Majorda, Colva, and Benaulim.',
    highlights: [
      'Ultra-fast vehicle handover within 5 minutes from our nearby Airport Road office in Chicalim',
      'Quickest transit to South Goa luxury resorts and central Panjim',
      'Transparent flat rates with zero hidden airport parking surcharges',
      'Wide fleet of automatic hatchbacks, premium sedans, and 7-seater MPVs ready for pickup'
    ],
    travelTips: [
      'Dabolim Airport exits directly onto the 4-lane NH366 flyover connecting to the new Zuari Bridge for fast North Goa travel.',
      'Check fuel gauge during handover—our cars are provided with adequate fuel to reach the nearest pump or with like-for-like return policies.'
    ],
    popularDestinations: [
      'Panjim City (28 km via new Zuari Bridge)',
      'Candolim / Calangute (38 km)',
      'Colva & Majorda Beach (20 km)',
      'Vasco Railway Station (4 km)'
    ],
    distanceToAirports: {
      dabolim: '0 km (Immediate handover near terminal)',
      mopa: '56 km (~70 mins)'
    },
    recommendedCars: ['maruti-suzuki-baleno-automatic', 'toyota-innova-crysta-automatic', 'toyota-innova-crysta-7-seater'],
    faqs: [
      {
        question: 'How quickly can I get a car at Dabolim Airport?',
        answer: 'Since our primary office is on Airport Road in Chicalim (Anand Tower 2), we can dispatch your confirmed vehicle to Dabolim Airport terminal arrivals within 5 minutes of your WhatsApp confirmation.'
      }
    ]
  },
  {
    id: 'mopa-airport',
    name: 'Mopa Airport (GOX)',
    slug: 'car-rental-mopa-airport-goa',
    region: 'Airport',
    shortTag: 'Manohar International Airport (North Goa)',
    heroImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    description: 'Manohar International Airport at Mopa (GOX) is Goa’s modern airport situated in the northern corner of the state. It is close to Pernem, Arambol, Morjim, Mandrem, and Vagator. Booking your self-drive car in advance ensures your car is ready upon flight landing, avoiding expensive airport taxi tariffs.',
    highlights: [
      'Dedicated meet-and-greet assistance outside Mopa Airport passenger pickup zone',
      'Save thousands compared to one-way private taxi fares into North Goa',
      'Direct connectivity via the 6-lane Mopa Airport elevated corridor to NH66',
      'Ideal for travellers headed to Arambol, Mandrem, Morjim, Vagator, Anjuna, and Calangute'
    ],
    travelTips: [
      'Share your incoming flight number via WhatsApp so our representative can monitor delays and ensure timely car handover.',
      'The new airport link road connects directly to NH66 with smooth signposts.'
    ],
    popularDestinations: [
      'Arambol & Sweet Water Lake (28 km)',
      'Morjim & Ashwem Beach (31 km)',
      'Vagator & Chapora Fort (32 km)',
      'Calangute & Baga (30 km)'
    ],
    distanceToAirports: {
      dabolim: '56 km (~70 mins via NH66 & Zuari Bridge)',
      mopa: '0 km (On-site handover by arrangement)'
    },
    recommendedCars: ['toyota-innova-crysta-automatic', 'maruti-suzuki-baleno-automatic', 'mahindra-thar-automatic'],
    faqs: [
      {
        question: 'How does car handover work at Mopa Airport?',
        answer: 'Our team will meet you near the passenger exit / designated parking zone. After a quick 5-minute document check and vehicle walkaround, the keys are handed to you.'
      },
      {
        question: 'Can I drop the car off at Dabolim Airport if my return flight is from there?',
        answer: 'Yes! We support cross-airport handovers (e.g. pickup at Mopa, drop-off at Dabolim) upon prior WhatsApp booking.'
      }
    ]
  },
  {
    id: 'calangute',
    name: 'Calangute',
    slug: 'car-rental-calangute-goa',
    region: 'North Goa',
    shortTag: 'North Goa Beach Hub',
    heroImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    description: 'Calangute is the queen of Goa beaches and the most energetic hub in North Goa. Having a self-drive rental car in Calangute gives you the freedom to skip overpriced taxi queues, easily transport beach gear, and quickly hop between Baga, Candolim, and Anjuna at your own convenience.',
    highlights: [
      'Central starting point for exploring North Goa beach belts',
      'Doorstep delivery and pickup available across Calangute hotels and villas',
      'Convenient parking spots along the main Calangute-Candolim road and designated pay-parking zones',
      'Easy access to Tito’s Lane, Calangute Beach promenade, and local flea markets'
    ],
    travelTips: [
      'Traffic along the main Calangute circle can get busy between 6:00 PM and 9:00 PM; compact hatchbacks or automatics like Baleno or Brezza are recommended.',
      'Always park inside designated municipal pay-and-park areas near Calangute beach to avoid tow fines.',
      'Keep your digital driving licence and rental agreement accessible on your phone.'
    ],
    popularDestinations: [
      'Calangute Beach & Water Sports Point',
      'St. Alex Church',
      'Calangute Market Square',
      'Tibetan Market',
      'Poriat Football Ground Pay-Parking'
    ],
    distanceToAirports: {
      dabolim: '39 km (~55 mins via NH66 & Atal Setu)',
      mopa: '30 km (~45 mins via Mopa Airport Link Road)'
    },
    recommendedCars: ['maruti-suzuki-baleno-automatic', 'maruti-suzuki-baleno-manual', 'maruti-suzuki-brezza-manual'],
    faqs: [
      {
        question: 'Can you deliver the rental car to my hotel or villa in Calangute?',
        answer: 'Yes! AA Car Rental provides convenient delivery and pickup across all hotels, resorts, and private villas in Calangute upon advance WhatsApp booking.'
      },
      {
        question: 'Which car is best suited for driving in Calangute?',
        answer: 'Compact cars like the Maruti Baleno Manual, Baleno Automatic, or Brezza Manual are ideal for Calangute’s bustling lanes and narrow village turns.'
      }
    ]
  },
  {
    id: 'baga',
    name: 'Baga',
    slug: 'car-rental-baga-goa',
    region: 'North Goa',
    shortTag: 'Nightlife & Beach Shacks',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    description: 'Famous for its buzzing nightlife, watersports, and legendary beach shacks like Britto’s, Baga is a must-visit North Goa spot. Renting a self-drive car allows you to safely return to your resort after late-night dinners without depending on scarce late-night cabs.',
    highlights: [
      'Flexible late-night mobility for dinner and nightlife venues on Tito’s Lane',
      'Direct connectivity to Anjuna cliff road and Arpora Saturday Night Market',
      'Affordable automatic and manual hatchbacks available for quick delivery',
      'Air-conditioned comfort during sunny daytime beach outings'
    ],
    travelTips: [
      'Baga Beach parking fills up quickly on weekend evenings; arrive by 4:30 PM for sunset parking.',
      'Drive with care through Tito’s Lane intersection due to pedestrian footfall.',
      'Never drive onto the beach sand—beach driving is strictly illegal in Goa.'
    ],
    popularDestinations: [
      'Baga Beach & Baga River Estuary',
      'Tito’s Lane & Cafe Mambo',
      'Britto’s Bakery & Restaurant',
      'Arpora Night Market Grounds (3 km away)'
    ],
    distanceToAirports: {
      dabolim: '41 km (~60 mins)',
      mopa: '29 km (~45 mins)'
    },
    recommendedCars: ['maruti-suzuki-baleno-automatic', 'maruti-suzuki-brezza-manual', 'mahindra-thar-automatic'],
    faqs: [
      {
        question: 'Is parking easily available in Baga for rental cars?',
        answer: 'Yes, Baga has dedicated municipal pay-and-park grounds near the river bridge and behind the main market lane.'
      }
    ]
  },
  {
    id: 'candolim',
    name: 'Candolim',
    slug: 'car-rental-candolim-goa',
    region: 'North Goa',
    shortTag: 'Upscale Resorts & Dining',
    heroImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    description: 'Candolim offers a relaxed, upscale beach atmosphere lined with luxury five-star resorts, sea-facing restaurants, and Fort Aguada. Having a self-drive car in Candolim makes touring Sinquerim, Aguada Jail Museum, and Nerul backwaters effortless.',
    highlights: [
      'Direct access to Fort Aguada, Sinquerim Lighthouse, and Dolphin boat points',
      'Wide roads with smooth access to Panjim via the Betim-Chogm corridor',
      'Wide range of luxury SUVs, Thar 4x4, and automatics available',
      'Prompt vehicle drop-off at Taj Fort Aguada, Whispering Palms, and Candolim main road'
    ],
    travelTips: [
      'Fort Aguada road involves winding coastal climbs—take advantage of automatic hill-hold or steady manual gearing.',
      'Candolim main street has several petrol stations and supermarket parking bays.'
    ],
    popularDestinations: [
      'Fort Aguada & Light House',
      'Sinquerim Beach & Aguada Central Jail Museum',
      'Candolim Beach Water Sports Deck',
      'Reis Magos Fort (8 km)'
    ],
    distanceToAirports: {
      dabolim: '36 km (~50 mins via Panjim-Atal Setu)',
      mopa: '33 km (~50 mins)'
    },
    recommendedCars: ['mahindra-thar-automatic', 'toyota-innova-crysta-automatic', 'maruti-suzuki-brezza-manual'],
    faqs: [
      {
        question: 'Can I rent a Mahindra Thar or Innova Crysta in Candolim?',
        answer: 'Yes, we have Mahindra Thar Automatic, Toyota Innova Crysta, and Maruti Baleno available for delivery in Candolim.'
      }
    ]
  },
  {
    id: 'anjuna',
    name: 'Anjuna',
    slug: 'car-rental-anjuna-goa',
    region: 'North Goa',
    shortTag: 'Cliffside Cafes, Flea Market & Curties',
    heroImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    description: 'Anjuna is iconic for its dramatic red laterite sea cliffs, world-famous Wednesday flea market, vibrant sunset cafes like Curlies and Purple Martini, and bohemian vibe. Renting a self-drive car gives you easy access to Anjuna cliff points, German Bakery, and neighbouring Assagao boutiques.',
    highlights: [
      'Doorstep car handover at Anjuna beach resorts, villas, and cafes',
      'Direct access to Anjuna South Cliff, Flea Market grounds, and Monkey Space',
      'Quick 5-minute drive to Assagao fine dining restaurants and Siolim bridge',
      'Automatic hatchbacks and 4x4 Thar available for cliffside touring'
    ],
    travelTips: [
      'Anjuna village lanes can be narrow; compact cars like Baleno or Brezza make parking and turning simple.',
      'Sunset parking near Anjuna cliff gets crowded after 5:30 PM; arrive a little early.'
    ],
    popularDestinations: [
      'Anjuna Beach & Curlies / Shiva Valley',
      'Anjuna Flea Market Grounds',
      'Purple Martini Sunset Point',
      'Assagao Heritage Culinary Belt (3 km)'
    ],
    distanceToAirports: {
      dabolim: '43 km (~65 mins)',
      mopa: '28 km (~40 mins)'
    },
    recommendedCars: ['mahindra-thar-automatic', 'maruti-suzuki-baleno-automatic', 'maruti-suzuki-brezza-manual'],
    faqs: [
      {
        question: 'Can I get a car delivered to my villa or hostel in Anjuna?',
        answer: 'Yes! We deliver directly to any hotel, private villa, or Airbnb across Anjuna and Assagao.'
      }
    ]
  },
  {
    id: 'vagator',
    name: 'Vagator',
    slug: 'car-rental-vagator-goa',
    region: 'North Goa',
    shortTag: 'Chapora Fort & Dramatic Red Cliffs',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    description: 'Vagator is famous for Chapora Fort (the Dil Chahta Hai fort), Ozran Little Vagator Beach, hill-perched open-air lounges like HillTop and Thalassa, and sweeping Arabian Sea vistas. Renting a self-drive car lets you explore Vagator, Chapora Fishing Jetty, and Morjim with total ease.',
    highlights: [
      'Instant access to Chapora Fort parking and Little Vagator Beach',
      'Smooth transit over the Siolim-Chopdem bridge to Morjim and Ashwem',
      'Great selection of Thar 4x4, automatic SUVs, and premium convertibles',
      'Safe, reliable vehicle return after late-night events and sunset sessions'
    ],
    travelTips: [
      'Chapora Fort has a designated municipal parking area at the base of the hill.',
      'The road connecting Vagator to Siolim is scenic and wide—great for relaxed cruising.'
    ],
    popularDestinations: [
      'Chapora Fort & Sunset Viewpoint',
      'Ozran Beach (Little Vagator) & Rock Carvings',
      'HillTop Goa & Open Air Amphitheatre',
      'Chapora Fishing Village & Jetty'
    ],
    distanceToAirports: {
      dabolim: '44 km (~65 mins)',
      mopa: '27 km (~38 mins)'
    },
    recommendedCars: ['mahindra-thar-automatic', 'maruti-suzuki-brezza-manual', 'maruti-suzuki-baleno-automatic'],
    faqs: [
      {
        question: 'Can I pick up a car in Vagator and drop it off at Mopa or Dabolim Airport?',
        answer: 'Yes, AA Car Rental offers one-way handover options with airport drop-offs available.'
      }
    ]
  },
  {
    id: 'panjim',
    name: 'Panjim (Panaji)',
    slug: 'car-rental-panjim-goa',
    region: 'North Goa',
    shortTag: 'State Capital & Latin Quarter',
    heroImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    description: 'Panaji (Panjim), Goa’s capital, is famed for its Portuguese-colonial Latin Quarter (Fontainhas), heritage churches, floating river casinos, and scenic Miramar beach drive. Renting a car in Panjim provides central highway connectivity to both North and South Goa.',
    highlights: [
      'Strategic central hub connecting North and South Goa via NH66 and Atal Setu',
      'Fast access to Mandovi River cruise jetties, Fontainhas, and Dona Paula',
      'Multi-level parking facility available near Patto Plaza and Old Secretariat',
      'Smooth road connectivity to Karmali and Thivim railway stations'
    ],
    travelTips: [
      'Fontainhas Latin Quarter has narrow heritage lanes; park near the Patto Plaza multi-level lot or along Dayanand Bandodkar Marg and walk into the heritage alleys.',
      'The Atal Setu cable-stayed bridge connects Panjim to Porvorim with speed limits of 50-60 km/h.'
    ],
    popularDestinations: [
      'Our Lady of the Immaculate Conception Church',
      'Fontainhas Latin Quarter & Heritage Houses',
      'Miramar Beach Promenade & Dona Paula Viewpoint',
      'Mandovi River Casino Jetties'
    ],
    distanceToAirports: {
      dabolim: '28 km (~40 mins)',
      mopa: '34 km (~45 mins)'
    },
    recommendedCars: ['maruti-suzuki-baleno-manual', 'maruti-suzuki-baleno-automatic', 'toyota-innova-crysta-7-seater'],
    faqs: [
      {
        question: 'Is delivery available at Panjim Bus Stand or Patto Plaza?',
        answer: 'Yes, we provide delivery at Panjim KTC Bus Stand, Patto Plaza, Miramar hotels, and Kadamba plateau.'
      }
    ]
  },
  {
    id: 'panjim-bus-stand',
    name: 'Panjim Bus Stand (KTC)',
    slug: 'car-rental-panjim-bus-stand-goa',
    region: 'North Goa',
    shortTag: 'Central Interstate Bus Terminal & Patto',
    heroImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    description: 'The Panjim KTC Bus Terminal is Goa’s main interstate transport terminal, receiving luxury sleeper buses from Mumbai, Pune, Bangalore, and Hyderabad. Having your rental car delivered right outside the bus stand allows you to step off your overnight bus and start your holiday instantly.',
    highlights: [
      'Immediate handover outside Panjim KTC Bus Stand & Patto Plaza',
      'Avoid high taxi fares and haggling after an overnight bus journey',
      'Central launchpad directly connected to Atal Setu, Zuari Bridge, and NH66',
      'Large luggage trunk capacity in our sedans and 7-seater MPVs'
    ],
    travelTips: [
      'Coordinate with our WhatsApp team 30 minutes before your bus arrives at Patto for zero waiting time.',
      'Ample space for quick vehicle inspection outside the KTC main parking concourse.'
    ],
    popularDestinations: [
      'Patto Plaza Business District',
      'Miramar Beach & Dona Paula (4 km)',
      'Fontainhas Heritage Quarter (1.5 km)',
      'Old Goa UNESCO Churches (9 km)'
    ],
    distanceToAirports: {
      dabolim: '27 km (~38 mins)',
      mopa: '33 km (~42 mins)'
    },
    recommendedCars: ['maruti-suzuki-baleno-automatic', 'maruti-suzuki-ertiga', 'toyota-innova-crysta-7-seater'],
    faqs: [
      {
        question: 'Can you deliver the car early morning when my overnight bus reaches Panjim?',
        answer: 'Yes! We support early morning handovers at Panjim KTC Bus Stand upon prior WhatsApp confirmation.'
      }
    ]
  },
  {
    id: 'porvorim',
    name: 'Porvorim & Mall de Goa',
    slug: 'car-rental-porvorim-goa',
    region: 'North Goa',
    shortTag: 'North Goa Gateway & NH66 Corridor',
    heroImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    description: 'Porvorim is the bustling gateway to North Goa, located directly between Panjim and the northern coastal belt of Calangute and Candolim. Home to Mall de Goa, the Goa Legislative Assembly, and major hotels, it is a prime hub for picking up a self-drive rental car.',
    highlights: [
      'Direct doorstep delivery at Mall de Goa, Porvorim hotels, and residential villas',
      'Rapid highway connection over Atal Setu to Panjim and Central Goa',
      'Fast 15-minute drive to Candolim, Calangute, and Mapusa',
      'Easy fuel stations and major supermarkets nearby'
    ],
    travelTips: [
      'The NH66 highway through Porvorim has dedicated flyovers, ensuring swift north-south travel.'
    ],
    popularDestinations: [
      'Mall de Goa & INOX Porvorim',
      'Houses of Goa Museum & Salvador do Mundo',
      'Reis Magos Fort (6 km)',
      'Mapusa Friday Market (7 km)'
    ],
    distanceToAirports: {
      dabolim: '31 km (~42 mins)',
      mopa: '29 km (~38 mins)'
    },
    recommendedCars: ['maruti-suzuki-baleno-automatic', 'maruti-suzuki-brezza-manual', 'maruti-suzuki-ertiga'],
    faqs: [
      {
        question: 'Can I pick up a car near Mall de Goa in Porvorim?',
        answer: 'Yes, we provide instant car delivery right outside Mall de Goa and all Porvorim locations.'
      }
    ]
  },
  {
    id: 'morjim-ashwem',
    name: 'Morjim & Ashwem',
    slug: 'car-rental-morjim-ashwem-goa',
    region: 'North Goa',
    shortTag: 'Olive Ridley Turtle Coast & Chic Beach Clubs',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    description: 'Morjim and Ashwem are celebrated for their wide, tranquil beaches, Olive Ridley turtle nesting zones, Russian cafes, and upscale seaside beach lounges like La Plage and Marbela Beach. A rental car is essential for exploring the quiet northern coastline.',
    highlights: [
      'Direct delivery to luxury beachfront resorts and boutique villas in Ashwem and Morjim',
      'Short 30-minute drive from Mopa International Airport (GOX)',
      'Scenic coastal drive along Chapora River backwaters and Mandrem beach',
      'Spacious SUVs and convertibles for peaceful coastal getaways'
    ],
    travelTips: [
      'Morjim beach has designated parking areas near the turtle nesting sanctuary—strictly avoid driving on the sand.'
    ],
    popularDestinations: [
      'Morjim Beach & Turtle Nesting Point',
      'Ashwem Beach & Sunset Promenade',
      'Chapora River Bird Watching Deck',
      'Mandrem Quiet Sands (4 km)'
    ],
    distanceToAirports: {
      dabolim: '52 km (~75 mins)',
      mopa: '28 km (~35 mins)'
    },
    recommendedCars: ['mahindra-thar-automatic', 'maruti-suzuki-brezza-manual', 'maruti-suzuki-baleno-automatic'],
    faqs: [
      {
        question: 'Is Morjim closer to Mopa Airport or Dabolim Airport?',
        answer: 'Morjim is only 28 km (~35 mins) from Mopa Airport (GOX), making Mopa the fastest arrival hub.'
      }
    ]
  },
  {
    id: 'vasco',
    name: 'Vasco da Gama (City & Station)',
    slug: 'car-rental-vasco-goa',
    region: 'South Goa',
    shortTag: 'Port Town & Main Railway Terminus',
    heroImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    description: 'Vasco da Gama is South Goa’s major port city and railway terminus, situated just 4 km from Dabolim International Airport. Ideal for arriving train passengers at Vasco Railway Station or travellers staying near Bogmalo and Baina beaches.',
    highlights: [
      'Direct vehicle handover at Vasco da Gama Railway Station exit',
      'Just 5 minutes away from Dabolim Airport and Naval Aviation Museum',
      'Immediate access to scenic coastal spots like Bogmalo, Hollant, and Hansa beaches',
      'Quick transit to South Goa’s pristine white sand coastlines'
    ],
    travelTips: [
      'Great starting base for exploring South Goa forts like Mormugao Harbour and Cabo de Rama.',
      'Vasco has several 24-hour petrol pumps and wide multi-lane highways.'
    ],
    popularDestinations: [
      'Vasco da Gama Railway Station',
      'Bogmalo Beach & Water Sports Point',
      'Naval Aviation Museum',
      'Japanese Garden & Mormugao Fort'
    ],
    distanceToAirports: {
      dabolim: '4 km (~8 mins)',
      mopa: '58 km (~75 mins)'
    },
    recommendedCars: ['maruti-suzuki-baleno-automatic', 'maruti-suzuki-ertiga', 'toyota-innova-crysta-automatic'],
    faqs: [
      {
        question: 'Can I get a self drive car at Vasco da Gama Railway Station?',
        answer: 'Yes, AA Car Rental arranges prompt station delivery directly outside Vasco da Gama Railway Station.'
      }
    ]
  },
  {
    id: 'vadem',
    name: 'Vadem (Vasco)',
    slug: 'car-rental-vadem-vasco-goa',
    region: 'South Goa',
    shortTag: 'Vasco Central Hub & Lake Area',
    heroImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    description: 'Vadem is a bustling central residential and commercial hub of Vasco da Gama, situated beside Vadem Lake and connecting Vasco town with Dabolim, Chicalim, and Mormugao Port. We offer fast doorstep car delivery to residents, naval personnel, and visitors in Vadem.',
    highlights: [
      'Doorstep delivery to all apartments, hotels, and residential colonies in Vadem',
      'Located just 3 km from Dabolim Airport and 2 km from Vasco Railway Station',
      'Immediate access to Chicalim bypass, Bogmalo beach road, and Mormugao harbour',
      'Special discounted rates for local long-term and weekly car rentals'
    ],
    travelTips: [
      'The Vadem-Chicalim road offers an easy shortcut to Airport Road avoiding town traffic.'
    ],
    popularDestinations: [
      'Vadem Lake & Park',
      'Baina Beach Sea Promenade (2 km)',
      'Chicalim Joggers Park & Church (2 km)',
      'Bogmalo Coastal Road (4 km)'
    ],
    distanceToAirports: {
      dabolim: '3 km (~6 mins)',
      mopa: '57 km (~70 mins)'
    },
    recommendedCars: ['maruti-suzuki-baleno-manual', 'maruti-suzuki-baleno-automatic', 'maruti-suzuki-brezza-manual'],
    faqs: [
      {
        question: 'Can I get a car delivered to my house or apartment in Vadem, Vasco?',
        answer: 'Yes, we provide instant 10-minute doorstep vehicle handover anywhere in Vadem.'
      }
    ]
  },
  {
    id: 'mes-college',
    name: 'MES College / Tata House / Arora Di Goa',
    slug: 'car-rental-mes-college-dabolim-goa',
    region: 'South Goa',
    shortTag: 'Zuarinagar & Dabolim Educational / Residential Hub',
    heroImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    description: 'The MES College, Tata House, and Arora Di Goa area in Zuarinagar / Dabolim is a prominent residential and educational corridor on the highway, located less than 2 km from Dabolim Airport and our main fleet centre. We provide ultra-fast car delivery right at Tata House, Arora Di Goa, and MES College junction.',
    highlights: [
      'Handover within 5 minutes at Tata House, Arora Di Goa, and MES College gate',
      'Extremely close to Dabolim Airport and Zuari Agro Chemicals corridor',
      'Convenient for students, visiting parents, BITS Pilani guests, and local residents',
      'Zero delivery charge for nearby neighborhood handovers'
    ],
    travelTips: [
      'The MES College flyover connects straight onto the 4-lane highway towards Panjim or Margao.'
    ],
    popularDestinations: [
      'MES Higher Secondary & Degree College',
      'Tata Housing & Arora Di Goa Complex',
      'BITS Pilani K.K. Birla Goa Campus (3 km)',
      'Dabolim Airport Terminal (2 km)'
    ],
    distanceToAirports: {
      dabolim: '2 km (~4 mins)',
      mopa: '55 km (~68 mins)'
    },
    recommendedCars: ['maruti-suzuki-baleno-automatic', 'maruti-suzuki-baleno-manual', 'maruti-suzuki-brezza-manual'],
    faqs: [
      {
        question: 'Can you deliver the car to Tata House or Arora Di Goa in MES area?',
        answer: 'Yes, since our office is on Airport Road right next door, we can deliver the vehicle to Tata House or Arora Di Goa within 5 minutes.'
      }
    ]
  },
  {
    id: 'queenie-nagar',
    name: 'Queenie Nagar (Sancoale)',
    slug: 'car-rental-queenie-nagar-goa',
    region: 'South Goa',
    shortTag: 'Sancoale & Velsao Highway Gateway',
    heroImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    description: 'Queenie Nagar in Sancoale is an established residential township situated along the central highway connecting Dabolim Airport with Velsao, Cortalim, and South Goa coastal villages. We offer prompt vehicle delivery right to Queenie Nagar gates and nearby Upasnagar.',
    highlights: [
      'Prompt doorstep delivery at Queenie Nagar, Upasnagar, and Zuari Nagar colonies',
      'Direct shortcut access to Velsao, Arossim, and Cansaulim beaches',
      'Easy link to Cortalim junction for quick travel to North Goa or Margao',
      'Full fleet of sanitised automatic hatchbacks and family MPVs'
    ],
    travelTips: [
      'From Queenie Nagar, taking the coastal route through Velsao leads to South Goa beaches with minimal traffic.'
    ],
    popularDestinations: [
      'Queenie Nagar & Upasnagar',
      'St. Joseph Vaz Sanctuary, Sancoale',
      'Velsao Beach & Heritage Chapel (4 km)',
      'San Jacinto Island (3 km)'
    ],
    distanceToAirports: {
      dabolim: '4 km (~7 mins)',
      mopa: '54 km (~65 mins)'
    },
    recommendedCars: ['maruti-suzuki-baleno-automatic', 'maruti-suzuki-baleno-manual', 'toyota-innova-crysta-7-seater'],
    faqs: [
      {
        question: 'Is free delivery available at Queenie Nagar?',
        answer: 'Yes, we provide swift local vehicle delivery to Queenie Nagar and Sancoale upon advance WhatsApp confirmation.'
      }
    ]
  },
  {
    id: 'sancoale',
    name: 'Dabolim Office / Chicalim (Airport Rd)',
    slug: 'car-rental-sancoale-goa',
    region: 'South Goa',
    shortTag: 'AA Car Rental Head Office & Fleet Hub',
    heroImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    description: 'Our primary headquarters is located at Shop 32, Anand Tower, 2, Airport Rd, Chicalim, Dabolim, Goa 403802. Centrally placed on the NH366 / NH566 corridor connecting Dabolim Airport, Vasco, Margao, and Panjim, you can easily pick up or drop off your rental car here with zero delay.',
    highlights: [
      'Official head office and primary fleet dispatch centre for AA Car Rental',
      'Instant car inspection, document verification, and keys handover',
      'Fastest response time for nearby airport, railway, and hotel deliveries',
      'Zero delivery surcharge for office pickups'
    ],
    travelTips: [
      'Located conveniently on Airport Road near Anand Tower 2 in Chicalim.',
      'Direct highway route towards both North Goa via Cortalim/Zuari Bridge and South Goa via Velsao/Cansaulim.'
    ],
    popularDestinations: [
      'Dabolim Airport Terminal (1.5 km)',
      'San Jacinto Island & Lighthouse',
      'Chicalim Joggers Park',
      'BITS Pilani Goa Campus (4 km)'
    ],
    distanceToAirports: {
      dabolim: '1.5 km (~3 mins)',
      mopa: '54 km (~65 mins)'
    },
    recommendedCars: ['maruti-suzuki-baleno-automatic', 'toyota-innova-crysta-7-seater', 'maruti-suzuki-brezza-manual'],
    faqs: [
      {
        question: 'Can I visit the Dabolim office directly to book a car?',
        answer: 'Yes, you can visit our office at Shop 32, Anand Tower, 2, Airport Rd, Chicalim, Dabolim, Goa 403802, or message us on WhatsApp (+91 97644 23317) for instant vehicle reservation.'
      }
    ]
  },
  {
    id: 'margao',
    name: 'Madgaon Railway Station (MAO)',
    slug: 'car-rental-margao-goa',
    region: 'South Goa',
    shortTag: 'South Goa Main Railway Junction',
    heroImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    description: 'Madgaon Junction (MAO) in Margao is South Goa’s primary railway terminal for incoming Rajdhani, Vande Bharat, Konkan Kanya, and Netravati express trains. Our team delivers your rental car right to the railway station parking outside Platform 1 or Platform 4.',
    highlights: [
      'Direct car handover at Madgaon Junction (MAO) Railway Station exit',
      'Gateway to Colva, Benaulim, Varca, Cavelossim, and Agonda resorts',
      'Excellent fuel stations, supermarkets, and local Goan dining options',
      'Large choice of 7-seaters and family SUVs for vacationing groups'
    ],
    travelTips: [
      'Madgaon train station has two exits (Platform 1 and Platform 4); coordinate with our team on WhatsApp before train arrival for seamless handover.',
      'Explore the heritage mansions of Chandor and Lutolim just 15 minutes east of Margao.'
    ],
    popularDestinations: [
      'Madgaon Junction Railway Station',
      'Holy Spirit Church & Heritage Square',
      'Margao Municipal Garden & Longuinhos',
      'Colva & Benaulim Beach Roads (5-7 km)'
    ],
    distanceToAirports: {
      dabolim: '24 km (~35 mins)',
      mopa: '64 km (~80 mins)'
    },
    recommendedCars: ['toyota-innova-crysta-7-seater', 'maruti-suzuki-ertiga', 'toyota-innova-crysta-automatic'],
    faqs: [
      {
        question: 'Do you deliver cars at Madgaon Railway Station?',
        answer: 'Yes! We coordinate directly outside Madgaon Junction for incoming train passengers.'
      }
    ]
  },
  {
    id: 'madgaon-bus-stand',
    name: 'Madgaon Bus Stand (KTC Margao)',
    slug: 'car-rental-madgaon-bus-stand-goa',
    region: 'South Goa',
    shortTag: 'South Goa Interstate KTC Bus Terminal',
    heroImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    description: 'Margao KTC Bus Stand is the largest bus hub in South Goa, receiving private luxury Volvo and sleeper buses from Bangalore, Mangalore, Belgaum, and Pune. We offer fast vehicle handover directly at the Margao Bus Stand concourse so you can transition directly into your self-drive road trip.',
    highlights: [
      'Meet-and-greet delivery right at Margao KTC Bus Stand entrance',
      'Fastest way to proceed to South Goa luxury resorts in Cavelossim, Benaulim, and Palolem',
      'Clean, fully air-conditioned automatics and family cars ready upon bus arrival',
      'Transparent documentation with zero delays'
    ],
    travelTips: [
      'The KTC bus stand is situated on the Margao western bypass, allowing quick highway exits towards both North and South Goa.'
    ],
    popularDestinations: [
      'Margao KTC Bus Concourse & Margao Market',
      'Colva Beach (6 km)',
      'Benaulim & Varca Coastal Belt (8 km)',
      'Quepem Heritage Zone (14 km)'
    ],
    distanceToAirports: {
      dabolim: '23 km (~32 mins)',
      mopa: '65 km (~80 mins)'
    },
    recommendedCars: ['maruti-suzuki-baleno-automatic', 'maruti-suzuki-ertiga', 'toyota-innova-crysta-7-seater'],
    faqs: [
      {
        question: 'Can you deliver the car when my overnight bus reaches Margao KTC?',
        answer: 'Yes! We deliver cars at Margao KTC Bus Stand for early morning and evening bus arrivals.'
      }
    ]
  },
  {
    id: 'colva',
    name: 'Colva',
    slug: 'car-rental-colva-goa',
    region: 'South Goa',
    shortTag: 'Pristine White Sands & Sunset Point',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    description: 'Colva Beach is famous for its 25-kilometer uninterrupted stretch of powdery white sand, coconut palm groves, and vibrant seaside shacks. Renting a car in Colva gives you effortless freedom to explore Benaulim, Betalbatim, and Majorda with complete privacy.',
    highlights: [
      'Convenient vehicle delivery to luxury resorts and villas along Colva coastline',
      'Scenic, wide village roads with picturesque Portuguese villas and churches',
      'Ample municipal car parking right beside the Colva beach entrance',
      'Close to Martin’s Corner, Fisherman’s Wharf, and heritage culinary hotspots'
    ],
    travelTips: [
      'Sunset at Colva and Betalbatim (Sunset Beach) is spectacular; make sure your car has clean headlights for scenic evening drives.',
      'Great starting point for coastal hops to Cabo de Rama Fort.'
    ],
    popularDestinations: [
      'Colva Beach & Children’s Park',
      'Our Lady of Mercy Church',
      'Betalbatim Sunset Beach & Martin’s Corner',
      'Benaulim Watersports Beach'
    ],
    distanceToAirports: {
      dabolim: '21 km (~30 mins)',
      mopa: '62 km (~75 mins)'
    },
    recommendedCars: ['maruti-suzuki-baleno-automatic', 'maruti-suzuki-brezza-manual', 'maruti-suzuki-baleno-manual'],
    faqs: [
      {
        question: 'Can I rent a car in Colva and return it at Dabolim or Mopa Airport?',
        answer: 'Yes, AA Car Rental supports flexible pickup and drop-off points across Goa upon prior WhatsApp confirmation.'
      }
    ]
  },
  {
    id: 'benaulim',
    name: 'Benaulim & Majorda',
    slug: 'car-rental-benaulim-majorda-goa',
    region: 'South Goa',
    shortTag: 'Serene Beaches, Luxury Resorts & Seafood',
    heroImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    description: 'Benaulim, Majorda, and Varca are famous for their tranquil beaches, luxury five-star resorts (Taj Exotica, Alila Diwa, The Leela), and iconic seafood taverns. Having a self-drive car allows you to explore South Goa’s relaxed coastal charm at your own pace.',
    highlights: [
      'Delivery to all luxury resorts along Benaulim, Majorda, Betalbatim, and Varca',
      'Short 25-minute drive from Dabolim Airport via NH566',
      'Wide roads and peaceful village lanes perfect for relaxed driving',
      'Premium automatics, Innova Crysta, and Brezza SUVs available'
    ],
    travelTips: [
      'Visit Cavellosim and Mobor at the southern end of the beach for river cruises and dolphin spotting.'
    ],
    popularDestinations: [
      'Benaulim Beach & Watersports',
      'Majorda Beach & Martin’s Corner',
      'Varca & Cavelossim Beaches',
      'Cabo de Rama Fort (32 km)'
    ],
    distanceToAirports: {
      dabolim: '22 km (~30 mins)',
      mopa: '64 km (~78 mins)'
    },
    recommendedCars: ['toyota-innova-crysta-7-seater', 'toyota-innova-crysta-automatic', 'maruti-suzuki-baleno-automatic'],
    faqs: [
      {
        question: 'Do you deliver rental cars to resorts in Benaulim and Majorda?',
        answer: 'Yes! We deliver directly to Taj Exotica, Alila Diwa, ITC Grand Goa, and all villas across Benaulim, Majorda, and Varca.'
      }
    ]
  },
  {
    id: 'palolem',
    name: 'Palolem & Canacona',
    slug: 'car-rental-palolem-goa',
    region: 'South Goa',
    shortTag: 'Crescent Beach & Secluded South Paradise',
    heroImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    description: 'Palolem Beach in Canacona is celebrated for its calm crescent bay, colourful wooden beach huts, dolphin trips, and serene tropical backdrop. Having a rental car is essential for exploring South Goa’s hidden gems like Butterfly Beach, Cola Beach Lagoon, and Cabo de Rama.',
    highlights: [
      'Essential for exploring secluded southern spots (Cola Lagoon, Agonda, Galgibaga, Patnem)',
      'Scenic drive along the NH66 ghat section featuring lush Western Ghats vistas',
      'SUVs and high-ground-clearance cars available for rough lagoon trails',
      'Peace of mind for early morning airport departure runs'
    ],
    travelTips: [
      'The road from Margao to Palolem involves scenic highway curves—drive steadily and enjoy the greenery.',
      'To reach Cola Beach, a car with decent ground clearance (like Brezza or Thar) is recommended for the off-road access trail.'
    ],
    popularDestinations: [
      'Palolem Beach & Monkey Island',
      'Agonda Beach & Turtle Sanctuary',
      'Cola Beach Fresh Water Lagoon',
      'Cabo de Rama Fort & Cliff View',
      'Galgibaga Turtle Nesting Beach'
    ],
    distanceToAirports: {
      dabolim: '60 km (~80 mins via NH66)',
      mopa: '98 km (~2 hrs 15 mins)'
    },
    recommendedCars: ['mahindra-thar-automatic', 'maruti-suzuki-brezza-manual', 'toyota-innova-crysta-7-seater'],
    faqs: [
      {
        question: 'Is it recommended to drive down to Palolem from North Goa?',
        answer: 'Absolutely! The NH66 highway is well-paved, and having your own rental car lets you stop at spice plantations, Cabo de Rama Fort, and scenic viewpoints.'
      }
    ]
  }
];

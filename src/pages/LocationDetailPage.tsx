import React, { useState } from 'react';
import { LocationData } from '../types';
import { LOCATIONS } from '../data/locations';
import { VEHICLES } from '../data/cars';
import { useRouter } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CarCard } from '../components/CarCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { SEOHead } from '../components/SEOHead';
import { getFAQSchema } from '../utils/schema';
import { BUSINESS_INFO, createLocationWhatsApp, createCustomWhatsAppLink } from '../utils/whatsapp';
import {
  MapPin,
  Compass,
  Plane,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Phone,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface LocationDetailPageProps {
  slug: string;
}

export function LocationDetailPage({ slug }: LocationDetailPageProps) {
  const { navigate } = useRouter();
  const location = LOCATIONS.find((l) => l.slug === slug);

  if (!location) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-center">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm max-w-md">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Location Not Found</h2>
          <p className="text-xs text-slate-600 mb-6">
            Explore our other service locations across Goa.
          </p>
          <button
            onClick={() => navigate('/locations')}
            className="px-6 py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700"
          >
            View All Locations
          </button>
        </div>
      </div>
    );
  }

  const recommendedCars = VEHICLES.filter((v) =>
    location.recommendedCars.includes(v.slug)
  ).slice(0, 3);

  const locationFaqs = location.faqs.map((f, i) => ({
    id: `loc-faq-${i}`,
    question: f.question,
    answer: f.answer,
    category: 'General' as const,
  }));

  const waLink = createLocationWhatsApp(location.name);

  return (
    <div id="location-detail-page-view" className="min-h-screen bg-slate-50/50 py-8">
      <SEOHead
        title={`Car Rental in ${location.name}, Goa | Self Drive Cars | AA Car Rental`}
        description={`Rent a self-drive car in ${location.name}, Goa. Fast doorstep, resort & airport delivery. Automatic hatchbacks, Thar 4x4, SUVs & 7-seater cars from ₹1,200/day. WhatsApp booking to +91 97644 23317.`}
        keywords={`car rental in ${location.name.toLowerCase()} goa, self drive car ${location.name.toLowerCase()}, rent car ${location.name.toLowerCase()} goa, ${location.name.toLowerCase()} car hire, self drive cars ${location.region.toLowerCase()}`}
        canonicalUrl={`/${location.slug}`}
        ogImage={location.heroImage}
        schema={getFAQSchema(locationFaqs)}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: 'Locations', url: '/locations' },
            { name: location.name, url: `/${location.slug}` },
          ]}
        />

        {/* Hero Section for Location */}
        <div className="my-6 relative rounded-3xl overflow-hidden bg-slate-900 text-white border border-slate-800 shadow-lg">
          <div className="absolute inset-0 z-0 opacity-40">
            <img
              src={location.heroImage}
              alt={`Car rental in ${location.name}, Goa`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent z-10"></div>

          <div className="relative z-20 p-6 sm:p-10 lg:p-12 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold mb-3 uppercase tracking-wider">
              <span>{location.region}</span>
              <span>•</span>
              <span>{location.shortTag}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Self Drive Car Rental in {location.name}, Goa
            </h1>

            <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {location.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                id={`loc-hero-wa-btn-${location.id}`}
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-xs sm:text-sm shadow transition-all"
              >
                <MessageSquare className="w-4 h-4 fill-slate-950" />
                <span>Book Car in {location.name}</span>
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2-Column Content: Highlights, Distance, Tips */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Main Info (2 cols) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Highlights */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Rental Highlights in {location.name}</span>
              </h2>

              <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                {location.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Local Driving & Parking Tips */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                <Compass className="w-4 h-4 text-emerald-600" />
                <span>Driving & Parking Advice for {location.name}</span>
              </h2>

              <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                {location.travelTips.map((t, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-2"></span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Attractions Nearby */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900 mb-3">
                Key Places to Visit Near {location.name} by Car
              </h2>
              <div className="flex flex-wrap gap-2">
                {location.popularDestinations.map((dest, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800"
                  >
                    📍 {dest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar: Airport Distance & Fast Enquiry (1 col) */}
          <div className="space-y-6">
            {/* Airport Distances Box */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Plane className="w-4 h-4 text-emerald-600" />
                <span>Airport Connectivity</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="font-bold text-slate-900 block mb-0.5">Dabolim Airport (GOI)</span>
                  <span className="text-slate-600">{location.distanceToAirports.dabolim}</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="font-bold text-slate-900 block mb-0.5">Mopa Airport (GOX)</span>
                  <span className="text-slate-600">{location.distanceToAirports.mopa}</span>
                </div>
              </div>
            </div>

            {/* Fast WhatsApp Box */}
            <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-6 space-y-3">
              <h3 className="text-sm font-black text-emerald-950">
                Need a Car in {location.name}?
              </h3>
              <p className="text-xs text-emerald-900 leading-relaxed">
                We deliver clean self-drive cars to hotels, villas, and pickup points in {location.name}.
              </p>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs"
              >
                <MessageSquare className="w-4 h-4 fill-emerald-100" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Recommended Cars for this Location */}
        {recommendedCars.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block">
                  Recommended Vehicles
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Top Rental Cars for Driving in {location.name}
                </h3>
              </div>
              <button
                onClick={() => navigate('/cars')}
                className="text-xs font-bold text-emerald-700 hover:underline"
              >
                View Full Fleet &rarr;
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedCars.map((car) => (
                <CarCard key={car.id} vehicle={car} />
              ))}
            </div>
          </div>
        )}

        {/* Location FAQs */}
        {locationFaqs.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 mb-12">
            <FAQAccordion items={locationFaqs} title={`FAQs for Car Rental in ${location.name}`} />
          </div>
        )}
      </div>
    </div>
  );
}

export function LocationsHubPage() {
  const { navigate } = useRouter();
  const [activeTab, setActiveTab] = useState<'All' | 'Airports' | 'Vasco & Central' | 'North Goa' | 'South Goa'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLocations = LOCATIONS.filter((l) => {
    const matchesSearch = l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.shortTag.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    if (activeTab === 'Airports') return l.region === 'Airport';
    if (activeTab === 'North Goa') return l.region === 'North Goa';
    if (activeTab === 'South Goa') return l.region === 'South Goa' && !['vadem', 'mes-college', 'queenie-nagar', 'sancoale', 'vasco'].includes(l.id);
    if (activeTab === 'Vasco & Central') return ['vadem', 'mes-college', 'queenie-nagar', 'sancoale', 'vasco'].includes(l.id);
    return true;
  });

  return (
    <div id="locations-hub-page-view" className="min-h-screen bg-slate-50/50 py-8">
      <SEOHead
        title="Goa Car Rental Locations | Airport, Vasco, North & South Goa Delivery | AA Car Rental"
        description="Self-drive car rental pickup & delivery locations across Goa: Dabolim Airport (GOI), Mopa Airport (GOX), Vadem, Tata House MES, Arora Di Goa, Queenie Nagar, Madgaon & Vasco Railway Stations, Panjim & Madgaon Bus Stands, Calangute, Baga, Candolim, Anjuna, Vagator, Colva & Palolem."
        keywords="goa car rental locations, dabolim airport car rental, mopa airport self drive, vadem vasco car hire, mes college dabolim car rental, queenie nagar sancoale, madgaon bus stand, panjim bus stand, calangute, baga, anjuna, vagator"
        canonicalUrl="/locations"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Service Locations', url: '/locations' }]} />

        <div className="my-6">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
            Doorstep, Airport & Station Delivery
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Goa Car Rental Pick-Up & Delivery Locations
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            AA Car Rental provides fast, on-time self-drive car delivery and pickup at both Goa airports, major railway stations, interstate bus stands, and popular beach destinations across North & South Goa.
          </p>
        </div>

        {/* Filter Tabs & Search Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {(['All', 'Airports', 'Vasco & Central', 'North Goa', 'South Goa'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="w-full md:w-72">
            <input
              type="text"
              placeholder="Search location (e.g. Airport, Vadem, Calangute)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredLocations.map((loc) => (
            <div
              key={loc.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between group"
            >
              <div>
                <div className="aspect-[16/9] overflow-hidden bg-slate-100 relative">
                  <img
                    src={loc.heroImage}
                    alt={`Car rental in ${loc.name}, Goa`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-950/80 text-emerald-400 backdrop-blur-sm">
                      {loc.region}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <span className="text-xs font-bold text-emerald-700 block mb-1">
                    {loc.shortTag}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {loc.name}
                  </h2>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                    {loc.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => navigate(`/${loc.slug}`)}
                  className="text-xs font-bold text-slate-800 hover:text-emerald-700 flex items-center gap-1"
                >
                  <span>View Location Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={createLocationWhatsApp(loc.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Enquire</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredLocations.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 mb-12">
            <p className="text-sm text-slate-600 font-semibold">
              No locations found matching &quot;{searchQuery}&quot;.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveTab('All');
              }}
              className="mt-3 px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700"
            >
              Clear Search Filter
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Vehicle } from '../types';
import { VEHICLES } from '../data/cars';
import { FAQS } from '../data/faqs';
import { useRouter } from '../context/RouterContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CarCard } from '../components/CarCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { SEOHead } from '../components/SEOHead';
import { getVehicleSchema } from '../utils/schema';
import { BUSINESS_INFO, createWhatsAppBooking, createVehicleQuickWhatsApp } from '../utils/whatsapp';
import { getAssetUrl, getCarFallbackSvg } from '../utils/assets';
import {
  Fuel,
  Users,
  Shield,
  Cog,
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  Luggage,
  Sparkles,
  MessageSquare,
  Phone,
  FileCheck,
  ShieldAlert,
  ArrowRight,
} from 'lucide-react';

interface CarDetailPageProps {
  slug: string;
}

export function CarDetailPage({ slug }: CarDetailPageProps) {
  const { navigate } = useRouter();
  const vehicle = VEHICLES.find((v) => v.slug === slug);

  const today = new Date().toISOString().split('T')[0];
  const defaultDrop = new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [pickupLocation, setPickupLocation] = useState('Dabolim Airport (GOI)');
  const [pickupDate, setPickupDate] = useState(today);
  const [dropoffLocation, setDropoffLocation] = useState('Dabolim Airport (GOI)');
  const [dropoffDate, setDropoffDate] = useState(defaultDrop);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-center">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm max-w-md">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Vehicle Not Found</h2>
          <p className="text-xs text-slate-600 mb-6">
            The vehicle you are looking for might have been updated or moved.
          </p>
          <button
            onClick={() => navigate('/cars')}
            className="px-6 py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700"
          >
            Browse All Available Cars
          </button>
        </div>
      </div>
    );
  }

  // Calculate approximate duration in days
  const startMs = new Date(pickupDate).getTime();
  const endMs = new Date(dropoffDate).getTime();
  const durationDays = Math.max(1, Math.round((endMs - startMs) / (1000 * 60 * 60 * 24)) || 1);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const targetUrl = createWhatsAppBooking({
      vehicleName: vehicle.name,
      pickupLocation,
      pickupDate,
      dropoffLocation,
      dropoffDate,
      numberOfDays: durationDays,
      customerName: customerName.trim() || undefined,
      customerPhone: customerPhone.trim() || undefined,
      specialRequests: specialRequests.trim() || undefined,
    });

    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  const relatedCars = VEHICLES.filter((v) => v.id !== vehicle.id && (v.category === vehicle.category || v.transmission === vehicle.transmission)).slice(0, 3);

  const vehicleFaqs = [
    {
      id: 'car-faq-1',
      question: `Is the ${vehicle.name} suitable for long drives in Goa?`,
      answer: `Yes, the ${vehicle.name} is fully maintained, features strong air conditioning, and offers comfortable seating for both coastal hopping and highway drives.`,
      category: 'General' as const,
    },
    {
      id: 'car-faq-2',
      question: `What is the security deposit for ${vehicle.name}?`,
      answer: `The refundable security deposit for ${vehicle.name} is ${vehicle.deposit}. It is returned immediately upon vehicle handover in satisfactory condition.`,
      category: 'Booking & Payments' as const,
    },
    {
      id: 'car-faq-3',
      question: `Can I get this car delivered to Goa Airport (Mopa or Dabolim)?`,
      answer: `Yes! AA Car Rental delivers the ${vehicle.name} directly to Mopa Airport (GOX), Dabolim Airport (GOI), Madgaon Station, or your hotel upon WhatsApp confirmation.`,
      category: 'Pick-up & Drop-off' as const,
    },
  ];

  return (
    <div id="car-detail-page-view" className="min-h-screen bg-slate-50/50 py-8">
      <SEOHead
        title={`${vehicle.name} Self Drive Rental in Goa | ₹${vehicle.pricePerDay.toLocaleString('en-IN')}/day | AA Car Rental`}
        description={`Rent ${vehicle.name} self-drive in Goa from ₹${vehicle.pricePerDay.toLocaleString('en-IN')}/day. ${vehicle.transmission} transmission, ${vehicle.fuel}, ${vehicle.seats} seats. Sanitized, full AC, doorstep & airport delivery in Goa.`}
        keywords={`${vehicle.name.toLowerCase()} rental goa, rent ${vehicle.name.toLowerCase()} goa, self drive ${vehicle.name.toLowerCase()} in goa, ${vehicle.category.toLowerCase()} car hire goa, ${vehicle.transmission.toLowerCase()} car rental goa`}
        canonicalUrl={`/cars/${vehicle.slug}`}
        ogImage={vehicle.images[0]}
        schema={getVehicleSchema(vehicle)}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: 'Fleet', url: '/cars' },
            { name: vehicle.name, url: `/cars/${vehicle.slug}` },
          ]}
        />

        {/* Top Header Banner */}
        <div className="my-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                {vehicle.category}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold">
                {vehicle.transmission}
              </span>
              {vehicle.badge && (
                <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold hidden sm:inline">
                  {vehicle.badge}
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {vehicle.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Self Drive Car Rental in Goa • Instant WhatsApp Reservation
            </p>
          </div>

          {/* Pricing Highlight */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between md:flex-col md:items-end gap-1">
            <span className="text-xs text-slate-500 font-semibold">Starting Rental Rate</span>
            <div className="text-right">
              <span className="text-2xl sm:text-3xl font-black text-slate-950">
                ₹{vehicle.pricePerDay.toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-bold text-slate-500"> / day</span>
            </div>
          </div>
        </div>

        {/* 2-Column Main Layout: Gallery/Specs on Left, Booking Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Left Column: Gallery & Details (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Image Gallery */}
            <div className="bg-white rounded-2xl border border-slate-200 p-3 shadow-xs space-y-3">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-gradient-to-b from-slate-50 via-slate-100/70 to-slate-100 flex items-center justify-center p-4">
                <img
                  src={getAssetUrl(vehicle.images[activeImageIndex] || vehicle.images[0]) || getCarFallbackSvg(vehicle.name, vehicle.category)}
                  alt={`${vehicle.name} self drive car rental in Goa`}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget;
                    const primaryFallback = vehicle.images[0] ? getAssetUrl(vehicle.images[0]) : '';
                    if (primaryFallback && target.src !== primaryFallback) {
                      target.src = primaryFallback;
                    } else {
                      target.src = getCarFallbackSvg(vehicle.name, vehicle.category);
                    }
                  }}
                  className="w-full h-full object-contain drop-shadow-md transition-all duration-300"
                />
              </div>

              {/* Thumbnail row */}
              {vehicle.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {vehicle.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative aspect-[16/10] w-24 rounded-lg overflow-hidden border-2 transition-all p-1 bg-slate-50 flex items-center justify-center ${
                        activeImageIndex === idx
                          ? 'border-emerald-600 scale-95 shadow-sm bg-white'
                          : 'border-slate-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={getAssetUrl(img) || getCarFallbackSvg(vehicle.name, vehicle.category)}
                        alt={`${vehicle.name} photo ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src = getCarFallbackSvg(vehicle.name, vehicle.category);
                        }}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Specs Grid */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">
                Vehicle Specifications
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-500 block text-[11px] mb-1">Transmission</span>
                  <div className="flex items-center gap-1.5 font-bold text-slate-800">
                    <Cog className="w-4 h-4 text-emerald-600" />
                    <span>{vehicle.transmission}</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-500 block text-[11px] mb-1">Fuel Type</span>
                  <div className="flex items-center gap-1.5 font-bold text-slate-800">
                    <Fuel className="w-4 h-4 text-emerald-600" />
                    <span>{vehicle.fuel}</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-500 block text-[11px] mb-1">Seating Capacity</span>
                  <div className="flex items-center gap-1.5 font-bold text-slate-800">
                    <Users className="w-4 h-4 text-emerald-600" />
                    <span>{vehicle.seats} Adults</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-500 block text-[11px] mb-1">Airbags & Safety</span>
                  <div className="flex items-center gap-1.5 font-bold text-slate-800">
                    <Shield className="w-4 h-4 text-emerald-600" />
                    <span>{vehicle.airbags} Airbags</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-500 block text-[11px] mb-1">Luggage Space</span>
                  <div className="flex items-center gap-1.5 font-bold text-slate-800">
                    <Luggage className="w-4 h-4 text-emerald-600" />
                    <span className="truncate">{vehicle.luggage}</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-500 block text-[11px] mb-1">Fuel Economy</span>
                  <div className="flex items-center gap-1.5 font-bold text-slate-800">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>{vehicle.mileage}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Vehicle Description & Highlights */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-2">About {vehicle.name}</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {vehicle.description}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-3">Rental Highlights</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                  {vehicle.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-3">Vehicle Features & Equipment</h3>
                <div className="flex flex-wrap gap-2">
                  {vehicle.features.map((f, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Deposit Notice */}
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1">
                <span className="font-bold block">Security Deposit Policy</span>
                <p className="text-emerald-900">{vehicle.deposit}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form (5 cols) */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 bg-white rounded-2xl border border-slate-200/90 p-6 shadow-lg space-y-5">
              <div className="pb-3 border-b border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block">
                  Reserve This Car
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">
                  WhatsApp Booking Enquiry
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Fill in your dates for an instant quote from our Goa team.
                </p>
              </div>

              <form onSubmit={handleBookingSubmit} className="space-y-3.5">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Pick-up Location</label>
                  <select
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <optgroup label="Airports">
                      <option value="Dabolim Airport (GOI)">Dabolim Airport (GOI)</option>
                      <option value="Mopa Airport (GOX)">Mopa Airport (GOX)</option>
                    </optgroup>
                    <optgroup label="Local Vasco & Dabolim Hubs">
                      <option value="Dabolim (AA Car Rental Office - Airport Rd)">Dabolim Head Office (Airport Rd)</option>
                      <option value="Vadem (Vasco da Gama)">Vadem (Vasco da Gama)</option>
                      <option value="Tata House MES (Zuarinagar)">Tata House MES</option>
                      <option value="Arora Di Goa MES (Dabolim)">Arora Di Goa MES</option>
                      <option value="Queenie Nagar (Sancoale)">Queenie Nagar (Sancoale)</option>
                      <option value="Vasco da Gama Station">Vasco Railway Station</option>
                      <option value="Bogmalo Beach / Chicalim">Bogmalo Beach</option>
                      <option value="BITS Pilani Goa Campus">BITS Pilani Goa Campus</option>
                    </optgroup>
                    <optgroup label="Railway & Bus Terminals">
                      <option value="Margao / Madgaon Station">Madgaon Railway Station (MAO)</option>
                      <option value="Madgaon KTC Bus Stand">Madgaon Bus Stand</option>
                      <option value="Panjim KTC Bus Stand">Panjim Bus Stand</option>
                      <option value="Thivim Railway Station">Thivim Railway Station</option>
                    </optgroup>
                    <optgroup label="North Goa Beach & Town Hubs">
                      <option value="Calangute Beach / Hotel">Calangute</option>
                      <option value="Candolim">Candolim</option>
                      <option value="Baga Beach / Hotel">Baga</option>
                      <option value="Anjuna Beach">Anjuna</option>
                      <option value="Vagator Beach">Vagator</option>
                      <option value="Panjim City">Panjim (Panaji)</option>
                      <option value="Porvorim / Mall de Goa">Porvorim</option>
                      <option value="Morjim Beach">Morjim & Ashwem</option>
                      <option value="Arambol Beach">Arambol</option>
                    </optgroup>
                    <optgroup label="South Goa Beach Hubs">
                      <option value="Colva Beach / Hotel">Colva</option>
                      <option value="Benaulim / Majorda">Benaulim & Majorda</option>
                      <option value="Cavelossim / Varca">Cavelossim / Varca</option>
                      <option value="Palolem Beach">Palolem & Canacona</option>
                    </optgroup>
                    <optgroup label="Other">
                      <option value="Other Location in Goa">Other Location in Goa (Specify on WhatsApp)</option>
                    </optgroup>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Pick-up Date</label>
                    <input
                      type="date"
                      value={pickupDate}
                      min={today}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Drop-off Date</label>
                    <input
                      type="date"
                      value={dropoffDate}
                      min={pickupDate}
                      onChange={(e) => setDropoffDate(e.target.value)}
                      className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Drop-off Location</label>
                  <select
                    value={dropoffLocation}
                    onChange={(e) => setDropoffLocation(e.target.value)}
                    className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Same as Pick-up">Same as Pick-up Location</option>
                    <optgroup label="Airports">
                      <option value="Dabolim Airport (GOI)">Dabolim Airport (GOI)</option>
                      <option value="Mopa Airport (GOX)">Mopa Airport (GOX)</option>
                    </optgroup>
                    <optgroup label="Local Vasco & Dabolim Hubs">
                      <option value="Dabolim (AA Car Rental Office - Airport Rd)">Dabolim Head Office (Airport Rd)</option>
                      <option value="Vadem (Vasco da Gama)">Vadem (Vasco da Gama)</option>
                      <option value="Tata House MES (Zuarinagar)">Tata House MES</option>
                      <option value="Arora Di Goa MES (Dabolim)">Arora Di Goa MES</option>
                      <option value="Queenie Nagar (Sancoale)">Queenie Nagar (Sancoale)</option>
                      <option value="Vasco da Gama Station">Vasco Railway Station</option>
                      <option value="Bogmalo Beach / Chicalim">Bogmalo Beach</option>
                      <option value="BITS Pilani Goa Campus">BITS Pilani Goa Campus</option>
                    </optgroup>
                    <optgroup label="Railway & Bus Terminals">
                      <option value="Margao / Madgaon Station">Madgaon Railway Station (MAO)</option>
                      <option value="Madgaon KTC Bus Stand">Madgaon Bus Stand</option>
                      <option value="Panjim KTC Bus Stand">Panjim Bus Stand</option>
                      <option value="Thivim Railway Station">Thivim Railway Station</option>
                    </optgroup>
                    <optgroup label="North Goa Beach & Town Hubs">
                      <option value="Calangute Beach / Hotel">Calangute</option>
                      <option value="Candolim">Candolim</option>
                      <option value="Baga Beach / Hotel">Baga</option>
                      <option value="Anjuna Beach">Anjuna</option>
                      <option value="Vagator Beach">Vagator</option>
                      <option value="Panjim City">Panjim (Panaji)</option>
                      <option value="Porvorim / Mall de Goa">Porvorim</option>
                      <option value="Morjim Beach">Morjim & Ashwem</option>
                      <option value="Arambol Beach">Arambol</option>
                    </optgroup>
                    <optgroup label="South Goa Beach Hubs">
                      <option value="Colva Beach / Hotel">Colva</option>
                      <option value="Benaulim / Majorda">Benaulim & Majorda</option>
                      <option value="Cavelossim / Varca">Cavelossim / Varca</option>
                      <option value="Palolem Beach">Palolem & Canacona</option>
                    </optgroup>
                    <optgroup label="Other">
                      <option value="Other Location in Goa">Other Location in Goa (Specify on WhatsApp)</option>
                    </optgroup>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Your Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Vikram"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full text-xs font-medium text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Phone (Optional)</label>
                    <input
                      type="tel"
                      placeholder="+91..."
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full text-xs font-medium text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Special Requests (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Flight number, baby seat request, early morning delivery..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="w-full text-xs font-medium text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-extrabold text-sm shadow-md transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-emerald-100" />
                  <span>Book This Car on WhatsApp</span>
                </button>

                <div className="pt-2 flex items-center justify-center gap-4 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>No advance needed</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Valid Commercial Permit</span>
                  </span>
                </div>
              </form>

              {/* Direct call option */}
              <div className="pt-3 border-t border-slate-100 text-center">
                <a
                  href={`tel:${BUSINESS_INFO.phoneClean}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-emerald-700"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Or call directly: {BUSINESS_INFO.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Car FAQs */}
        <div className="mb-16 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
          <FAQAccordion items={vehicleFaqs} title={`FAQs for ${vehicle.name}`} subtitle="Common questions regarding this vehicle model." />
        </div>

        {/* Related Vehicles Section */}
        {relatedCars.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block">
                  Alternative Options
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Similar Cars You Might Like
                </h3>
              </div>
              <button
                onClick={() => navigate('/cars')}
                className="text-xs font-bold text-emerald-700 hover:underline"
              >
                View All Cars &rarr;
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCars.map((car) => (
                <CarCard key={car.id} vehicle={car} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

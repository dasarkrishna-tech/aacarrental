import React, { useState } from 'react';
import { MapPin, Calendar, Clock, Users, Car, MessageSquare, Sparkles } from 'lucide-react';
import { BUSINESS_INFO, createWhatsAppBooking } from '../utils/whatsapp';

export function HeroBookingWidget() {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0];

  const [pickupLocation, setPickupLocation] = useState('Dabolim Airport (GOI)');
  const [pickupDate, setPickupDate] = useState(today);
  const [pickupTime, setPickupTime] = useState('10:00 AM');

  const [dropoffLocation, setDropoffLocation] = useState('Dabolim Airport (GOI)');
  const [dropoffDate, setDropoffDate] = useState(tomorrow);
  const [dropoffTime, setDropoffTime] = useState('10:00 AM');

  const [category, setCategory] = useState('Baleno Automatic (₹1,500/day)');
  const [passengers, setPassengers] = useState('4 Passengers');
  const [customerName, setCustomerName] = useState('');

  const locationOptions = [
    // Airports
    'Dabolim Airport (GOI)',
    'Mopa Airport (GOX)',
    
    // Central Vasco & Dabolim Local Hubs
    'Dabolim (AA Car Rental Office - Airport Rd)',
    'Vadem (Vasco da Gama)',
    'Tata House MES (Zuarinagar)',
    'Arora Di Goa MES (Dabolim)',
    'Queenie Nagar (Sancoale)',
    'Vasco da Gama Railway Station',
    'Bogmalo Beach / Chicalim',
    'BITS Pilani Goa Campus',

    // Railway Stations & Bus Stands
    'Madgaon (Margao) Railway Station (MAO)',
    'Madgaon KTC Bus Stand',
    'Panjim KTC Bus Stand',
    'Thivim Railway Station (North Goa)',
    'Karmali Railway Station',
    'Mapusa KTC Bus Stand',

    // North Goa Beach & City Hubs
    'Calangute Beach / Hotel',
    'Candolim Beach / Resort',
    'Baga Beach / Hotel',
    'Anjuna Beach / Cafes',
    'Vagator Beach / Chapora',
    'Panjim City / Fontainhas',
    'Porvorim / Mall de Goa',
    'Morjim Beach / Ashwem',
    'Arambol Beach / Mandrem',
    'Siolim / Assagao',

    // South Goa Beach Hubs
    'Colva Beach',
    'Benaulim Beach',
    'Majorda / Betalbatim',
    'Cavelossim / Varca Beach',
    'Palolem Beach / Canacona',
    'Agonda Beach',

    // Other
    'Other Hotel / Villa in Goa (Specify on WhatsApp)'
  ];

  const timeOptions = [
    '07:00 AM', '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM',
    '07:00 PM', '08:00 PM', '09:00 PM', '10:00 PM', '11:00 PM', 'Late Night / Early Morning'
  ];

  const categoryOptions = [
    'Baleno Manual (₹1,300/day)',
    'Baleno Automatic (₹1,500/day)',
    'Brezza Manual (₹1,600/day)',
    'Ertiga Manual (₹2,000/day)',
    'Innova Crysta Manual (₹3,000/day)',
    'Innova Crysta Automatic (₹3,500/day)',
    'Mahindra Thar Automatic 4x4 (₹3,500/day)',
    'Any Available Car'
  ];

  const handleWhatsAppEnquiry = (e: React.FormEvent) => {
    e.preventDefault();

    const targetUrl = createWhatsAppBooking({
      vehicleName: category,
      pickupLocation,
      pickupDate,
      pickupTime,
      dropoffLocation,
      dropoffDate,
      dropoffTime,
      passengers,
      customerName: customerName.trim() || undefined,
    });

    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="hero-booking-search-widget" className="bg-white rounded-2xl shadow-xl border border-slate-200/90 p-5 sm:p-7 relative overflow-hidden">
      {/* Accent strip */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600"></div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block">
            Instant WhatsApp Enquiry
          </span>
          <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
            Check Car Availability & Rates
          </h2>
        </div>
        <div className="inline-flex items-center gap-1.5 text-xs text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200/60 self-start sm:self-auto">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>Zero prepayment needed for enquiry</span>
        </div>
      </div>

      <form onSubmit={handleWhatsAppEnquiry} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {/* Pickup Location */}
          <div>
            <label htmlFor="widget-pickup-location" className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>Pick-up Location</span>
            </label>
            <select
              id="widget-pickup-location"
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className="w-full text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all cursor-pointer"
            >
              {locationOptions.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Pickup Date & Time */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="widget-pickup-date" className="flex items-center gap-1 text-xs font-bold text-slate-700 mb-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                <span>Pick-up Date</span>
              </label>
              <input
                id="widget-pickup-date"
                type="date"
                value={pickupDate}
                min={today}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label htmlFor="widget-pickup-time" className="flex items-center gap-1 text-xs font-bold text-slate-700 mb-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                <span>Time</span>
              </label>
              <select
                id="widget-pickup-time"
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-2 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {timeOptions.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Vehicle Category */}
          <div>
            <label htmlFor="widget-vehicle-category" className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
              <Car className="w-3.5 h-3.5 text-emerald-600" />
              <span>Vehicle Category</span>
            </label>
            <select
              id="widget-vehicle-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Dropoff Location */}
          <div>
            <label htmlFor="widget-dropoff-location" className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>Drop-off Location</span>
            </label>
            <select
              id="widget-dropoff-location"
              value={dropoffLocation}
              onChange={(e) => setDropoffLocation(e.target.value)}
              className="w-full text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              {locationOptions.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Dropoff Date & Time */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="widget-dropoff-date" className="flex items-center gap-1 text-xs font-bold text-slate-700 mb-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                <span>Drop-off Date</span>
              </label>
              <input
                id="widget-dropoff-date"
                type="date"
                value={dropoffDate}
                min={pickupDate || today}
                onChange={(e) => setDropoffDate(e.target.value)}
                className="w-full text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label htmlFor="widget-dropoff-time" className="flex items-center gap-1 text-xs font-bold text-slate-700 mb-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                <span>Time</span>
              </label>
              <select
                id="widget-dropoff-time"
                value={dropoffTime}
                onChange={(e) => setDropoffTime(e.target.value)}
                className="w-full text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-2 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {timeOptions.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Passengers & Name */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="widget-passengers" className="flex items-center gap-1 text-xs font-bold text-slate-700 mb-1.5">
                <Users className="w-3.5 h-3.5 text-emerald-600" />
                <span>Passengers</span>
              </label>
              <select
                id="widget-passengers"
                value={passengers}
                onChange={(e) => setPassengers(e.target.value)}
                className="w-full text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-2 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="1-2 Passengers">1-2 People</option>
                <option value="3-4 Passengers">3-4 People</option>
                <option value="5-7 Passengers">5-7 People</option>
              </select>
            </div>
            <div>
              <label htmlFor="widget-your-name" className="text-xs font-bold text-slate-700 mb-1.5 block truncate">
                <span>Your Name (Opt)</span>
              </label>
              <input
                id="widget-your-name"
                type="text"
                placeholder="e.g. Rahul"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full text-xs sm:text-sm font-medium text-slate-800 bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Submit to WhatsApp Button */}
        <div className="pt-2">
          <button
            id="hero-widget-submit-whatsapp-btn"
            type="submit"
            className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg transition-all active:scale-[0.99] cursor-pointer"
          >
            <MessageSquare className="w-5 h-5 fill-emerald-100 shrink-0" />
            <span>Book a Car on WhatsApp • Fast Availability & Price</span>
          </button>
          <p className="text-[11px] text-slate-500 text-center mt-2">
            Opens official WhatsApp chat with pre-filled details to <span className="font-semibold text-slate-700">+91 97644 23317</span>
          </p>
        </div>
      </form>
    </div>
  );
}

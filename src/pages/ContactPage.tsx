import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { getAutoRentalSchema } from '../utils/schema';
import { BUSINESS_INFO, createCustomWhatsAppLink } from '../utils/whatsapp';
import {
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  Sparkles,
  Send,
  Building,
  CheckCircle2,
  Mail,
} from 'lucide-react';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehiclePref, setVehiclePref] = useState('Automatic Hatchback');
  const [dates, setDates] = useState('');
  const [pickupLoc, setPickupLoc] = useState('Dabolim Airport');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedMessage = `Hello AA Car Rental,\n\nI have a general enquiry from your website:\n\n*Name:* ${name || 'Customer'}\n*Phone:* ${phone || 'Not provided'}\n*Preferred Vehicle:* ${vehiclePref}\n*Travel Dates:* ${dates || 'Flexible'}\n*Pick-up Location:* ${pickupLoc}\n*Message:* ${message || 'Please send available cars and rates.'}\n\nThank you!`;

    const waUrl = `https://wa.me/${BUSINESS_INFO.phoneClean}?text=${encodeURIComponent(formattedMessage)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="contact-page-view" className="min-h-screen bg-slate-50/50 py-8">
      <SEOHead
        title="Contact AA Car Rental | Self-Drive Car Rental Office & WhatsApp Booking in Goa"
        description="Contact AA Car Rental for self-drive car hire in Goa. Office: Shop 32, Anand Tower, 2, Airport Rd, Chicalim, Dabolim, Goa 403802. Call or WhatsApp +91 97644 23317 for instant car bookings & 24/7 airport delivery."
        keywords="contact AA Car Rental, goa car rental phone number, whatsapp car rental goa, sancoale car rental office, self drive car customer care goa, goa airport car delivery contact"
        canonicalUrl="/contact"
        schema={getAutoRentalSchema()}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Contact Us', url: '/contact-us' }]} />

        <header className="my-6">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
            Get In Touch
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Contact AA Car Rental
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Have questions regarding car availability, airport delivery at Mopa or Dabolim, long-term rentals, or pricing? Reach out to our local team.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Left Column: Direct Contact Details & Location Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Contact Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
              <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
                Official Business Details
              </h2>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium block">Phone / WhatsApp Number</span>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneClean}`}
                      className="font-extrabold text-slate-900 hover:text-emerald-700 text-base block mt-0.5"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                    <span className="text-[11px] text-emerald-700 font-semibold">Direct WhatsApp Line</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium block">Office Address</span>
                    <p className="font-bold text-slate-900 mt-0.5 leading-snug">
                      {BUSINESS_INFO.address}
                    </p>
                    <span className="text-[11px] text-slate-500">Minutes from Dabolim Airport</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium block">Service Coverage Area</span>
                    <p className="font-bold text-slate-900 mt-0.5">
                      {BUSINESS_INFO.serviceArea}
                    </p>
                    <span className="text-[11px] text-slate-500">Mopa, Dabolim, North Goa & South Goa</span>
                  </div>
                </div>
              </div>

              {/* Direct Quick WhatsApp Action */}
              <div className="pt-2">
                <a
                  id="contact-page-direct-wa-btn"
                  href={createCustomWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-extrabold text-xs sm:text-sm shadow transition-all"
                >
                  <MessageSquare className="w-4 h-4 fill-emerald-100" />
                  <span>Start WhatsApp Chat Instantly</span>
                </a>
              </div>
            </div>

            {/* Hours & Handover Notice */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                <Clock className="w-4 h-4" />
                <span>Vehicle Handover Timings</span>
              </div>
              <h3 className="text-base font-bold text-white">
                Coordinated Flights & Late Night Arrivals
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                We coordinate airport vehicle handovers at Mopa (GOX) and Dabolim (GOI) based on scheduled incoming flight numbers. Advance booking on WhatsApp is recommended.
              </p>
            </div>
          </div>

          {/* Right Column: WhatsApp Interactive Enquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-6">
              <div className="pb-3 border-b border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block">
                  Fast WhatsApp Form
                </span>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Send a WhatsApp Booking Request
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Fill out this quick form and click send to open a pre-filled WhatsApp message directly to our team.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ananya Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs sm:text-sm font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Mobile / Phone Number</label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs sm:text-sm font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Vehicle Preference</label>
                    <select
                      value={vehiclePref}
                      onChange={(e) => setVehiclePref(e.target.value)}
                      className="w-full text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="Automatic Hatchback">Automatic Hatchback (Baleno/Swift)</option>
                      <option value="Manual Hatchback">Manual Hatchback (Swift/i10)</option>
                      <option value="Automatic Sedan">Automatic Sedan (Dzire/Verna)</option>
                      <option value="Compact SUV (Brezza/Venue)">Compact SUV (Brezza/Venue)</option>
                      <option value="Premium SUV (Creta AT)">Premium SUV (Creta AT)</option>
                      <option value="7 Seater (Innova Crysta / Ertiga)">7 Seater (Innova / Ertiga)</option>
                      <option value="Mahindra Thar 4x4">Mahindra Thar 4x4</option>
                      <option value="Other / Best Available">Other / Best Available</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Pick-up Location</label>
                    <select
                      value={pickupLoc}
                      onChange={(e) => setPickupLoc(e.target.value)}
                      className="w-full text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <optgroup label="Airports">
                        <option value="Dabolim Airport (GOI)">Dabolim Airport (GOI)</option>
                        <option value="Mopa Airport (GOX)">Mopa Airport (GOX)</option>
                      </optgroup>
                      <optgroup label="Local Vasco & Dabolim Hubs">
                        <option value="Dabolim Office (Airport Rd)">Dabolim Office (Airport Rd)</option>
                        <option value="Vadem (Vasco da Gama)">Vadem (Vasco da Gama)</option>
                        <option value="Tata House MES (Zuarinagar)">Tata House MES</option>
                        <option value="Arora Di Goa MES (Dabolim)">Arora Di Goa MES</option>
                        <option value="Queenie Nagar (Sancoale)">Queenie Nagar (Sancoale)</option>
                        <option value="Vasco da Gama Railway Station">Vasco Railway Station</option>
                        <option value="Bogmalo Beach">Bogmalo Beach</option>
                      </optgroup>
                      <optgroup label="Railway & Bus Terminals">
                        <option value="Margao / Madgaon Railway Station">Margao (Madgaon) Station</option>
                        <option value="Madgaon KTC Bus Stand">Madgaon Bus Stand</option>
                        <option value="Panjim KTC Bus Stand">Panjim Bus Stand</option>
                        <option value="Thivim Railway Station">Thivim Railway Station</option>
                      </optgroup>
                      <optgroup label="North Goa Beach & Town Hubs">
                        <option value="Calangute Beach">Calangute</option>
                        <option value="Baga Beach">Baga</option>
                        <option value="Candolim">Candolim</option>
                        <option value="Anjuna Beach">Anjuna</option>
                        <option value="Vagator Beach">Vagator</option>
                        <option value="Panjim City">Panjim City</option>
                        <option value="Porvorim">Porvorim</option>
                        <option value="Morjim & Ashwem">Morjim & Ashwem</option>
                        <option value="Arambol Beach">Arambol</option>
                      </optgroup>
                      <optgroup label="South Goa Beach Hubs">
                        <option value="Colva Beach">Colva Beach</option>
                        <option value="Benaulim & Majorda">Benaulim & Majorda</option>
                        <option value="Palolem & Canacona">Palolem & Canacona</option>
                      </optgroup>
                      <optgroup label="Other">
                        <option value="Other Hotel in Goa">Other Hotel / Villa in Goa (Specify)</option>
                      </optgroup>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Rental Dates & Duration</label>
                  <input
                    type="text"
                    placeholder="e.g. 15 Oct to 20 Oct (5 Days)"
                    value={dates}
                    onChange={(e) => setDates(e.target.value)}
                    className="w-full text-xs sm:text-sm font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Your Enquiry or Notes</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Arriving on Indigo flight 6E-204 at 11:30 AM, need baby car seat..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-xs sm:text-sm font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-extrabold text-sm shadow-md transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send WhatsApp Enquiry to AA Car Rental</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

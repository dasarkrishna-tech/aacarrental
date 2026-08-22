import React from 'react';
import { MessageSquare, Car, MapPin, Tag, Compass, HeartHandshake, ShieldCheck } from 'lucide-react';
import { createCustomWhatsAppLink } from '../utils/whatsapp';

export function WhyChooseUsSection() {
  const points = [
    {
      icon: MessageSquare,
      title: 'Easy WhatsApp Booking',
      description: 'Contact us directly on WhatsApp, choose your car, and receive fast booking assistance without complex signup forms.',
      badge: 'Fast & Direct',
    },
    {
      icon: Car,
      title: 'Wide Choice of Cars',
      description: 'From compact automatic hatchbacks and spacious family sedans to 7-seater MPVs and 4x4 off-road SUVs.',
      badge: '18+ Models',
    },
    {
      icon: MapPin,
      title: 'Convenient Goa Pickup',
      description: 'Enquire about flexible pickup and drop-off points at Mopa Airport, Dabolim Airport, railway stations, and beach hotels.',
      badge: 'Airport & Hotel',
    },
    {
      icon: Tag,
      title: 'Transparent Pricing',
      description: 'Clear starting prices with final seasonal rates and refundable security deposit terms confirmed upfront on WhatsApp.',
      badge: 'No Hidden Fees',
    },
    {
      icon: Compass,
      title: 'Self Drive Freedom',
      description: 'Explore Goa according to your own holiday schedule—no rushing, no taxi negotiations, complete family privacy.',
      badge: 'Total Privacy',
    },
    {
      icon: HeartHandshake,
      title: 'Local Goa Support',
      description: 'Get responsive guidance and driving assistance from our local team based in Dabolim, Goa.',
      badge: 'Local Assistance',
    },
  ];

  return (
    <section id="why-choose-us-section" className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
            Why Rent With Us
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            The Sensible Way to Rent a Self-Drive Car in Goa
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            We focus on clean, mechanically sound vehicles, transparent communication, and genuine local service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((point, index) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                id={`why-choose-card-${index}`}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg">
                      {point.badge}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mb-2">
                    {point.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick CTAs inside section */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-center">
          <a
            id="why-choose-wa-cta"
            href={createCustomWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-sm shadow-md transition-all"
          >
            <MessageSquare className="w-4 h-4 fill-emerald-200" />
            <span>Chat With Our Local Team on WhatsApp</span>
          </a>
          <button
            id="why-choose-guide-link"
            onClick={() => {
              const el = document.getElementById('goa-travel-driving-information');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm border border-slate-200 shadow-xs transition-all"
          >
            <Compass className="w-4 h-4 text-emerald-600" />
            <span>Read Goa Travel & Driving Information &rarr;</span>
          </button>
        </div>
      </div>
    </section>
  );
}

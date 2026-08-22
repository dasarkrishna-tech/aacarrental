import React from 'react';
import { useRouter } from '../context/RouterContext';
import { Car, MessageSquare, KeyRound, ArrowRight } from 'lucide-react';
import { createCustomWhatsAppLink } from '../utils/whatsapp';

export function HowItWorksSection() {
  const { navigate } = useRouter();

  const steps = [
    {
      step: '01',
      icon: Car,
      title: 'Select Your Car',
      description: 'Browse our fleet of automatic and manual hatchbacks, sedans, SUVs, and 7-seater cars according to your budget and group size.',
    },
    {
      step: '02',
      icon: MessageSquare,
      title: 'Chat & Confirm on WhatsApp',
      description: 'Click "Book on WhatsApp" to send your travel dates and pickup location. We confirm car availability, final price, and simple documents.',
    },
    {
      step: '03',
      icon: KeyRound,
      title: 'Receive Car & Drive Goa',
      description: 'Our team delivers the vehicle to your chosen airport, railway station, or hotel. Quick 3-minute handover and you’re ready to explore!',
    },
  ];

  return (
    <section id="how-it-works-section" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
            Simple 3-Step Process
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How Self-Drive Rental Works in Goa
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            No endless paperwork or complex account registrations. Fast, direct, human assistance over WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                id={`how-it-works-step-${index + 1}`}
                className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200/80 relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-black text-slate-300">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate('/cars')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors"
          >
            <span>View Available Cars</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={createCustomWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow transition-colors"
          >
            <MessageSquare className="w-4 h-4 fill-emerald-100" />
            <span>Book Directly on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}

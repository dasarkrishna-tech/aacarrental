import React from 'react';
import { useRouter } from '../context/RouterContext';
import { Phone, MessageSquare, MapPin, Mail, ShieldCheck, ChevronRight, Car, Compass } from 'lucide-react';
import { BUSINESS_INFO, createCustomWhatsAppLink } from '../utils/whatsapp';

export function Footer() {
  const { navigate } = useRouter();

  const handleLinkClick = (linkPath: string) => {
    if (linkPath === '/contact' || linkPath === '/contact-us') {
      const card = document.getElementById('brand-contact-card') || document.getElementById('footer-contact');
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('ring-2', 'ring-emerald-500', 'ring-offset-2', 'ring-offset-slate-950');
        setTimeout(() => {
          card.classList.remove('ring-2', 'ring-emerald-500', 'ring-offset-2', 'ring-offset-slate-950');
        }, 2500);
        return;
      }
    }
    if (linkPath === '/why-choose-us') {
      const el = document.getElementById('goa-travel-driving-information');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      navigate('/?section=goa-travel-driving-information#goa-travel-driving-information');
      setTimeout(() => {
        const target = document.getElementById('goa-travel-driving-information');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
      return;
    }
    navigate(linkPath);
  };

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Browse Fleet', path: '/cars' },
    { name: 'Why Choose Us', path: '/why-choose-us' },
    { name: 'Goa Car Rental Guide', path: '/goa-car-rental-guide' },
    { name: 'Travel Blog & Tips', path: '/blog' },
    { name: 'Frequently Asked Questions', path: '/faq' },
    { name: 'About Us', path: '/about-us' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const locationLinks = [
    { name: 'Dabolim Airport (GOI)', path: '/car-rental-dabolim-airport-goa' },
    { name: 'Mopa Airport (GOX)', path: '/car-rental-mopa-airport-goa' },
    { name: 'Calangute Beach', path: '/car-rental-calangute-goa' },
    { name: 'Baga Beach', path: '/car-rental-baga-goa' },
    { name: 'Candolim', path: '/car-rental-candolim-goa' },
    { name: 'Anjuna Beach', path: '/car-rental-anjuna-goa' },
    { name: 'Vagator & Chapora', path: '/car-rental-vagator-goa' },
    { name: 'Panjim Capital City', path: '/car-rental-panjim-goa' },
    { name: 'Panjim Bus Stand (KTC)', path: '/car-rental-panjim-bus-stand-goa' },
    { name: 'Vasco da Gama', path: '/car-rental-vasco-goa' },
    { name: 'Vadem (Vasco)', path: '/car-rental-vadem-vasco-goa' },
    { name: 'MES College / Tata House', path: '/car-rental-mes-college-dabolim-goa' },
    { name: 'Queenie Nagar (Sancoale)', path: '/car-rental-queenie-nagar-goa' },
    { name: 'Dabolim Office (Airport Rd)', path: '/car-rental-sancoale-goa' },
    { name: 'Madgaon Railway Station', path: '/car-rental-margao-goa' },
    { name: 'Madgaon Bus Stand (KTC)', path: '/car-rental-madgaon-bus-stand-goa' },
    { name: 'Colva Beach', path: '/car-rental-colva-goa' },
    { name: 'Benaulim & Majorda', path: '/car-rental-benaulim-majorda-goa' },
    { name: 'Morjim & Ashwem', path: '/car-rental-morjim-ashwem-goa' },
    { name: 'Palolem Beach', path: '/car-rental-palolem-goa' },
  ];

  const vehicleCategories = [
    { name: 'Baleno Manual (₹1,200/day)', path: '/cars/maruti-suzuki-baleno-manual' },
    { name: 'Baleno Automatic (₹1,500/day)', path: '/cars/maruti-suzuki-baleno-automatic' },
    { name: 'Brezza Manual (₹1,600/day)', path: '/cars/maruti-suzuki-brezza-manual' },
    { name: 'Ertiga Manual (₹2,000/day)', path: '/cars/maruti-suzuki-ertiga' },
    { name: 'Innova Crysta Manual (₹3,000/day)', path: '/cars/toyota-innova-crysta-7-seater' },
    { name: 'Innova Crysta Automatic (₹3,500/day)', path: '/cars/toyota-innova-crysta-automatic' },
    { name: 'Mahindra Thar Automatic (₹3,500/day)', path: '/cars/mahindra-thar-automatic' },
  ];

  return (
    <footer id="site-footer" className="bg-slate-950 text-slate-300 pt-16 pb-24 sm:pb-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top CTA Banner */}
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 border border-emerald-800/40 rounded-2xl p-6 sm:p-8 mb-14 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-full mb-2 border border-emerald-500/30 uppercase tracking-wider">
              Fast WhatsApp Reservation
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Ready to Explore Goa on Your Own Schedule?
            </h3>
            <p className="text-sm text-slate-300 mt-1 max-w-xl">
              Get an instant quote and vehicle confirmation on WhatsApp with zero hidden costs.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              id="footer-banner-wa-btn"
              href={createCustomWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-slate-950 font-extrabold text-sm shadow-md transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-slate-950" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              id="footer-banner-call-btn"
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 transition-colors"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>

        {/* 4 Column Footer Content */}
        <div id="footer-contact" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-900 scroll-mt-24">
          {/* Column 1: Brand & Contact */}
          <div
            id="brand-contact-card"
            className="space-y-4 bg-slate-900/60 p-5 rounded-2xl border border-slate-800 scroll-mt-28 transition-all duration-300"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-black text-xs shadow">
                AA
              </div>
              <div>
                <span className="font-black text-white text-lg tracking-tight block">AA Car Rental</span>
                <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-widest block">
                  GOA • SELF DRIVE
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your reliable self-drive car rental partner in Goa. Clean, well-maintained hatchbacks, sedans, SUVs, and 7-seater vehicles delivered directly to airports, stations, and beach resorts.
            </p>
            <div className="space-y-3 text-xs text-slate-200 pt-2 border-t border-slate-800/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="font-medium text-white leading-snug">
                  Shop 32, Anand Tower, 2, Airport Rd, Chicalim, Dabolim, Goa 403711
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={`tel:${BUSINESS_INFO.phoneClean}`}
                  className="font-bold text-white hover:text-emerald-400 transition-colors"
                >
                  +91 97644 23317
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={createCustomWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-emerald-400 hover:text-emerald-300 hover:underline flex items-center gap-1.5"
                >
                  <span>WhatsApp: +91 97644 23317</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Car className="w-4 h-4 text-emerald-400" />
              <span>Explore Website</span>
            </h4>
            <ul className="space-y-2 text-xs">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => handleLinkClick(item.path)}
                    className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1 text-left"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                    <span>{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Goa Locations */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-emerald-400" />
              <span>Goa Delivery Locations</span>
            </h4>
            <ul className="space-y-2 text-xs">
              {locationLinks.slice(0, 8).map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(item.path)}
                    className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1 text-left"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                    <span>{item.name}</span>
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => navigate('/locations')}
                  className="text-emerald-400 hover:underline font-semibold flex items-center gap-1 pt-1"
                >
                  <span>View All 11+ Goa Locations &rarr;</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Fleet & Legal */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Popular Vehicles</span>
            </h4>
            <ul className="space-y-2 text-xs mb-6">
              {vehicleCategories.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(item.path)}
                    className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1 text-left"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                    <span>{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="pt-2 border-t border-slate-900">
              <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                <button
                  onClick={() => navigate('/terms-and-conditions')}
                  className="hover:text-slate-300 transition-colors underline"
                >
                  Terms & Conditions
                </button>
                <span>•</span>
                <button
                  onClick={() => navigate('/privacy-policy')}
                  className="hover:text-slate-300 transition-colors underline"
                >
                  Privacy Policy
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mandatory Business Disclaimer & Copyright */}
        <div className="pt-8 text-center text-xs text-slate-400 space-y-3">
          <p className="max-w-3xl mx-auto bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-[11px] leading-relaxed text-slate-300">
            <strong>Important Notice:</strong> Rental terms, vehicle availability, daily prices, security deposit amounts, and additional delivery charges are subject to direct confirmation by <strong>AA Car Rental</strong> at the time of booking.
          </p>
          <p className="text-slate-500">
            &copy; {new Date().getFullYear()} AA Car Rental. All Rights Reserved. Service Area: Goa, India.
          </p>
        </div>
      </div>
    </footer>
  );
}

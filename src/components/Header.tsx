import React, { useState, useEffect } from 'react';
import { useRouter } from '../context/RouterContext';
import { Phone, MessageSquare, Menu, X, Car, Shield, ChevronDown } from 'lucide-react';
import { BUSINESS_INFO, createCustomWhatsAppLink } from '../utils/whatsapp';

export function Header() {
  const { path, navigate, openBookingModal } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'CARS', path: '/cars' },
    { name: 'WHY CHOOSE US', path: '/why-choose-us' },
    { name: 'GOA CAR RENTAL GUIDE', path: '/goa-car-rental-guide' },
    { name: 'LOCATIONS', path: '/locations' },
    { name: 'BLOG', path: '/blog' },
    { name: 'ABOUT US', path: '/about-us' },
    { name: 'CONTACT', path: '/contact' },
  ];

  const handleNavClick = (linkPath: string) => {
    if (linkPath === '/contact' || linkPath === '/contact-us') {
      const card = document.getElementById('brand-contact-card') || document.getElementById('footer-contact') || document.getElementById('site-footer');
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('ring-2', 'ring-emerald-500', 'ring-offset-2', 'ring-offset-slate-950');
        setTimeout(() => {
          card.classList.remove('ring-2', 'ring-emerald-500', 'ring-offset-2', 'ring-offset-slate-950');
        }, 2500);
        setMobileMenuOpen(false);
        return;
      }
      navigate('/?section=contact#brand-contact-card');
      setTimeout(() => {
        const el = document.getElementById('brand-contact-card') || document.getElementById('footer-contact');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.classList.add('ring-2', 'ring-emerald-500', 'ring-offset-2', 'ring-offset-slate-950');
          setTimeout(() => {
            el.classList.remove('ring-2', 'ring-emerald-500', 'ring-offset-2', 'ring-offset-slate-950');
          }, 2500);
        }
      }, 200);
      setMobileMenuOpen(false);
      return;
    }
    if (linkPath === '/why-choose-us') {
      if (path === '/' || window.location.pathname === '/') {
        const el = document.getElementById('goa-travel-driving-information');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setMobileMenuOpen(false);
          return;
        }
      }
      navigate('/?section=goa-travel-driving-information#goa-travel-driving-information');
      setTimeout(() => {
        const el = document.getElementById('goa-travel-driving-information');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
      setMobileMenuOpen(false);
      return;
    }
    navigate(linkPath);
    setMobileMenuOpen(false);
  };

  const isCurrentActive = (linkPath: string) => {
    if (linkPath === '/') return path === '/';
    return path.startsWith(linkPath);
  };

  return (
    <>
      {/* Top Notification / Trust Bar */}
      <div id="top-announcement-bar" className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              Verified Self-Drive
            </span>
            <span className="hidden sm:inline">Self-Drive Car Rental in Goa • Airport & Doorstep Delivery</span>
            <span className="sm:hidden">Self-Drive Cars in Goa • Airport Delivery</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <a
              id="topbar-phone-link"
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
            <span className="text-slate-600 hidden md:inline">•</span>
            <span className="hidden md:inline text-slate-400">Airport Rd, Dabolim, Goa</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header
        id="main-site-header"
        className={`sticky top-0 z-40 bg-white transition-all duration-200 ${
          scrolled ? 'shadow-md border-b border-slate-200/80 py-2.5' : 'border-b border-slate-100 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            id="brand-logo-button"
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-3 text-left group focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-lg p-1"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform border border-slate-700">
              <span className="font-black text-xs tracking-tighter text-emerald-400">AA</span>
            </div>
            <div>
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 block leading-tight">
                AA Car Rental
              </span>
              <span className="text-[11px] font-semibold text-emerald-700 tracking-wider uppercase block">
                GOA • SELF DRIVE
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav-menu" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const active = isCurrentActive(link.path);
              return (
                <button
                  key={link.name}
                  id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => handleNavClick(link.path)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold tracking-wide transition-all whitespace-nowrap ${
                    active
                      ? 'text-emerald-700 bg-emerald-50 shadow-xs'
                      : 'text-slate-700 hover:text-emerald-600 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* Right Header Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              id="header-direct-call-btn"
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors border border-slate-200/80"
              title="Call AA Car Rental"
            >
              <Phone className="w-3.5 h-3.5 text-slate-700" />
              <span>Call Us</span>
            </a>

            <a
              id="header-whatsapp-booking-btn"
              href={createCustomWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-xl shadow-sm hover:shadow transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-emerald-100 text-white" />
              <span>WhatsApp Booking</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              id="mobile-header-wa-icon-btn"
              href={createCustomWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 sm:hidden"
              aria-label="WhatsApp Booking"
            >
              <MessageSquare className="w-5 h-5 fill-emerald-600" />
            </a>

            <button
              id="mobile-hamburger-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-nav-drawer" className="lg:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const active = isCurrentActive(link.path);
                return (
                  <button
                    key={link.name}
                    id={`mobile-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => handleNavClick(link.path)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold text-left transition-colors ${
                      active
                        ? 'text-emerald-700 bg-emerald-50 font-extrabold'
                        : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span>{link.name}</span>
                    {active && <span className="w-2 h-2 rounded-full bg-emerald-600"></span>}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              <a
                id="mobile-drawer-whatsapp-btn"
                href={createCustomWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm shadow hover:bg-emerald-700"
              >
                <MessageSquare className="w-4 h-4 fill-emerald-200" />
                <span>Book on WhatsApp</span>
              </a>

              <a
                id="mobile-drawer-call-btn"
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 text-slate-800 font-semibold text-sm hover:bg-slate-200"
              >
                <Phone className="w-4 h-4 text-emerald-600" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

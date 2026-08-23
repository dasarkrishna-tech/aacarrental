import React from 'react';
import { Vehicle } from '../types';
import { useRouter } from '../context/RouterContext';
import { Fuel, Users, Shield, Cog, MessageSquare, ArrowRight, Sparkles } from 'lucide-react';
import { createVehicleQuickWhatsApp } from '../utils/whatsapp';
import { getAssetUrl, getCarFallbackSvg } from '../utils/assets';

interface CarCardProps {
  vehicle: Vehicle;
  key?: React.Key;
}

export function CarCard({ vehicle }: CarCardProps) {
  const { navigate } = useRouter();

  const handleDetailsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(`/cars/${vehicle.slug}`);
  };

  const whatsAppUrl = createVehicleQuickWhatsApp(vehicle.name, vehicle.pricePerDay);

  const fallbackSvg = getCarFallbackSvg(vehicle.name, vehicle.category);

  return (
    <div
      id={`car-card-${vehicle.slug}`}
      className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1"
    >
      {/* Vehicle Image Container */}
      <div
        className="relative aspect-[16/10] bg-gradient-to-b from-slate-50 via-slate-100/80 to-slate-100 overflow-hidden cursor-pointer flex items-center justify-center p-3"
        onClick={handleDetailsClick}
      >
        <img
          src={getAssetUrl(vehicle.images[0]) || fallbackSvg}
          alt={`${vehicle.name} self drive car rental in Goa`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            const target = e.currentTarget;
            const altSrc = vehicle.images[1] ? getAssetUrl(vehicle.images[1]) : '';
            if (altSrc && target.src !== altSrc) {
              target.src = altSrc;
            } else {
              target.src = fallbackSvg;
            }
          }}
          className="w-full h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-500"
        />

        {/* Category & Badge Overlay */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className="px-2.5 py-1 bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-bold rounded-lg tracking-wide uppercase">
            {vehicle.category}
          </span>
          {vehicle.badge && (
            <span className="px-2.5 py-1 bg-emerald-600/90 backdrop-blur-md text-white text-[11px] font-bold rounded-lg tracking-wide">
              {vehicle.badge}
            </span>
          )}
        </div>

        {/* Transmission Pill */}
        <div className="absolute bottom-3 right-3 z-10">
          <span
            className={`px-2.5 py-1 text-xs font-extrabold rounded-lg shadow-sm ${
              vehicle.transmission === 'Automatic'
                ? 'bg-emerald-500 text-slate-950 font-black'
                : 'bg-slate-900 text-white'
            }`}
          >
            {vehicle.transmission}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <button
            id={`car-title-btn-${vehicle.slug}`}
            onClick={handleDetailsClick}
            className="text-left w-full focus:outline-none"
          >
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
              {vehicle.name}
            </h3>
          </button>

          {/* Key Specs Pills */}
          <div className="grid grid-cols-3 gap-2 mt-3 text-xs text-slate-600 font-medium bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <div className="flex items-center gap-1.5 justify-center text-center">
              <Fuel className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="truncate">{vehicle.fuel}</span>
            </div>
            <div className="flex items-center gap-1.5 justify-center text-center border-x border-slate-200">
              <Users className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{vehicle.seats} Seats</span>
            </div>
            <div className="flex items-center gap-1.5 justify-center text-center">
              <Shield className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{vehicle.airbags} Airbags</span>
            </div>
          </div>
        </div>

        {/* Pricing and Action Buttons */}
        <div className="pt-2 border-t border-slate-100 flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-slate-500 font-medium">Starting from</span>
            <div className="text-right">
              <span className="text-xl font-black text-slate-950">
                ₹{vehicle.pricePerDay.toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-semibold text-slate-500"> / day</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              id={`view-details-btn-${vehicle.slug}`}
              onClick={handleDetailsClick}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-800 font-bold text-xs transition-colors"
            >
              <span>View Details</span>
              <ArrowRight className="w-3 h-3" />
            </button>

            <a
              id={`car-whatsapp-btn-${vehicle.slug}`}
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs shadow-xs transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-emerald-100" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

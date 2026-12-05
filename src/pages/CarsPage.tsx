import React, { useState, useMemo } from 'react';
import { VEHICLES } from '../data/cars';
import { CarCard } from '../components/CarCard';
import { CarFilter, FilterState } from '../components/CarFilter';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { MessageSquare, Sparkles, AlertCircle } from 'lucide-react';
import { createCustomWhatsAppLink } from '../utils/whatsapp';

export function CarsPage() {
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    category: 'All',
    transmission: 'All',
    fuel: 'All',
    seats: 'All',
    sortBy: 'featured',
  });

  const filteredVehicles = useMemo(() => {
    let list = [...VEHICLES];

    // Search query
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase();
      list = list.filter(
        (car) =>
          car.name.toLowerCase().includes(q) ||
          car.category.toLowerCase().includes(q) ||
          car.description.toLowerCase().includes(q)
      );
    }

    // Category
    if (filters.category !== 'All') {
      list = list.filter((car) => car.category === filters.category);
    }

    // Transmission
    if (filters.transmission !== 'All') {
      list = list.filter((car) => car.transmission === filters.transmission);
    }

    // Fuel
    if (filters.fuel !== 'All') {
      list = list.filter((car) => car.fuel.includes(filters.fuel));
    }

    // Seats
    if (filters.seats !== 'All') {
      const seatCount = parseInt(filters.seats, 10);
      list = list.filter((car) => car.seats === seatCount);
    }

    // Sorting
    if (filters.sortBy === 'price-asc') {
      list.sort((a, b) => a.pricePerDay - b.pricePerDay);
    } else if (filters.sortBy === 'price-desc') {
      list.sort((a, b) => b.pricePerDay - a.pricePerDay);
    } else {
      // Featured first
      list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return list;
  }, [filters]);

  return (
    <div id="cars-page-view" className="min-h-screen bg-slate-50/50 py-8">
      <SEOHead
        title="Self Drive Cars in Goa | Rent Automatic, SUV & 7-Seater Cars | AA Car Rental"
        description="Rent self-drive cars in Goa from ₹1,200/day. Choose from automatic & manual Baleno, Brezza, Thar 4x4, Ertiga & Innova Crysta. Fast WhatsApp booking & airport delivery across North & South Goa."
        keywords="self drive cars in goa, car rental goa, rent a car in goa, automatic car rental goa, 7 seater car rental goa, innova crysta rental goa, thar rental goa, goa car hire rates, self drive goa airport"
        canonicalUrl="/cars"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Fleet Catalog', url: '/cars' }]} />

        {/* Page Header */}
        <div className="my-6">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
            Complete Fleet Catalog
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Self Drive Cars for Rent in Goa
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            All vehicles are sanitized, mechanically inspected, and authorized for commercial self-drive use across Goa. Starting from ₹1,200/day with instant WhatsApp reservations.
          </p>
        </div>

        {/* Interactive Filter and Search Component */}
        <CarFilter
          filters={filters}
          onChange={setFilters}
          totalCount={filteredVehicles.length}
        />

        {/* Vehicle Grid */}
        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle) => (
              <CarCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto my-12 shadow-sm">
            <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900">No cars match your filters</h3>
            <p className="text-xs text-slate-500 mt-1">
              Try resetting your search filters or chat with us on WhatsApp to enquire about specific models.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <button
                onClick={() =>
                  setFilters({
                    searchQuery: '',
                    category: 'All',
                    transmission: 'All',
                    fuel: 'All',
                    seats: 'All',
                    sortBy: 'featured',
                  })
                }
                className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-slate-800"
              >
                Reset Filters
              </button>
              <a
                href={createCustomWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700"
              >
                Ask Availability on WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* Bottom Booking Guarantee Banner */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-6 sm:p-8 border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              Custom Requirements?
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Need a car delivered to Mopa Airport, Dabolim, or your resort?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              We arrange flexible delivery points, cross-airport drop-offs, and monthly rental packages directly over WhatsApp.
            </p>
          </div>
          <a
            id="cars-catalog-footer-wa-btn"
            href={createCustomWhatsAppLink('Hello AA Car Rental, I would like to check availability and special packages for renting a car in Goa:')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-sm shrink-0 shadow transition-all"
          >
            <MessageSquare className="w-4 h-4 fill-slate-950" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}

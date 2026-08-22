import React from 'react';
import { Search, Filter, SlidersHorizontal, RotateCcw } from 'lucide-react';

export interface FilterState {
  searchQuery: string;
  category: string;
  transmission: string;
  fuel: string;
  seats: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc';
}

interface CarFilterProps {
  filters: FilterState;
  onChange: (newFilters: FilterState) => void;
  totalCount: number;
}

export function CarFilter({ filters, onChange, totalCount }: CarFilterProps) {
  const categories = ['All', 'Hatchback', 'Sedan', 'SUV', '7 Seater', 'Luxury / 4x4'];
  const transmissions = ['All', 'Automatic', 'Manual'];
  const fuels = ['All', 'Petrol', 'Diesel'];
  const seatingOptions = ['All', '4 Seats', '5 Seats', '7 Seats'];

  const resetFilters = () => {
    onChange({
      searchQuery: '',
      category: 'All',
      transmission: 'All',
      fuel: 'All',
      seats: 'All',
      sortBy: 'featured',
    });
  };

  const hasActiveFilters =
    filters.searchQuery !== '' ||
    filters.category !== 'All' ||
    filters.transmission !== 'All' ||
    filters.fuel !== 'All' ||
    filters.seats !== 'All' ||
    filters.sortBy !== 'featured';

  return (
    <div id="car-filter-container" className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-6 shadow-sm mb-8 space-y-5">
      {/* Top row: Search and Sort */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        {/* Search Bar */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="car-search-input"
            type="text"
            placeholder="Search cars (e.g. Baleno, Thar, Innova, Creta)..."
            value={filters.searchQuery}
            onChange={(e) => onChange({ ...filters, searchQuery: e.target.value })}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {filters.searchQuery && (
            <button
              onClick={() => onChange({ ...filters, searchQuery: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
            >
              Clear
            </button>
          )}
        </div>

        {/* Sort and Count */}
        <div className="flex items-center gap-3 justify-between md:justify-end">
          <span className="text-xs font-bold text-slate-500 whitespace-nowrap">
            Showing <strong className="text-slate-900 font-extrabold">{totalCount}</strong> cars
          </span>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <select
              id="car-sort-select"
              value={filters.sortBy}
              onChange={(e) => onChange({ ...filters, sortBy: e.target.value as any })}
              className="text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

            {hasActiveFilters && (
              <button
                id="reset-filters-btn"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-bold text-slate-600 hover:text-rose-600 bg-slate-100 hover:bg-rose-50 rounded-xl transition-colors"
                title="Reset all filters"
              >
                <RotateCcw className="w-3 h-3" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filter Category Pills */}
      <div>
        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
          Vehicle Category
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const active = filters.category === cat;
            return (
              <button
                key={cat}
                id={`filter-cat-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => onChange({ ...filters, category: cat })}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  active
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Transmission, Fuel and Seating filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
        {/* Transmission */}
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
            Transmission
          </label>
          <div className="flex gap-1.5">
            {transmissions.map((t) => (
              <button
                key={t}
                id={`filter-trans-${t.toLowerCase()}`}
                onClick={() => onChange({ ...filters, transmission: t })}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
                  filters.transmission === t
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Fuel */}
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
            Fuel Type
          </label>
          <div className="flex gap-1.5">
            {fuels.map((f) => (
              <button
                key={f}
                id={`filter-fuel-${f.toLowerCase()}`}
                onClick={() => onChange({ ...filters, fuel: f })}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
                  filters.fuel === f
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Seating */}
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
            Seating Capacity
          </label>
          <select
            id="filter-seating-select"
            value={filters.seats}
            onChange={(e) => onChange({ ...filters, seats: e.target.value })}
            className="w-full text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="All">All Capacities</option>
            <option value="4">4 Seater (Thar)</option>
            <option value="5">5 Seater (Hatchback/Sedan/SUV)</option>
            <option value="7">7 Seater (Innova / Ertiga)</option>
          </select>
        </div>
      </div>
    </div>
  );
}

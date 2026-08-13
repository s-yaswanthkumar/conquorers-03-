import React from 'react';
import { MapPin, Calendar, Users, ArrowRightLeft, Search } from 'lucide-react';
import { CITIES } from '../../data/flights';

export default function FlightSearchCard({
  searchParams,
  setSearchParams,
  onSearch
}) {
  const handleSwapCities = () => {
    setSearchParams(prev => ({
      ...prev,
      origin: prev.destination,
      destination: prev.origin
    }));
  };

  return (
    <div className="glass-panel p-6 rounded-3xl border border-white/15 shadow-2xl space-y-5 backdrop-blur-2xl">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
          <Search className="w-5 h-5 text-cyan-400" />
          <span>Flight Explorer</span>
        </h2>
        <span className="text-xs text-cyan-400 font-mono bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-400/20">
          SPATIAL SEARCH
        </span>
      </div>

      {/* ORIGIN & DESTINATION SELECTORS */}
      <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
        {/* Origin */}
        <div className="md:col-span-5 glass-card p-3 rounded-2xl border border-white/10 space-y-1">
          <label className="text-[10px] uppercase font-mono text-slate-400 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-cyan-400" /> FROM (ORIGIN)
          </label>
          <select
            value={searchParams.origin}
            onChange={(e) => setSearchParams({ ...searchParams, origin: e.target.value })}
            className="w-full bg-transparent text-white font-semibold text-sm focus:outline-none cursor-pointer"
          >
            {Object.keys(CITIES).map(key => (
              <option key={`orig-${key}`} value={key} className="bg-slate-900 text-white">
                {CITIES[key].name} ({CITIES[key].code}) - {CITIES[key].country}
              </option>
            ))}
          </select>
        </div>

        {/* Swap Button */}
        <div className="md:col-span-1 flex justify-center">
          <button
            onClick={handleSwapCities}
            className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-cyan-400 hover:text-white hover:bg-cyan-500/20 border border-white/10 transition-all hover:scale-110"
            title="Swap locations"
          >
            <ArrowRightLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Destination */}
        <div className="md:col-span-5 glass-card p-3 rounded-2xl border border-white/10 space-y-1">
          <label className="text-[10px] uppercase font-mono text-slate-400 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-amber-400" /> TO (DESTINATION)
          </label>
          <select
            value={searchParams.destination}
            onChange={(e) => setSearchParams({ ...searchParams, destination: e.target.value })}
            className="w-full bg-transparent text-white font-semibold text-sm focus:outline-none cursor-pointer"
          >
            {Object.keys(CITIES).map(key => (
              <option key={`dest-${key}`} value={key} className="bg-slate-900 text-white">
                {CITIES[key].name} ({CITIES[key].code}) - {CITIES[key].country}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* DATES & PASSENGERS & CLASS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Date */}
        <div className="glass-card p-3 rounded-2xl border border-white/10 space-y-1">
          <label className="text-[10px] uppercase font-mono text-slate-400 flex items-center gap-1">
            <Calendar className="w-3 h-3 text-cyan-400" /> DEPARTURE DATE
          </label>
          <input
            type="date"
            value={searchParams.departureDate}
            onChange={(e) => setSearchParams({ ...searchParams, departureDate: e.target.value })}
            className="w-full bg-transparent text-white font-semibold text-xs focus:outline-none cursor-pointer"
          />
        </div>

        {/* Passengers */}
        <div className="glass-card p-3 rounded-2xl border border-white/10 space-y-1">
          <label className="text-[10px] uppercase font-mono text-slate-400 flex items-center gap-1">
            <Users className="w-3 h-3 text-cyan-400" /> PASSENGERS
          </label>
          <select
            value={searchParams.passengers}
            onChange={(e) => setSearchParams({ ...searchParams, passengers: parseInt(e.target.value) })}
            className="w-full bg-transparent text-white font-semibold text-xs focus:outline-none cursor-pointer"
          >
            {[1, 2, 3, 4, 5, 6].map(num => (
              <option key={num} value={num} className="bg-slate-900 text-white">
                {num} {num === 1 ? 'Adult Passenger' : 'Adult Passengers'}
              </option>
            ))}
          </select>
        </div>

        {/* Cabin Class */}
        <div className="glass-card p-3 rounded-2xl border border-white/10 space-y-1">
          <label className="text-[10px] uppercase font-mono text-slate-400 flex items-center gap-1">
            CABIN CLASS
          </label>
          <select
            value={searchParams.cabinClass}
            onChange={(e) => setSearchParams({ ...searchParams, cabinClass: e.target.value })}
            className="w-full bg-transparent text-white font-semibold text-xs focus:outline-none cursor-pointer"
          >
            <option value="economy" className="bg-slate-900 text-white">Economy Class</option>
            <option value="business" className="bg-slate-900 text-white">Business Suite</option>
            <option value="first" className="bg-slate-900 text-white">First Class Suite</option>
          </select>
        </div>
      </div>

      {/* SEARCH SUBMIT BUTTON */}
      <button
        onClick={onSearch}
        className="w-full py-3.5 rounded-2xl neon-btn-primary flex items-center justify-center space-x-2 text-sm uppercase tracking-wider font-bold shadow-lg shadow-cyan-500/25 transition-transform hover:scale-[1.02]"
      >
        <Search className="w-4 h-4" />
        <span>Find Spatial Flights</span>
      </button>
    </div>
  );
}

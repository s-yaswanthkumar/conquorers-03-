import React from 'react';
import { Plane, Clock, ShieldCheck, Check, Sparkles } from 'lucide-react';
import { CURRENCIES } from '../../data/flights';

export default function FlightResultsList({
  flights = [],
  selectedFlight,
  onSelectFlight,
  currency = 'USD'
}) {
  const curr = CURRENCIES[currency] || CURRENCIES.USD;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 font-mono flex items-center gap-2">
          <Plane className="w-4 h-4 text-cyan-400" /> Available Flight Routes ({flights.length})
        </h3>
        <span className="text-[11px] text-slate-400 font-mono">REAL-TIME SEAT SYNC</span>
      </div>

      <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
        {flights.map((flight) => {
          const isSelected = selectedFlight?.id === flight.id;
          const convertedPrice = Math.round(flight.basePrice * curr.rate);

          return (
            <div
              key={flight.id}
              onClick={() => onSelectFlight(flight)}
              className={`p-4 rounded-2xl glass-card cursor-pointer border transition-all ${
                isSelected
                  ? 'border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/20'
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-cyan-400 font-mono bg-cyan-500/20 px-2.5 py-0.5 rounded-full border border-cyan-400/30">
                    {flight.flightNumber}
                  </span>
                  <span className="text-xs font-semibold text-white">{flight.airline}</span>
                </div>
                <span className="text-[11px] text-slate-400 font-mono">{flight.aircraft}</span>
              </div>

              {/* ROUTE TIMELINE */}
              <div className="grid grid-cols-7 gap-2 items-center text-center my-3">
                {/* Departure */}
                <div className="col-span-2 text-left">
                  <p className="text-lg font-extrabold text-white font-mono leading-none">{flight.departureTime}</p>
                  <p className="text-xs font-bold text-slate-300 mt-1">{flight.origin.code}</p>
                  <p className="text-[10px] text-slate-400">{flight.origin.name}</p>
                </div>

                {/* Duration Line */}
                <div className="col-span-3 space-y-1">
                  <span className="text-[10px] text-cyan-300 font-mono flex items-center justify-center gap-1">
                    <Clock className="w-3 h-3" /> {flight.duration}
                  </span>
                  <div className="relative flex items-center justify-center">
                    <div className="w-full h-0.5 bg-gradient-to-r from-cyan-500 via-sky-400 to-amber-400"></div>
                    <Plane className="w-3.5 h-3.5 text-cyan-400 absolute transform rotate-90" />
                  </div>
                  <span className="text-[9px] text-slate-400 uppercase tracking-wide">{flight.type}</span>
                </div>

                {/* Arrival */}
                <div className="col-span-2 text-right">
                  <p className="text-lg font-extrabold text-white font-mono leading-none">{flight.arrivalTime}</p>
                  <p className="text-xs font-bold text-slate-300 mt-1">{flight.destination.code}</p>
                  <p className="text-[10px] text-slate-400">{flight.destination.name}</p>
                </div>
              </div>

              {/* FOOTER & FARE PRICE */}
              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <div className="flex items-center space-x-2 text-[10px] text-slate-400">
                  <span className="bg-white/5 px-2 py-0.5 rounded border border-white/10">{flight.carbonOffset}</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> {flight.onTimeRate} On-Time
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block font-mono">FROM</span>
                    <span className="text-lg font-extrabold text-cyan-400 font-mono">
                      {curr.symbol}{convertedPrice}
                    </span>
                  </div>

                  <button
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-cyan-400 text-slate-950 flex items-center gap-1'
                        : 'glass-button border border-cyan-400/40 text-cyan-300 hover:bg-cyan-500/20'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Selected
                      </>
                    ) : (
                      'Select Seat'
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

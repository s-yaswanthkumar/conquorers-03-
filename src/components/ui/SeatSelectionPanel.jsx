import React from 'react';
import { Armchair, Wifi, Tv, Zap, Compass, CheckCircle2, AlertCircle } from 'lucide-react';
import { CURRENCIES } from '../../data/flights';

export default function SeatSelectionPanel({
  selectedSeat,
  hoveredSeat,
  currency = 'USD'
}) {
  const curr = CURRENCIES[currency] || CURRENCIES.USD;
  const activeSeat = selectedSeat || hoveredSeat;

  if (!activeSeat) {
    return (
      <div className="glass-panel p-5 rounded-3xl border border-white/10 shadow-xl space-y-3 text-center">
        <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center mx-auto text-cyan-400">
          <Armchair className="w-6 h-6 animate-pulse" />
        </div>
        <h4 className="text-sm font-bold text-white">Interactive 3D Cabin Explorer</h4>
        <p className="text-xs text-slate-400">
          Hover over or click any seat in the 3D cabin grid to inspect legroom, amenities, and assign your seat.
        </p>
      </div>
    );
  }

  const convertedAddon = Math.round(activeSeat.priceAddon * curr.rate);
  const isSelected = selectedSeat?.id === activeSeat.id;

  return (
    <div className={`glass-panel p-5 rounded-3xl border shadow-2xl space-y-4 transition-all ${
      isSelected ? 'border-cyan-400 bg-cyan-500/10' : 'border-white/15'
    }`}>
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center font-mono font-extrabold text-slate-950 text-base shadow-lg shadow-cyan-500/30">
            {activeSeat.id}
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-white capitalize leading-tight">
              {activeSeat.class} Class Suite
            </h4>
            <p className="text-[11px] text-cyan-300 font-mono">
              ROW {activeSeat.row} • SEAT {activeSeat.col}
            </p>
          </div>
        </div>

        <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full uppercase ${
          activeSeat.status === 'occupied'
            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
            : isSelected
            ? 'bg-cyan-400 text-slate-950 font-extrabold'
            : 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/30'
        }`}>
          {activeSeat.status === 'occupied' ? 'Occupied' : isSelected ? 'Assigned' : 'Available'}
        </span>
      </div>

      {/* LEGROOM & PITCH */}
      <div className="glass-card p-3 rounded-2xl border border-white/10 space-y-1">
        <span className="text-[10px] uppercase font-mono text-slate-400 block">Legroom & Ergonomics</span>
        <p className="text-xs font-semibold text-slate-200">{activeSeat.legroom}</p>
      </div>

      {/* AMENITIES BADGES */}
      <div className="space-y-1.5">
        <span className="text-[10px] uppercase font-mono text-slate-400 block">In-Flight Amenities</span>
        <div className="flex flex-wrap gap-1.5">
          {activeSeat.features.map((feat, idx) => (
            <span
              key={idx}
              className="text-[10px] glass-pill px-2.5 py-1 rounded-lg border border-white/10 text-slate-300 flex items-center gap-1"
            >
              <CheckCircle2 className="w-3 h-3 text-cyan-400" />
              {feat}
            </span>
          ))}
        </div>
      </div>

      {/* PRICE ADD-ON */}
      <div className="flex items-center justify-between pt-2 border-t border-white/10">
        <span className="text-xs text-slate-400 font-mono">Seat Class Add-on</span>
        <span className="text-sm font-extrabold text-cyan-400 font-mono">
          {convertedAddon > 0 ? `+${curr.symbol}${convertedAddon}` : 'INCLUDED'}
        </span>
      </div>
    </div>
  );
}

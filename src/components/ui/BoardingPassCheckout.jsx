import React, { useState } from 'react';
import { Ticket, Luggage, Coffee, Sparkles, Shield, ArrowRight } from 'lucide-react';
import { CURRENCIES } from '../../data/flights';

export default function BoardingPassCheckout({
  selectedFlight,
  selectedSeat,
  currency = 'USD',
  passengers = 1,
  onConfirmBooking
}) {
  const curr = CURRENCIES[currency] || CURRENCIES.USD;

  // Baggage tier state
  const [baggageTier, setBaggageTier] = useState('carry'); // 'carry' | 'checked' | 'heavy'

  // VIP Add-ons states
  const [addOns, setAddOns] = useState({
    priorityBoarding: false,
    skyLounge: false,
    gourmetMeal: false
  });

  const toggleAddOn = (key) => {
    setAddOns(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Base flight price
  const basePrice = selectedFlight ? selectedFlight.basePrice : 0;
  // Seat addon
  const seatAddon = selectedSeat ? selectedSeat.priceAddon : 0;
  // Baggage addon
  const baggageFee = baggageTier === 'checked' ? 35 : baggageTier === 'heavy' ? 65 : 0;
  // Addons fee
  const addOnsFee =
    (addOns.priorityBoarding ? 25 : 0) +
    (addOns.skyLounge ? 45 : 0) +
    (addOns.gourmetMeal ? 30 : 0);

  const subtotalUSD = (basePrice + seatAddon + baggageFee + addOnsFee) * passengers;
  const totalConverted = Math.round(subtotalUSD * curr.rate);

  return (
    <div className="glass-panel p-6 rounded-3xl border border-white/20 shadow-2xl space-y-6 backdrop-blur-2xl">
      {/* CARD HEADER */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-rose-500 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-500/20">
            <Ticket className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white">Boarding Summary</h3>
            <p className="text-xs text-slate-400 font-mono">SPATIAL TICKET CHECKOUT</p>
          </div>
        </div>

        <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-400/30">
          GATE 14B
        </span>
      </div>

      {/* SELECTED FLIGHT SUMMARY */}
      {selectedFlight ? (
        <div className="glass-card p-4 rounded-2xl border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-cyan-400 font-mono">{selectedFlight.flightNumber}</span>
            <span className="text-xs text-slate-300 font-mono">{selectedFlight.aircraft}</span>
          </div>
          <div className="flex items-center justify-between text-sm font-bold text-white">
            <span>{selectedFlight.origin.name} ({selectedFlight.origin.code})</span>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
            <span>{selectedFlight.destination.name} ({selectedFlight.destination.code})</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-white/5 font-mono">
            <span>Departure: {selectedFlight.departureTime}</span>
            <span>Duration: {selectedFlight.duration}</span>
          </div>
        </div>
      ) : (
        <div className="text-xs text-amber-300 glass-card p-3 rounded-xl">Please select a flight route first.</div>
      )}

      {/* SEAT ASSIGNMENT BADGE */}
      <div className="flex items-center justify-between glass-card p-3 rounded-2xl border border-white/10">
        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400 font-mono">Assigned Seat:</span>
          {selectedSeat ? (
            <span className="text-xs font-extrabold text-cyan-400 font-mono bg-cyan-500/20 px-2.5 py-0.5 rounded-md border border-cyan-400/40">
              {selectedSeat.id} ({selectedSeat.class.toUpperCase()})
            </span>
          ) : (
            <span className="text-xs text-amber-400 italic">No seat selected yet (auto-assigned)</span>
          )}
        </div>
      </div>

      {/* BAGGAGE ALLOWANCE SELECTOR */}
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono flex items-center gap-1.5">
          <Luggage className="w-4 h-4 text-cyan-400" /> Baggage Allowance
        </label>
        <div className="grid grid-cols-3 gap-2 text-[11px]">
          <button
            onClick={() => setBaggageTier('carry')}
            className={`p-2.5 rounded-xl border text-center font-semibold transition-all ${
              baggageTier === 'carry'
                ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300 font-bold'
                : 'glass-card border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            Carry-On (Incl.)
          </button>
          <button
            onClick={() => setBaggageTier('checked')}
            className={`p-2.5 rounded-xl border text-center font-semibold transition-all ${
              baggageTier === 'checked'
                ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300 font-bold'
                : 'glass-card border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            +1 Checked Bag (+{curr.symbol}{Math.round(35 * curr.rate)})
          </button>
          <button
            onClick={() => setBaggageTier('heavy')}
            className={`p-2.5 rounded-xl border text-center font-semibold transition-all ${
              baggageTier === 'heavy'
                ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300 font-bold'
                : 'glass-card border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            +2 Heavy Bags (+{curr.symbol}{Math.round(65 * curr.rate)})
          </button>
        </div>
      </div>

      {/* VIP ADD-ONS TOGGLES */}
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-400" /> In-Flight Enhancements
        </label>
        <div className="space-y-1.5 text-xs">
          <div
            onClick={() => toggleAddOn('priorityBoarding')}
            className={`p-2.5 rounded-xl glass-card border flex items-center justify-between cursor-pointer transition-all ${
              addOns.priorityBoarding ? 'border-amber-400 bg-amber-500/10' : 'border-white/10'
            }`}
          >
            <span className="text-slate-200">Priority Sky Boarding & Fast Track</span>
            <span className="font-mono font-bold text-amber-400">+{curr.symbol}{Math.round(25 * curr.rate)}</span>
          </div>

          <div
            onClick={() => toggleAddOn('skyLounge')}
            className={`p-2.5 rounded-xl glass-card border flex items-center justify-between cursor-pointer transition-all ${
              addOns.skyLounge ? 'border-amber-400 bg-amber-500/10' : 'border-white/10'
            }`}
          >
            <span className="text-slate-200">VIP Sky Lounge & Spa Access</span>
            <span className="font-mono font-bold text-amber-400">+{curr.symbol}{Math.round(45 * curr.rate)}</span>
          </div>

          <div
            onClick={() => toggleAddOn('gourmetMeal')}
            className={`p-2.5 rounded-xl glass-card border flex items-center justify-between cursor-pointer transition-all ${
              addOns.gourmetMeal ? 'border-amber-400 bg-amber-500/10' : 'border-white/10'
            }`}
          >
            <span className="text-slate-200">Chef-Curated Gourmet Dining</span>
            <span className="font-mono font-bold text-amber-400">+{curr.symbol}{Math.round(30 * curr.rate)}</span>
          </div>
        </div>
      </div>

      {/* PRICE BREAKDOWN & CONFIRM CTA */}
      <div className="pt-4 border-t border-white/15 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-mono block">TOTAL FARE ({passengers} {passengers === 1 ? 'PASSENGER' : 'PASSENGERS'})</span>
            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300 font-mono">
              {curr.symbol}{totalConverted}
            </span>
          </div>

          <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1 font-mono">
            <Shield className="w-3 h-3" /> BEST FARE GUARANTEE
          </span>
        </div>

        <button
          onClick={() => {
            const bookingDetails = {
              flight: selectedFlight,
              seat: selectedSeat,
              passengers,
              totalAmount: totalConverted,
              currency: curr,
              baggageTier,
              addOns,
              pnr: `AE-${Math.floor(100000 + Math.random() * 900000)}`
            };
            onConfirmBooking(bookingDetails);
          }}
          className="w-full py-4 rounded-2xl neon-btn-amber flex items-center justify-center space-x-2 text-sm uppercase tracking-widest font-extrabold shadow-xl transition-transform hover:scale-[1.02]"
        >
          <Sparkles className="w-5 h-5 text-slate-950" />
          <span>Confirm Booking & Issue Ticket</span>
        </button>
      </div>
    </div>
  );
}

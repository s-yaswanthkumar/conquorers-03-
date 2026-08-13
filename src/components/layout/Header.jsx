import React from 'react';
import { Plane, Globe2, ShieldCheck, User, Sparkles } from 'lucide-react';
import { CURRENCIES } from '../../data/flights';

export default function Header({ currency, setCurrency }) {
  return (
    <header className="sticky top-4 z-40 px-4 md:px-8 max-w-7xl mx-auto w-full">
      <div className="glass-panel rounded-2xl px-6 py-4 flex items-center justify-between shadow-2xl border border-white/20 backdrop-blur-2xl">
        
        {/* BRAND LOGO - CREW LOUNGE THEME */}
        <div className="flex items-center space-x-3 cursor-pointer group">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-400 via-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:scale-105 transition-transform">
            <Plane className="w-6 h-6 text-slate-950 transform -rotate-45" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-wider text-white font-sans flex items-center gap-2">
              AETHER <span className="text-amber-400 text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 font-mono flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" /> CREW DECK
              </span>
            </h1>
            <p className="text-[11px] text-cyan-300 font-mono tracking-widest uppercase">SPATIAL AVIATION SYSTEM</p>
          </div>
        </div>

        {/* STATUS & CONTROLS */}
        <div className="flex items-center space-x-4">
          
          {/* CURRENCY SELECTOR */}
          <div className="flex items-center space-x-1 glass-pill px-3.5 py-1.5 rounded-xl border border-white/20 text-xs">
            <Globe2 className="w-4 h-4 text-cyan-400" />
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-transparent text-slate-100 font-mono focus:outline-none cursor-pointer font-bold"
            >
              {Object.keys(CURRENCIES).map((curr) => (
                <option key={curr} value={curr} className="bg-slate-900 text-white">
                  {curr} ({CURRENCIES[curr].symbol})
                </option>
              ))}
            </select>
          </div>

          {/* CREW COMMANDER BADGE */}
          <div className="hidden md:flex items-center space-x-2 glass-pill px-3.5 py-1.5 rounded-xl border border-amber-500/30 text-xs text-amber-300">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span className="font-bold tracking-wide">COMMANDER SUITE</span>
          </div>

          {/* USER PROFILE */}
          <div className="flex items-center space-x-3 glass-pill p-1.5 pr-4 rounded-xl border border-white/20 hover:border-cyan-400/50 cursor-pointer transition-all">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-amber-400 to-rose-500 flex items-center justify-center text-slate-950 font-bold text-xs shadow-md">
              <User className="w-4 h-4 text-slate-950" />
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-bold text-white leading-tight">Capt. Alex Vance</p>
              <p className="text-[10px] text-cyan-300 font-mono">CREW ID #984-X</p>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}

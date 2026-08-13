import React from 'react';
import { Armchair, Sparkles } from 'lucide-react';

export default function SeatLegend({ classFilter, setClassFilter }) {
  return (
    <div className="glass-panel p-4 rounded-2xl border border-white/10 shadow-xl space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono flex items-center gap-2">
          <Armchair className="w-4 h-4 text-cyan-400" /> Seat Grid Legend
        </h4>
        <span className="text-[10px] text-cyan-400 font-mono">3D INTERACTIVE</span>
      </div>

      {/* CLASS FILTER TABS */}
      <div className="grid grid-cols-4 gap-1 p-1 glass-card rounded-xl border border-white/10 text-[11px]">
        {['all', 'first', 'business', 'economy'].map((cls) => (
          <button
            key={cls}
            onClick={() => setClassFilter(cls)}
            className={`py-1 rounded-lg uppercase font-mono font-semibold transition-all ${
              classFilter === cls
                ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {cls}
          </button>
        ))}
      </div>

      {/* STATUS INDICATORS */}
      <div className="grid grid-cols-3 gap-2 text-center text-[11px] pt-1 font-mono">
        <div className="flex items-center space-x-2 glass-card p-2 rounded-xl border border-white/10">
          <span className="w-3.5 h-3.5 rounded-md bg-sky-500/50 border border-cyan-400"></span>
          <span className="text-slate-300">Available</span>
        </div>
        <div className="flex items-center space-x-2 glass-card p-2 rounded-xl border border-cyan-400 bg-cyan-500/20 shadow-sm shadow-cyan-400/50">
          <span className="w-3.5 h-3.5 rounded-md bg-cyan-400 animate-pulse"></span>
          <span className="text-cyan-300 font-bold">Selected</span>
        </div>
        <div className="flex items-center space-x-2 glass-card p-2 rounded-xl border border-white/10 opacity-60">
          <span className="w-3.5 h-3.5 rounded-md bg-slate-700 border border-slate-600"></span>
          <span className="text-slate-400">Occupied</span>
        </div>
      </div>
    </div>
  );
}

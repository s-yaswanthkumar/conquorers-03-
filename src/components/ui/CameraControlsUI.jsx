import React from 'react';
import { Plane, Globe, Armchair, Film } from 'lucide-react';

export default function CameraControlsUI({ viewMode, setViewMode }) {
  return (
    <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-30 max-w-[95%]">
      <div className="glass-panel p-2 rounded-2xl flex items-center space-x-1.5 border border-amber-400/40 shadow-2xl backdrop-blur-xl">
        
        {/* EXTERIOR 3D VIEW BUTTON */}
        <button
          onClick={() => setViewMode('exterior')}
          className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl font-medium text-xs transition-all ${
            viewMode === 'exterior'
              ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 font-bold shadow-lg shadow-cyan-500/30 scale-105'
              : 'text-slate-300 hover:text-white hover:bg-white/10'
          }`}
        >
          <Plane className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Aircraft 3D</span>
        </button>

        {/* ROUTE GLOBE 3D BUTTON */}
        <button
          onClick={() => setViewMode('globe')}
          className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl font-medium text-xs transition-all ${
            viewMode === 'globe'
              ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 font-bold shadow-lg shadow-cyan-500/30 scale-105'
              : 'text-slate-300 hover:text-white hover:bg-white/10'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Route Globe</span>
        </button>

        {/* CABIN SEAT MAP 3D BUTTON */}
        <button
          onClick={() => setViewMode('cabin')}
          className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl font-medium text-xs transition-all ${
            viewMode === 'cabin'
              ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 font-bold shadow-lg shadow-cyan-500/30 scale-105'
              : 'text-slate-300 hover:text-white hover:bg-white/10'
          }`}
        >
          <Armchair className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">3D Seats</span>
        </button>

        {/* FOREGROUND CREW VIDEO BUTTON */}
        <button
          onClick={() => setViewMode('video')}
          className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl font-medium text-xs transition-all ${
            viewMode === 'video'
              ? 'bg-gradient-to-r from-amber-400 to-rose-500 text-slate-950 font-extrabold shadow-lg shadow-amber-500/40 scale-105'
              : 'text-amber-300 hover:text-white hover:bg-amber-500/20 border border-amber-400/30'
          }`}
        >
          <Film className="w-3.5 h-3.5 text-slate-950 fill-current" />
          <span>Crew Video In Front</span>
        </button>

      </div>
    </div>
  );
}

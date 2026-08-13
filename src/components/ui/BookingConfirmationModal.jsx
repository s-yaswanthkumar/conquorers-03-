import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle, Download, Printer, Plane, QrCode, X, Calendar, MapPin } from 'lucide-react';

export default function BookingConfirmationModal({ bookingDetails, onClose }) {
  useEffect(() => {
    // Fire celebratory confetti burst upon modal launch!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, []);

  if (!bookingDetails) return null;

  const { flight, seat, totalAmount, currency, pnr } = bookingDetails;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl glass-panel p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl space-y-6 text-slate-100 max-h-[90vh] overflow-y-auto">
        
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full glass-card flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* SUCCESS ICON HEADER */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-400 to-teal-500 flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/30">
            <CheckCircle className="w-8 h-8 text-slate-950" />
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide">Flight Confirmed!</h2>
          <p className="text-xs text-cyan-400 font-mono">PNR REFERENCE: {pnr}</p>
        </div>

        {/* DIGITAL BOARDING PASS PREVIEW CARD */}
        <div className="glass-card rounded-2xl p-6 border border-white/15 bg-gradient-to-br from-slate-900/90 to-slate-950/90 space-y-6 shadow-xl">
          
          {/* AIRLINE TOP BAR */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center space-x-2">
              <Plane className="w-5 h-5 text-cyan-400" />
              <span className="font-extrabold text-sm tracking-wider text-white">AETHER AIRWAYS</span>
            </div>
            <span className="text-xs font-mono text-cyan-300 bg-cyan-500/20 px-3 py-1 rounded-full border border-cyan-400/30">
              BOARDING PASS
            </span>
          </div>

          {/* PASSENGER & FLIGHT ROUTE DETAILS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 font-mono uppercase block">PASSENGER</span>
              <span className="font-bold text-white">Alex Vance</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-mono uppercase block">FLIGHT NO.</span>
              <span className="font-bold text-cyan-400 font-mono">{flight?.flightNumber || 'AE-701'}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-mono uppercase block">GATE / ZONE</span>
              <span className="font-bold text-white">14B / ZONE 1</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-mono uppercase block">ASSIGNED SEAT</span>
              <span className="font-extrabold text-amber-400 font-mono text-sm">
                {seat ? `${seat.id} (${seat.class.toUpperCase()})` : '1A (FIRST)'}
              </span>
            </div>
          </div>

          {/* ROUTE BANNER */}
          <div className="flex items-center justify-between glass-card p-4 rounded-xl border border-white/10 bg-white/5">
            <div>
              <p className="text-xl font-black text-white font-mono">{flight?.origin.code || 'JFK'}</p>
              <p className="text-[11px] text-slate-400">{flight?.origin.name || 'New York'}</p>
            </div>

            <div className="text-center px-4">
              <Plane className="w-5 h-5 text-cyan-400 mx-auto transform rotate-90" />
              <p className="text-[10px] text-cyan-300 font-mono mt-1">{flight?.duration || '7h 15m'}</p>
            </div>

            <div className="text-right">
              <p className="text-xl font-black text-white font-mono">{flight?.destination.code || 'LHR'}</p>
              <p className="text-[11px] text-slate-400">{flight?.destination.name || 'London'}</p>
            </div>
          </div>

          {/* BARCODE / QR CODE FOOTER */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-dashed border-white/20 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-16 h-16 bg-white p-1 rounded-xl flex items-center justify-center">
                <QrCode className="w-14 h-14 text-slate-950" />
              </div>
              <div className="text-left text-[11px]">
                <p className="font-mono text-slate-300">TOTAL FARE PAID: {currency?.symbol}{totalAmount}</p>
                <p className="text-slate-400">Status: Confirmed & Ticketed</p>
                <p className="text-cyan-400 font-mono">SECURITY CODE: 9840219-X</p>
              </div>
            </div>

            {/* BARCODE GRAPHIC */}
            <div className="w-full sm:w-auto h-10 bg-white/10 rounded-lg p-2 flex items-center justify-center space-x-1 font-mono text-[9px] text-slate-400">
              ||||| | |||| |||||| ||| ||||||| ||| ||| ||||
            </div>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => window.print()}
            className="py-3 rounded-xl glass-card border border-white/20 text-slate-200 hover:text-white hover:bg-white/10 font-bold text-xs flex items-center justify-center gap-2 transition-all"
          >
            <Printer className="w-4 h-4 text-cyan-400" />
            <span>Print Boarding Pass</span>
          </button>

          <button
            onClick={onClose}
            className="py-3 rounded-xl neon-btn-primary font-bold text-xs flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Done & Save Ticket</span>
          </button>
        </div>

      </div>
    </div>
  );
}

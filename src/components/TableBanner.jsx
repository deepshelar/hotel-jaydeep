import React from 'react';
import { MapPin, Phone, Clock, UserCheck, ShieldCheck, Sparkles, QrCode, ArrowRight } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelInfo';

export default function TableBanner({ tableNumber, onOpenOrderPage, onOpenTableModal }) {
  // Determine table section
  let sectionName = "Bar & Lounge";
  let sectionColor = "bg-amber-500/20 text-amber-300 border-amber-500/30";
  const num = parseInt(tableNumber, 10);
  if (num >= 9 && num <= 16) {
    sectionName = "AC Family Restaurant";
    sectionColor = "bg-emerald-500/20 text-emerald-300 border-emerald-500/30";
  } else if (num >= 17) {
    sectionName = "Garden Restaurant";
    sectionColor = "bg-cyan-500/20 text-cyan-300 border-cyan-500/30";
  }

  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
      <div className="glass-panel-glow rounded-2xl p-4 sm:p-5 relative overflow-hidden">
        {/* Background glow spot */}
        <div className="absolute right-0 top-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          {/* Left Table Identity */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex flex-col items-center justify-center shadow-lg shadow-amber-500/20 text-stone-950 font-black">
              <span className="text-[10px] uppercase font-bold tracking-wider leading-none text-stone-900">Table</span>
              <span className="text-2xl sm:text-3xl font-black leading-none">{tableNumber || '1'}</span>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${sectionColor}`}>
                  {sectionName}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[11px] bg-zinc-800 text-zinc-300 border border-zinc-700 flex items-center gap-1">
                  <QrCode className="w-3 h-3 text-amber-400" />
                  Table #{tableNumber || '1'} Active
                </span>
              </div>
              <p className="text-xs text-zinc-300 mt-1">
                Seated at Hotel Jaydeep. Ready to order food or drinks?
              </p>
            </div>
          </div>

          {/* Right Action: Button to open separate order form page */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenOrderPage}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition active:scale-95"
            >
              <span>✍️ Open Table #{tableNumber || '1'} Order Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href={`tel:${HOTEL_INFO.phone}`}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900 text-xs text-amber-300 border border-zinc-800 hover:border-amber-500/40 transition"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{HOTEL_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

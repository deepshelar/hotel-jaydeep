import React from 'react';
import { Beer, Utensils, Sparkles, MapPin, Phone, ShieldCheck, Flame } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelInfo';

export default function HeroBanner({ onReplayAnimation, onOpenTableModal, tableNumber }) {
  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2 select-none">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#17130e] via-[#1a1824] to-[#0e0e14] border border-amber-500/25 p-6 sm:p-8 lg:p-10 shadow-2xl">
        {/* Glow ambient background elements */}
        <div className="absolute -right-16 -top-16 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-80 h-80 bg-yellow-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Left Text */}
          <div className="max-w-2xl text-center lg:text-left space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Chilled Beers • Desi Tandoor • Gavran Handi Special</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif-title text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-yellow-300 to-amber-500">
              {HOTEL_INFO.name}
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 font-medium leading-relaxed">
              Welcome to <span className="text-amber-300 font-semibold">{HOTEL_INFO.tagline}</span> in Astagaon, Rahata. 
              Enjoy ice chilled beers, fresh non-veg starters, and family dining. Scan your table QR code to order instantly from your phone!
            </p>

            {/* Quick feature tags */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-black/40 text-zinc-300 border border-zinc-800 flex items-center gap-1.5">
                <Beer className="w-3.5 h-3.5 text-amber-400" />
                Kingfisher, Tuborg, Budweiser & Spirits
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-black/40 text-zinc-300 border border-zinc-800 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-red-400" />
                Special Chicken & Mutton Handi
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-black/40 text-zinc-300 border border-zinc-800 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Separate AC Family Hall
              </span>
            </div>
          </div>

          {/* Right Action Badge / Fast Access */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-3 w-full lg:w-auto shrink-0">
            {/* Table Badge */}
            <div className="w-full sm:w-auto p-4 rounded-2xl bg-black/50 border border-amber-500/30 text-center flex flex-col items-center">
              <span className="text-[10px] uppercase font-bold text-zinc-400">Current Table</span>
              <span className="text-3xl font-black text-amber-300">#{tableNumber || '1'}</span>
              <button
                onClick={onOpenTableModal}
                className="mt-1 text-[11px] text-amber-400 hover:underline"
              >
                Change Table
              </button>
            </div>

            {/* Watch Pour Animation again */}
            <button
              onClick={onReplayAnimation}
              className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 hover:text-white text-xs font-bold transition flex items-center justify-center gap-2"
            >
              <Beer className="w-4 h-4 text-amber-400" />
              <span>Watch Beer Pour Animation</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

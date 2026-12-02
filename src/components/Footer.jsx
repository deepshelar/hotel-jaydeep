import React from 'react';
import { MapPin, Phone, Clock, User, Shield, Beer, Heart } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelInfo';

export default function Footer({ onOpenAdmin, onOpenQRGenerator, onReplayAnimation }) {
  return (
    <footer className="mt-16 border-t border-amber-500/20 bg-[#09090e] text-zinc-400 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-stone-950">
                <Beer className="w-5 h-5 text-stone-950" />
              </div>
              <span className="text-xl font-bold font-serif-title text-amber-300">
                {HOTEL_INFO.name}
              </span>
            </div>
            <p className="text-xs text-amber-200/80 font-medium tracking-wide uppercase">
              {HOTEL_INFO.tagline}
            </p>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Ahmednagar's premier destination for chilled beers, signature Gavran chicken & mutton handi, tandoori starters and peaceful family dining.
            </p>
          </div>

          {/* Contact & Location Col */}
          <div className="space-y-2.5 text-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
              Contact & Location
            </h4>
            <div className="flex items-start gap-2">
              <User className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Owner: <strong className="text-zinc-200">{HOTEL_INFO.owner}</strong></span>
            </div>
            <div className="flex items-start gap-2">
              <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <a href={`tel:${HOTEL_INFO.phone}`} className="hover:text-amber-300 text-zinc-200 font-semibold transition">
                {HOTEL_INFO.phoneDisplay}
              </a>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span className="text-zinc-300 leading-tight">
                {HOTEL_INFO.address.full}
              </span>
            </div>
          </div>

          {/* Dining Sections & Hours */}
          <div className="space-y-2.5 text-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
              Sections & Timings
            </h4>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{HOTEL_INFO.timings}</span>
            </div>
            <ul className="space-y-1 text-zinc-400 pt-1">
              <li>🍺 Chilled AC Bar Lounge (Tables 1-8)</li>
              <li>👨‍👩‍👧‍👦 Separate AC Family Hall (Tables 9-16)</li>
              <li>🌿 Open Garden Seating (Tables 17-24)</li>
            </ul>
          </div>

          {/* Quick Staff & Tools */}
          <div className="space-y-2.5 text-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
              Hotel Jaydeep Portals
            </h4>
            <div className="flex flex-col gap-2">
              <button
                onClick={onOpenQRGenerator}
                className="text-left px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-amber-300 transition"
              >
                🖨️ Table QR Code Generator
              </button>
              <button
                onClick={onOpenAdmin}
                className="text-left px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-amber-300 transition"
              >
                🔐 Staff Billing POS System
              </button>
              <button
                onClick={onReplayAnimation}
                className="text-left px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-amber-300 transition"
              >
                🍺 Beer Pour Intro Animation
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-10 pt-6 border-t border-zinc-800/80 text-center text-xs text-zinc-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} {HOTEL_INFO.name}. All rights reserved.</p>
          <p className="flex items-center gap-1 text-[11px]">
            Designed for <strong className="text-zinc-300">{HOTEL_INFO.owner}</strong> • Cholkewadi, Astagaon, Rahata
          </p>
        </div>
      </div>
    </footer>
  );
}

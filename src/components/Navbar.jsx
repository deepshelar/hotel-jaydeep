import React from 'react';
import { Beer, ShoppingBag, QrCode, Monitor, RotateCcw, Shield } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelInfo';

export default function Navbar({
  tableNumber,
  cartCount,
  newOrdersCount = 0,
  onOpenCart,
  onOpenTableModal,
  onOpenCounterLogin,
  onOpenQRGenerator,
  onReplayAnimation
}) {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-amber-500/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-500/20 text-stone-950 font-bold">
            <Beer className="w-6 h-6 text-stone-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg sm:text-2xl font-extrabold tracking-wide font-serif-title text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-400">
                {HOTEL_INFO.name}
              </span>
              <span className="hidden md:inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                BEER BAR & DINING
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-zinc-400 truncate max-w-[200px] sm:max-w-xs">
              {HOTEL_INFO.address.village}, {HOTEL_INFO.address.area}
            </p>
          </div>
        </div>

        {/* Center / Right controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Table Indicator Pill */}
          <button
            onClick={onOpenTableModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-950/60 hover:bg-amber-900/60 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold transition group"
            title="Click to change table"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Table #{tableNumber || '1'}</span>
            <span className="text-[10px] text-amber-400/70 font-normal hidden sm:inline">(Change)</span>
          </button>

          {/* Replay Pour Animation */}
          <button
            onClick={onReplayAnimation}
            className="p-2 sm:px-3 sm:py-1.5 rounded-lg bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 hover:text-amber-300 border border-zinc-700/60 text-xs transition flex items-center gap-1.5"
            title="Watch Beer Pour Animation"
          >
            <RotateCcw className="w-4 h-4 text-amber-400" />
            <span className="hidden lg:inline">Beer Pour</span>
          </button>

          {/* QR Generator for staff */}
          <button
            onClick={onOpenQRGenerator}
            className="p-2 sm:px-3 sm:py-1.5 rounded-lg bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 hover:text-amber-300 border border-zinc-700/60 text-xs transition flex items-center gap-1.5"
            title="Table QR Standee Generator"
          >
            <QrCode className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">Table QRs</span>
          </button>

          {/* Counter Login Button (Prominent) */}
          <button
            onClick={onOpenCounterLogin}
            className="relative px-3 sm:px-3.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/40 text-xs font-bold transition flex items-center gap-1.5 active:scale-95 shadow-md shadow-amber-500/10"
            title="Counter Cashier & Kitchen Login Screen"
          >
            <Monitor className="w-4 h-4 text-amber-400" />
            <span>Counter Login</span>
            {newOrdersCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-red-500 text-white text-[10px] font-black animate-pulse">
                {newOrdersCount}
              </span>
            )}
          </button>

          {/* Cart Floating / Sticky Trigger */}
          <button
            onClick={onOpenCart}
            className="relative px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-amber-600/20 transition active:scale-95"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 text-stone-950" />
            <span className="hidden sm:inline">My Order</span>
            {cartCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-stone-950 text-amber-400 text-xs flex items-center justify-center font-extrabold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

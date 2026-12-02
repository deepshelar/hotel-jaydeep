import React, { useState } from 'react';
import { Send, User, Utensils, Beer, Sparkles, CheckCircle2, MessageSquareText, Plus } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelInfo';

export default function CustomerOrderForm({
  tableNumber,
  customerName,
  setCustomerName,
  typedOrder,
  setTypedOrder,
  cart,
  onAddToCart,
  onPlaceOrder,
  isSubmitting
}) {
  const [activeQuickChip, setActiveQuickChip] = useState('');

  // Quick order suggestions for easy 1-tap typing
  const quickChips = [
    "2 Chilled Kingfisher + Peanut Masala",
    "1 Chicken Sukka + 2 Bajra Bhakri",
    "Special Gavran Chicken Handi (Medium Spicy)",
    "Budweiser Magnum + Crispy Corn",
    "Khandeshi Shev Bhaji + Butter Roti",
    "Extra Chakhna & Lime Water please"
  ];

  const handleAppendChip = (text) => {
    setTypedOrder((prev) => {
      if (!prev) return text;
      return `${prev}, ${text}`;
    });
  };

  const cartTotal = cart.reduce((sum, it) => sum + it.price * it.quantity, 0);
  const gst = Math.round(cartTotal * 0.05);
  const grandTotal = cartTotal + gst;

  // Determine section name
  const tNum = parseInt(tableNumber, 10) || 1;
  const sectionName = tNum <= 8 ? "Bar & Lounge" : tNum <= 16 ? "AC Family Restaurant" : "Garden Restaurant";

  return (
    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 my-6 select-none">
      <div className="rounded-3xl bg-gradient-to-br from-[#181926] via-[#141520] to-[#0d0e14] border-2 border-amber-500/40 p-5 sm:p-7 shadow-2xl relative overflow-hidden">
        {/* Glow corner */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Form Title & Table Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-extrabold font-serif-title text-amber-300">
                Hotel Jaydeep Order Form
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Direct to Counter
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Scanned via QR Code • Orders appear instantly on the Cashier & Kitchen counter screen.
            </p>
          </div>

          {/* Auto-detected Table Badge */}
          <div className="flex items-center gap-2 bg-black/60 px-4 py-2 rounded-2xl border border-amber-500/40 self-start sm:self-auto shadow-inner">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 text-stone-950 font-black flex items-center justify-center text-sm shadow">
              {tableNumber || '1'}
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                Table Verified
              </span>
              <span className="text-xs font-bold text-zinc-200 block">
                {sectionName}
              </span>
            </div>
          </div>
        </div>

        {/* Inputs Form */}
        <div className="mt-5 space-y-4">
          {/* Customer Name Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-amber-400" />
              <span>1. Your Name:</span>
              <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Enter your name (e.g. Rahul Patil, Suresh Shelar...)"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-zinc-900/90 border border-zinc-700/80 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition"
            />
          </div>

          {/* What do you want to order? (Typed input) */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5 flex items-center gap-1.5">
              <MessageSquareText className="w-3.5 h-3.5 text-amber-400" />
              <span>2. Type What You Want to Order:</span>
              <span className="text-red-400">*</span>
            </label>
            <textarea
              rows={3}
              required
              placeholder="Type what you want here (e.g. 2 Kingfisher chilled, 1 Chicken Sukka, 4 Bajra Bhakri, make it spicy, serve chakhna first...)"
              value={typedOrder}
              onChange={(e) => setTypedOrder(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-zinc-900/90 border border-zinc-700/80 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition resize-none"
            />

            {/* Quick 1-tap chip suggestions */}
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-zinc-400 mr-1">Quick Add Suggestions:</span>
              {quickChips.map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleAppendChip(chip)}
                  className="px-2.5 py-1 rounded-xl bg-zinc-800/80 hover:bg-amber-500/20 text-zinc-300 hover:text-amber-300 border border-zinc-700/70 text-[11px] transition flex items-center gap-1 active:scale-95"
                >
                  <Plus className="w-2.5 h-2.5 text-amber-400" />
                  <span>{chip}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Attached Menu Items from Catalog (if added) */}
          {cart.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-black/40 border border-amber-500/20 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                <span className="flex items-center gap-1.5">
                  <Utensils className="w-3.5 h-3.5 text-amber-400" />
                  Selected Menu Items ({cart.reduce((s, it) => s + it.quantity, 0)})
                </span>
                <span>₹{cartTotal} (+5% GST: ₹{grandTotal})</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {cart.map((it) => (
                  <span
                    key={it.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-zinc-800 text-xs text-zinc-200 border border-zinc-700"
                  >
                    <strong>{it.quantity}×</strong> {it.name} (₹{it.price * it.quantity})
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Order Submission Button */}
          <div className="pt-2">
            <button
              onClick={onPlaceOrder}
              disabled={isSubmitting}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-stone-950 font-black text-base tracking-wide shadow-xl shadow-amber-500/25 flex items-center justify-center gap-3 transition transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none"
            >
              <Send className="w-5 h-5 text-stone-950" />
              <span>
                {isSubmitting ? 'Sending Order to Counter...' : `🚀 Press to Place Order (Table #${tableNumber || '1'})`}
              </span>
            </button>
            <p className="text-center text-[11px] text-zinc-400 mt-2">
              Once you press order, it appears on the Hotel Jaydeep counter computer with a sound alert.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

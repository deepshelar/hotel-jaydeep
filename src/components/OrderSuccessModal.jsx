import React from 'react';
import { CheckCircle2, Clock, Utensils, Beer, Sparkles, X, Receipt } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelInfo';

export default function OrderSuccessModal({ order, onClose, onViewBill }) {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none">
      <div className="w-full max-w-md bg-[#12131d] border border-amber-500/30 rounded-3xl p-6 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Glow ambient background */}
        <div className="absolute top-0 right-0 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-zinc-800/80 text-zinc-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Success Icon */}
        <div className="text-center pt-2">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/30 text-stone-950 mb-3 animate-bounce">
            <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
          </div>

          <h3 className="text-2xl font-extrabold font-serif-title text-amber-300">
            Order Sent to Kitchen!
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Table #{order.tableNumber} • Token KOT #{order.id.slice(-4)}
          </p>
        </div>

        {/* Order Details Ticket Box */}
        <div className="my-5 p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800/80 space-y-2.5">
          <div className="flex items-center justify-between text-xs text-zinc-400 pb-2 border-b border-zinc-800">
            <span>Time: {new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Kitchen Preparing
            </span>
          </div>

          {/* Items */}
          <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs text-zinc-300">
                <span>{item.quantity} × {item.name}</span>
                <span className="font-semibold text-amber-400">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          {order.notes && (
            <p className="text-[11px] text-zinc-400 italic bg-black/30 p-2 rounded-lg">
              Note: "{order.notes}"
            </p>
          )}

          <div className="flex justify-between items-center pt-2 border-t border-zinc-800 text-xs font-bold">
            <span className="text-zinc-300">Estimated Total:</span>
            <span className="text-base text-amber-300">₹{order.total}</span>
          </div>
        </div>

        {/* Steps Tracker */}
        <div className="grid grid-cols-3 gap-2 text-center text-[11px] mb-5">
          <div className="p-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-semibold">
            1. Received ✓
          </div>
          <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-zinc-300 animate-pulse">
            2. Preparing
          </div>
          <div className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-500">
            3. On Table
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-2">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs tracking-wide shadow-md transition"
          >
            Order More Items
          </button>
          <button
            onClick={() => {
              onClose();
              onViewBill();
            }}
            className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-amber-400 border border-amber-500/20 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
          >
            <Receipt className="w-3.5 h-3.5" />
            <span>View Current Running Bill</span>
          </button>
        </div>
      </div>
    </div>
  );
}

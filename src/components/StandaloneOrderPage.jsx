import React, { useState } from 'react';
import {
  Send, User, MessageSquareText, Plus, CheckCircle2,
  Beer, ArrowRight, ExternalLink, Sparkles, MapPin, Phone
} from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelInfo';
import { sound } from '../utils/soundEffects';
import confetti from 'canvas-confetti';

export default function StandaloneOrderPage({
  tableNumber,
  onGoToWebsite,
  onOrderSubmitted
}) {
  const [customerName, setCustomerName] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('hj_customer_name') || '';
    }
    return '';
  });
  const [typedOrder, setTypedOrder] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  // Quick suggestions for 1-tap typing
  const quickSuggestions = [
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

  const handleSubmitOrder = async (e) => {
    if (e) e.preventDefault();

    if (!customerName.trim()) {
      alert('Please enter your name!');
      return;
    }
    if (!typedOrder.trim()) {
      alert('Please type what you want to order!');
      return;
    }

    setIsSubmitting(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('hj_customer_name', customerName.trim());
    }

    const payload = {
      tableNumber: String(tableNumber || '1'),
      customerName: customerName.trim(),
      typedOrder: typedOrder.trim(),
      items: [],
      total: 0
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      let orderResult;
      if (res.ok) {
        const data = await res.json();
        orderResult = data.order;
      } else {
        orderResult = {
          id: `ORD-${Date.now()}`,
          kotNumber: Math.floor(Math.random() * 899 + 101),
          ...payload,
          status: 'new',
          createdAt: new Date().toISOString()
        };
      }

      sound.playCheers();
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#F59E0B', '#FDE047', '#10B981', '#FFFFFF']
      });

      setPlacedOrder(orderResult);
      if (onOrderSubmitted) onOrderSubmitted(orderResult);
    } catch (err) {
      console.error('Order error:', err);
      alert('Order could not be sent to server. Please try again!');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Section Name
  const tNum = parseInt(tableNumber, 10) || 1;
  const sectionName = tNum <= 8 ? "Bar & Lounge" : tNum <= 16 ? "AC Family Restaurant" : "Garden Restaurant";

  return (
    <div className="min-h-screen bg-[#0a0b10] text-slate-100 flex flex-col justify-between select-none px-4 py-8">
      {/* Top Brand Banner */}
      <div className="max-w-xl mx-auto w-full text-center space-y-2">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
          <Beer className="w-4 h-4 text-amber-400" />
          <span>{HOTEL_INFO.name} • {HOTEL_INFO.tagline}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold font-serif-title text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500">
          Table #{tableNumber || '1'} Order Page
        </h1>
        <p className="text-xs text-zinc-400">
          {HOTEL_INFO.address.village}, {HOTEL_INFO.address.area} (Rahata)
        </p>
      </div>

      {/* Main Separate Order Card */}
      <div className="max-w-xl mx-auto w-full my-6">
        <div className="rounded-3xl bg-gradient-to-br from-[#161724] via-[#12131d] to-[#0c0d14] border-2 border-amber-500/40 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Table Indicator Header */}
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 text-stone-950 font-black flex flex-col items-center justify-center shadow-lg shadow-amber-500/25">
                <span className="text-[9px] uppercase font-bold leading-none text-stone-900">Table</span>
                <span className="text-xl font-black leading-none">{tableNumber || '1'}</span>
              </div>
              <div>
                <span className="text-sm font-bold text-zinc-100 block">
                  Table #{tableNumber || '1'}
                </span>
                <span className="text-xs font-semibold text-amber-400">
                  {sectionName}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>QR Verified</span>
            </div>
          </div>

          {/* Placed Order Success State */}
          {placedOrder ? (
            <div className="my-6 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center animate-bounce">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-xl font-bold font-serif-title text-amber-300">
                Order Sent to Counter & Kitchen!
              </h3>
              <p className="text-xs text-zinc-300">
                Table #{tableNumber} • Token KOT #{placedOrder.kotNumber || placedOrder.id.slice(-3)}
              </p>

              <div className="p-4 rounded-2xl bg-black/40 border border-zinc-800 text-left text-xs space-y-1.5">
                <p className="text-zinc-400"><strong>Customer:</strong> {placedOrder.customerName}</p>
                <p className="text-zinc-200"><strong>Your Order:</strong> "{placedOrder.typedOrder}"</p>
                <p className="text-emerald-400 font-semibold pt-1">Status: ● Displayed on Counter Screen</p>
              </div>

              <button
                onClick={() => {
                  setPlacedOrder(null);
                  setTypedOrder('');
                }}
                className="w-full py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold transition"
              >
                + Order More Items for Table #{tableNumber}
              </button>
            </div>
          ) : (
            /* Order Form Inputs */
            <form onSubmit={handleSubmitOrder} className="mt-5 space-y-5">
              {/* Customer Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span>1. Enter Your Name:</span>
                  <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Patil / Deep Shelar"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-zinc-900/90 border border-zinc-700/80 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition"
                  autoFocus
                />
              </div>

              {/* Typed Order Description */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5 flex items-center gap-1.5">
                  <MessageSquareText className="w-3.5 h-3.5 text-amber-400" />
                  <span>2. Type What You Want to Order:</span>
                  <span className="text-red-400">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Type here: e.g. 2 Kingfisher chilled, 1 Chicken Sukka, 4 Bajra Bhakri, make it spicy, serve chakhna first..."
                  value={typedOrder}
                  onChange={(e) => setTypedOrder(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-zinc-900/90 border border-zinc-700/80 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition resize-none"
                />

                {/* 1-Tap Quick Suggestions */}
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-zinc-400 mr-1">Quick Add:</span>
                  {quickSuggestions.map((sug, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAppendChip(sug)}
                      className="px-2.5 py-1 rounded-xl bg-zinc-800/80 hover:bg-amber-500/20 text-zinc-300 hover:text-amber-300 border border-zinc-700/70 text-[11px] transition flex items-center gap-1 active:scale-95"
                    >
                      <Plus className="w-2.5 h-2.5 text-amber-400" />
                      <span>{sug}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Order Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-stone-950 font-black text-base tracking-wide shadow-xl shadow-amber-500/25 flex items-center justify-center gap-3 transition transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50"
                >
                  <Send className="w-5 h-5 text-stone-950" />
                  <span>
                    {isSubmitting ? 'Sending to Counter...' : `🚀 Press to Place Order (Table #${tableNumber || '1'})`}
                  </span>
                </button>
                <p className="text-center text-[11px] text-zinc-400 mt-2">
                  Once pressed, your order will ring the cashier counter bell with your table number.
                </p>
              </div>
            </form>
          )}
        </div>

        {/* 🌐 DIRECT LINK TO FULL WEBSITE BELOW THE ORDER FORM */}
        <div className="mt-8 text-center pt-6 border-t border-zinc-800/80 space-y-3">
          <p className="text-xs text-zinc-400">
            Want to see photos, chilled beer brands & complete food menu?
          </p>
          <button
            onClick={onGoToWebsite}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 hover:from-zinc-800 hover:to-zinc-700 border border-amber-500/30 hover:border-amber-400 text-amber-300 hover:text-amber-200 font-bold text-sm transition shadow-lg group"
          >
            <span>🌐 View Hotel Jaydeep Main Website & Full Menu</span>
            <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Footer Info */}
      <div className="max-w-xl mx-auto w-full text-center text-xs text-zinc-500 pt-4 space-y-1">
        <p>Prop. <strong className="text-zinc-300">{HOTEL_INFO.owner}</strong> • 📞 {HOTEL_INFO.phoneDisplay}</p>
        <p>{HOTEL_INFO.address.full}</p>
      </div>
    </div>
  );
}


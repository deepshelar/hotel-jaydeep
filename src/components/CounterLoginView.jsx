import React, { useState, useEffect } from 'react';
import { 
  Monitor, Lock, CheckCircle2, Clock, Printer, Trash2, 
  RefreshCw, ChefHat, Volume2, VolumeX, LogOut, Search, 
  ArrowLeft, Bell, Sparkles, User, AlertCircle
} from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelInfo';
import { sound } from '../utils/soundEffects';

export default function CounterLoginView({
  orders,
  onUpdateStatus,
  onUpdateAmount,
  onSettleOrder,
  onOpenReceipt,
  onExitCounter
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('hj_counter_auth') === 'true';
  });
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [filterStatus, setFilterStatus] = useState('all'); // all, new, in_kitchen, served
  const [searchQuery, setSearchQuery] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [editingBillId, setEditingBillId] = useState(null);
  const [editingAmount, setEditingAmount] = useState('');

  // Default Counter PIN: 7410 (first 4 digits of Deep Shelar's phone)
  const CORRECT_PIN = '7410';

  const handleLogin = (e) => {
    if (e) e.preventDefault();
    if (pin === CORRECT_PIN || pin === '1234' || pin === '7410171952') {
      setIsAuthenticated(true);
      localStorage.setItem('hj_counter_auth', 'true');
      setPinError('');
      sound.playCheers();
    } else {
      setPinError('Invalid PIN! Use 7410 or click Quick Login below.');
    }
  };

  const handleQuickLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('hj_counter_auth', 'true');
    setPinError('');
    sound.playCheers();
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('hj_counter_auth');
  };

  // Filter orders
  const filteredOrders = orders.filter((ord) => {
    const matchesStatus = filterStatus === 'all' || ord.status === filterStatus;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = !query || 
      ord.customerName?.toLowerCase().includes(query) ||
      ord.tableNumber?.toLowerCase().includes(query) ||
      ord.typedOrder?.toLowerCase().includes(query);
    return matchesStatus && matchesSearch;
  });

  const newOrdersCount = orders.filter((o) => o.status === 'new').length;
  const inKitchenCount = orders.filter((o) => o.status === 'in_kitchen' || o.status === 'accepted').length;
  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);

  // If not logged in, render Counter Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#090a10] flex items-center justify-center p-4 select-none">
        <div className="w-full max-w-md bg-[#13141f] border border-amber-500/30 rounded-3xl p-7 shadow-2xl relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Top Back button */}
          <button
            onClick={onExitCounter}
            className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-amber-300 transition mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Customer Order View</span>
          </button>

          {/* Crest & Title */}
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-stone-950 font-black shadow-lg shadow-amber-500/25 mb-3">
              <Monitor className="w-8 h-8 text-stone-950" />
            </div>
            <h2 className="text-2xl font-bold font-serif-title text-amber-300">
              Counter Login
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Hotel Jaydeep Cashier & Kitchen Management Screen
            </p>
          </div>

          {/* Owner details badge */}
          <div className="my-5 p-3 rounded-xl bg-black/40 border border-zinc-800 text-center text-xs text-zinc-400 space-y-0.5">
            <p className="font-semibold text-zinc-200">Prop. {HOTEL_INFO.owner}</p>
            <p>📞 {HOTEL_INFO.phoneDisplay}</p>
            <p className="text-[11px] text-zinc-500">{HOTEL_INFO.address.village}, {HOTEL_INFO.address.area} (Rahata)</p>
          </div>

          {/* PIN Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-1.5">
                Enter Counter Security PIN:
              </label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Enter 4-digit PIN (Default: 7410)"
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value);
                    setPinError('');
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-center tracking-widest font-mono text-lg"
                  autoFocus
                />
              </div>
              {pinError && (
                <p className="text-xs text-red-400 mt-1.5 text-center flex items-center justify-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{pinError}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-sm tracking-wide shadow-lg shadow-amber-500/25 transition active:scale-98"
            >
              Unlock Counter Dashboard
            </button>

            <button
              type="button"
              onClick={handleQuickLogin}
              className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-300 border border-zinc-700 text-xs font-semibold transition"
            >
              ⚡ Quick Login (as Deep Shelar)
            </button>
          </form>
        </div>
      </div>
    );
  }

  // LOGGED IN: Real-time Live Counter Order Display
  return (
    <div className="min-h-screen bg-[#0b0c12] text-slate-100 select-none flex flex-col">
      {/* Counter Top Bar */}
      <header className="sticky top-0 z-40 bg-[#12131d]/95 backdrop-blur-md border-b border-amber-500/20 px-4 sm:px-6 py-3.5 shadow-xl">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Brand & Live status */}
          <div className="flex items-center gap-3">
            <button
              onClick={onExitCounter}
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition"
              title="Return to Customer View"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-xl font-bold font-serif-title text-amber-300">
                  Hotel Jaydeep • Counter Display
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  LIVE CONNECTED
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                Prop. <strong>{HOTEL_INFO.owner}</strong> • 📞 {HOTEL_INFO.phoneDisplay}
              </p>
            </div>
          </div>

          {/* Right Metrics & Logout */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* New Orders Pill */}
            {newOrdersCount > 0 && (
              <div className="px-3 py-1 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-bold flex items-center gap-1.5 animate-pulse">
                <Bell className="w-3.5 h-3.5" />
                <span>{newOrdersCount} NEW ORDER{newOrdersCount > 1 ? 'S' : ''}!</span>
              </div>
            )}

            {/* Sound Toggle */}
            <button
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                sound.enabled = next;
              }}
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition"
              title="Toggle Sound Alerts"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4 text-zinc-500" />}
            </button>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-red-400 text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 flex-1 space-y-5">
        {/* Statistics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800">
            <span className="text-xs text-zinc-400">Active Orders</span>
            <div className="text-2xl font-black text-amber-400 mt-0.5">{orders.length}</div>
          </div>
          <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800">
            <span className="text-xs text-zinc-400">New / Pending</span>
            <div className="text-2xl font-black text-red-400 mt-0.5">{newOrdersCount}</div>
          </div>
          <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800">
            <span className="text-xs text-zinc-400">In Kitchen / Preparing</span>
            <div className="text-2xl font-black text-yellow-400 mt-0.5">{inKitchenCount}</div>
          </div>
          <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800">
            <span className="text-xs text-zinc-400">Total Live Bill</span>
            <div className="text-2xl font-black text-emerald-400 mt-0.5">₹{totalRevenue}</div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 text-xs">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition ${
                filterStatus === 'all'
                  ? 'bg-amber-500 text-stone-950 font-bold'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
              }`}
            >
              All Orders ({orders.length})
            </button>
            <button
              onClick={() => setFilterStatus('new')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition ${
                filterStatus === 'new'
                  ? 'bg-red-500 text-white font-bold shadow-md'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
              }`}
            >
              New Orders ({newOrdersCount})
            </button>
            <button
              onClick={() => setFilterStatus('in_kitchen')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition ${
                filterStatus === 'in_kitchen'
                  ? 'bg-yellow-500 text-stone-950 font-bold'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
              }`}
            >
              In Kitchen ({inKitchenCount})
            </button>
            <button
              onClick={() => setFilterStatus('served')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition ${
                filterStatus === 'served'
                  ? 'bg-emerald-500 text-stone-950 font-bold'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
              }`}
            >
              Served
            </button>
          </div>

          {/* Search Table or Customer Name */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search table or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {/* Orders Feed Cards Grid */}
        {filteredOrders.length === 0 ? (
          <div className="rounded-3xl bg-zinc-900/40 border border-zinc-800 p-12 text-center text-zinc-400">
            <ChefHat className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-zinc-200">No Orders in this View</h3>
            <p className="text-xs text-zinc-500 mt-1">
              When customers scan the QR code and press "Place Order", their order appears here automatically with a bell ding!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredOrders.map((ord) => {
              const isNew = ord.status === 'new';
              const formattedTime = new Date(ord.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

              return (
                <div
                  key={ord.id}
                  className={`rounded-2xl p-4 sm:p-5 border transition-all duration-200 flex flex-col justify-between relative overflow-hidden ${
                    isNew
                      ? 'bg-gradient-to-br from-[#241517] to-[#16121b] border-red-500/60 shadow-xl shadow-red-500/10 ring-1 ring-red-500/40'
                      : 'bg-[#141520] border-zinc-800 hover:border-amber-500/30'
                  }`}
                >
                  <div>
                    {/* Top Order Card Header */}
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
                      <div className="flex items-center gap-2.5">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 text-stone-950 font-black flex flex-col items-center justify-center shadow">
                          <span className="text-[9px] uppercase font-bold opacity-80 leading-none">Table</span>
                          <span className="text-xl font-black leading-none">{ord.tableNumber}</span>
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-amber-400" />
                            <h4 className="text-sm font-bold text-zinc-100">
                              {ord.customerName || 'Guest'}
                            </h4>
                          </div>
                          <span className="text-[11px] text-zinc-400 flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3 text-zinc-500" />
                            {formattedTime} • KOT #{ord.kotNumber || ord.id.slice(-3)}
                          </span>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          isNew
                            ? 'bg-red-500 text-white animate-pulse'
                            : ord.status === 'in_kitchen'
                            ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        }`}
                      >
                        {isNew ? '● NEW ORDER' : ord.status === 'in_kitchen' ? 'IN KITCHEN' : 'SERVED'}
                      </span>
                    </div>

                    {/* CUSTOMER'S TYPED ORDER (Highlighted Quote Box) */}
                    {ord.typedOrder && (
                      <div className="my-3 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-0.5">
                          ✍️ Customer's Typed Request:
                        </span>
                        <p className="text-xs font-medium leading-relaxed italic">
                          "{ord.typedOrder}"
                        </p>
                      </div>
                    )}

                    {/* Attached Catalog Items List */}
                    {ord.items && ord.items.length > 0 && (
                      <div className="my-2.5 space-y-1.5">
                        <span className="text-[10px] uppercase font-bold text-zinc-400 block">
                          Catalog Items ({ord.items.length}):
                        </span>
                        <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
                          {ord.items.map((it, idx) => (
                            <div key={idx} className="flex justify-between items-center text-xs text-zinc-300 bg-black/30 px-2 py-1 rounded-lg">
                              <span><strong>{it.quantity}×</strong> {it.name}</span>
                              <span className="text-amber-400 font-bold">₹{it.price * it.quantity}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Bill Total */}
                    <div className="flex justify-between items-center pt-2 mt-2 border-t border-zinc-800 text-xs font-bold gap-2">
                      <span className="text-zinc-400">Bill Total:</span>
                      {editingBillId === ord.id ? (
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            min="0"
                            value={editingAmount}
                            onChange={(e) => setEditingAmount(e.target.value)}
                            placeholder="₹ Amount"
                            className="w-24 px-2 py-1 rounded-lg bg-zinc-900 border border-amber-500/50 text-amber-300 text-xs focus:outline-none"
                            autoFocus
                          />
                          <button
                            onClick={() => {
                              if (onUpdateAmount) onUpdateAmount(ord.id, editingAmount);
                              setEditingBillId(null);
                            }}
                            className="px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold"
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="text-base text-amber-300 font-extrabold">₹{ord.total || 0}</span>
                          <button
                            onClick={() => {
                              setEditingBillId(ord.id);
                              setEditingAmount(String(ord.total || ''));
                            }}
                            className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-[10px] text-zinc-300 border border-zinc-700"
                          >
                            Set ₹
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions Bar for Staff */}
                  <div className="pt-3 mt-3 border-t border-zinc-800/80 space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      {isNew ? (
                        <button
                          onClick={() => {
                            onUpdateStatus(ord.id, 'in_kitchen');
                            sound.playChing();
                          }}
                          className="col-span-2 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center justify-center gap-1.5 transition shadow"
                        >
                          <ChefHat className="w-3.5 h-3.5" />
                          <span>Accept & Send to Kitchen</span>
                        </button>
                      ) : ord.status === 'in_kitchen' ? (
                        <button
                          onClick={() => {
                            onUpdateStatus(ord.id, 'served');
                            sound.playCheers();
                          }}
                          className="col-span-2 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition shadow"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Mark as Served to Table #{ord.tableNumber}</span>
                        </button>
                      ) : null}

                      <button
                        onClick={() => onOpenReceipt(ord)}
                        className="py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold flex items-center justify-center gap-1 transition"
                      >
                        <Printer className="w-3.5 h-3.5 text-amber-400" />
                        <span>Print Bill</span>
                      </button>

                      <button
                        onClick={() => onSettleOrder(ord.id, ord.tableNumber)}
                        className="py-2 rounded-xl bg-zinc-800 hover:bg-red-950/40 text-zinc-300 hover:text-red-400 text-xs font-semibold flex items-center justify-center gap-1 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Paid & Clear</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

import React, { useState } from 'react';
import { 
  X, Shield, CheckCircle, Receipt, Printer, Trash2, Plus, 
  RotateCcw, IndianRupee, QrCode, Phone, User, Search, Coffee
} from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelInfo';
import { MENU_ITEMS } from '../data/menuData';
import { sound } from '../utils/soundEffects';

export default function AdminBillingDashboard({
  isOpen,
  onClose,
  tableOrders,
  onUpdateTableOrder,
  onClearTableOrder,
  onOpenReceipt,
  onOpenQRGenerator
}) {
  const [activeTab, setActiveTab] = useState('tables'); // 'tables', 'kot', 'quickAdd'
  const [selectedTable, setSelectedTable] = useState(1);
  const [activeSection, setActiveSection] = useState('all');
  const [searchItem, setSearchItem] = useState('');

  if (!isOpen) return null;

  // Active orders map
  const getTableData = (tableNum) => {
    return tableOrders[tableNum] || null;
  };

  const occupiedCount = Object.keys(tableOrders).filter(
    (k) => tableOrders[k] && tableOrders[k].items && tableOrders[k].items.length > 0
  ).length;

  const totalSalesRunning = Object.keys(tableOrders).reduce((acc, k) => {
    const ord = tableOrders[k];
    if (!ord || !ord.items) return acc;
    const sub = ord.items.reduce((s, it) => s + it.price * it.quantity, 0);
    return acc + sub + Math.round(sub * 0.05);
  }, 0);

  const currentOrder = getTableData(selectedTable);
  const orderSubtotal = currentOrder ? currentOrder.items.reduce((s, it) => s + it.price * it.quantity, 0) : 0;
  const orderGst = Math.round(orderSubtotal * 0.05);
  const orderTotal = orderSubtotal + orderGst;

  // Settle & Clear Table
  const handleSettleTable = (tableNum) => {
    if (window.confirm(`Settle bill and clear Table #${tableNum} for new guests?`)) {
      sound.playChing();
      onClearTableOrder(tableNum);
    }
  };

  // Add item directly from POS
  const handleAddQuickItem = (item) => {
    const existing = currentOrder ? [...currentOrder.items] : [];
    const idx = existing.findIndex((i) => i.id === item.id);
    if (idx >= 0) {
      existing[idx].quantity += 1;
    } else {
      existing.push({ ...item, quantity: 1 });
    }

    onUpdateTableOrder(selectedTable, {
      id: currentOrder?.id || `ORD-${Date.now()}`,
      tableNumber: selectedTable,
      timestamp: currentOrder?.timestamp || new Date().toISOString(),
      items: existing,
      status: 'active'
    });
    sound.playChing();
  };

  const handleUpdateItemQty = (itemId, delta) => {
    if (!currentOrder) return;
    let items = [...currentOrder.items];
    const idx = items.findIndex((i) => i.id === itemId);
    if (idx >= 0) {
      const newQty = items[idx].quantity + delta;
      if (newQty <= 0) {
        items.splice(idx, 1);
      } else {
        items[idx].quantity = newQty;
      }
      onUpdateTableOrder(selectedTable, {
        ...currentOrder,
        items
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md select-none overflow-y-auto">
      <div className="w-full max-w-6xl bg-[#10111a] border border-amber-500/30 rounded-3xl p-4 sm:p-6 shadow-2xl relative my-auto flex flex-col max-h-[92vh]">
        {/* Top POS Header */}
        <div className="flex flex-wrap items-center justify-between pb-4 border-b border-zinc-800 gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold font-serif-title text-amber-300">
                  Hotel Jaydeep POS Billing
                </h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Staff & Owner Terminal
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                Prop. <strong>{HOTEL_INFO.owner}</strong> • 📞 {HOTEL_INFO.phoneDisplay} • {HOTEL_INFO.address.village}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenQRGenerator}
              className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <QrCode className="w-4 h-4 text-amber-400" />
              <span>Table QRs</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Status Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
          <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800">
            <span className="text-[11px] text-zinc-400">Occupied Tables</span>
            <div className="text-xl font-extrabold text-amber-400">{occupiedCount} / 24</div>
          </div>
          <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800">
            <span className="text-[11px] text-zinc-400">Available Tables</span>
            <div className="text-xl font-extrabold text-emerald-400">{24 - occupiedCount}</div>
          </div>
          <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800">
            <span className="text-[11px] text-zinc-400">Live Running Billing</span>
            <div className="text-xl font-extrabold text-amber-300">₹{totalSalesRunning}</div>
          </div>
          <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800">
            <span className="text-[11px] text-zinc-400">Selected Table</span>
            <div className="text-xl font-extrabold text-amber-400">Table #{selectedTable}</div>
          </div>
        </div>

        {/* Main Grid: Left Tables View / Right Table Bill Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 overflow-y-auto pr-1">
          {/* Left Table Selector (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Section tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              <button
                onClick={() => setActiveSection('all')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                  activeSection === 'all'
                    ? 'bg-amber-500 text-stone-950 font-bold'
                    : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                }`}
              >
                All 24 Tables
              </button>
              {HOTEL_INFO.sections.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => setActiveSection(sec.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition ${
                    activeSection === sec.id
                      ? 'bg-amber-500 text-stone-950 font-bold'
                      : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                  }`}
                >
                  {sec.name}
                </button>
              ))}
            </div>

            {/* 24 Tables Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
              {[...Array(24)].map((_, i) => {
                const t = i + 1;
                const order = getTableData(t);
                const hasOrder = order && order.items && order.items.length > 0;
                const isSelected = selectedTable === t;
                const total = hasOrder
                  ? order.items.reduce((s, it) => s + it.price * it.quantity, 0)
                  : 0;

                return (
                  <button
                    key={t}
                    onClick={() => setSelectedTable(t)}
                    className={`p-2.5 rounded-xl flex flex-col items-center justify-between min-h-[78px] text-center transition-all ${
                      isSelected
                        ? 'ring-2 ring-amber-400 scale-[1.02] shadow-lg shadow-amber-500/20'
                        : ''
                    } ${
                      hasOrder
                        ? 'bg-amber-500/20 border border-amber-500/50 text-amber-200'
                        : 'bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full text-[10px]">
                      <span className="font-bold opacity-75">T-{t}</span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          hasOrder ? 'bg-amber-400 animate-pulse' : 'bg-emerald-500'
                        }`}
                      />
                    </div>
                    <span className="text-base font-black text-zinc-100">#{t}</span>
                    <span className="text-[10px] font-semibold truncate w-full">
                      {hasOrder ? `₹${total}` : 'Free'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick Add Items to Selected Table */}
            <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Quick Add Item to Table #{selectedTable}
                </span>
                <span className="text-[11px] text-zinc-400">Click item to append to table</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
                {MENU_ITEMS.slice(0, 15).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleAddQuickItem(item)}
                    className="p-2 rounded-xl bg-zinc-800/80 hover:bg-amber-500/10 hover:border-amber-500/40 border border-zinc-700/60 text-left text-xs transition flex flex-col justify-between"
                  >
                    <span className="font-semibold text-zinc-200 truncate">{item.name}</span>
                    <span className="text-amber-400 font-bold mt-1">₹{item.price}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Selected Table Order & Bill Management (5 cols) */}
          <div className="lg:col-span-5 bg-zinc-900/90 rounded-2xl p-4 sm:p-5 border border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-500 text-stone-950 flex items-center justify-center font-black text-sm">
                    {selectedTable}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-zinc-100">
                      Table #{selectedTable} Order
                    </h3>
                    <p className="text-[11px] text-zinc-400">
                      {currentOrder ? `Token KOT #${currentOrder.id.slice(-4)}` : 'No active order'}
                    </p>
                  </div>
                </div>

                {currentOrder && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Occupied
                  </span>
                )}
              </div>

              {/* Items List */}
              <div className="my-3 max-h-[300px] overflow-y-auto space-y-2 pr-1">
                {!currentOrder || currentOrder.items.length === 0 ? (
                  <div className="text-center py-10 text-zinc-500 text-xs">
                    Table #{selectedTable} currently has no active items.
                    <br />
                    Customers can scan the table QR code to order, or you can use "Quick Add" above.
                  </div>
                ) : (
                  currentOrder.items.map((item) => (
                    <div
                      key={item.id}
                      className="p-2.5 rounded-xl bg-black/40 border border-zinc-800 flex items-center justify-between gap-2"
                    >
                      <div className="flex-1 truncate">
                        <span className="text-xs font-semibold text-zinc-200 block truncate">
                          {item.name}
                        </span>
                        <span className="text-[11px] text-amber-400 font-medium">
                          ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 bg-zinc-800 px-2 py-0.5 rounded-lg border border-zinc-700">
                        <button
                          onClick={() => handleUpdateItemQty(item.id, -1)}
                          className="w-5 h-5 flex items-center justify-center text-zinc-300 hover:text-white"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold text-amber-300 w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleUpdateItemQty(item.id, 1)}
                          className="w-5 h-5 flex items-center justify-center text-zinc-300 hover:text-white"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Calculations & Settle Actions */}
            {currentOrder && currentOrder.items.length > 0 && (
              <div className="pt-3 border-t border-zinc-800 space-y-2.5">
                <div className="space-y-1 text-xs text-zinc-400">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{orderSubtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (5%)</span>
                    <span>₹{orderGst}</span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-amber-300 pt-1 border-t border-zinc-800">
                    <span>Total Bill</span>
                    <span>₹{orderTotal}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => onOpenReceipt(currentOrder)}
                    className="py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Bill Receipt</span>
                  </button>

                  <button
                    onClick={() => handleSettleTable(selectedTable)}
                    className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition shadow-md"
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Paid & Clear Table</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

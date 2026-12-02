import React from 'react';
import { X, Check } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelInfo';

export default function TableSelectorModal({ isOpen, onClose, currentTable, onSelectTable }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none">
      <div className="w-full max-w-xl bg-[#12131d] border border-amber-500/30 rounded-3xl p-6 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div>
            <h3 className="text-xl font-bold font-serif-title text-amber-300">
              Select Your Seated Table
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Choose the table number assigned to your seat or scanned from your QR standee.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sections and Tables */}
        <div className="my-5 max-h-[60vh] overflow-y-auto space-y-5 pr-1">
          {HOTEL_INFO.sections.map((sec) => (
            <div key={sec.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {sec.name}
                </span>
                <span className="text-[10px] text-zinc-500">
                  Tables {sec.tables[0]} to {sec.tables[sec.tables.length - 1]}
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {sec.tables.map((tNum) => {
                  const isSelected = String(currentTable) === String(tNum);
                  return (
                    <button
                      key={tNum}
                      onClick={() => {
                        onSelectTable(tNum);
                        onClose();
                      }}
                      className={`h-12 rounded-xl flex flex-col items-center justify-center font-bold text-sm transition-all duration-150 ${
                        isSelected
                          ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-stone-950 ring-2 ring-amber-300 scale-105 shadow-lg shadow-amber-500/30'
                          : 'bg-zinc-900/90 hover:bg-amber-500/10 text-zinc-300 hover:text-amber-300 border border-zinc-800 hover:border-amber-500/40'
                      }`}
                    >
                      <span className="text-[9px] uppercase tracking-tighter opacity-70">T-</span>
                      <span className="text-sm font-extrabold">{tNum}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer tip */}
        <div className="pt-3 border-t border-zinc-800 text-center text-xs text-zinc-500">
          💡 Tip: Customers scanning the table QR code automatically have their table pre-selected.
        </div>
      </div>
    </div>
  );
}

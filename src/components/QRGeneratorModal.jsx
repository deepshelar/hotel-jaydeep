import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Printer, ExternalLink, Copy, Check, Wifi } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelInfo';

export default function QRGeneratorModal({ isOpen, onClose, defaultTable = 1 }) {
  const [selectedTable, setSelectedTable] = useState(defaultTable || 1);
  const [viewMode, setViewMode] = useState('single'); // 'single' or 'all'
  const [copied, setCopied] = useState(false);
  const [baseUrl, setBaseUrl] = useState(() => {
    if (typeof window !== 'undefined') return window.location.origin;
    return 'http://localhost:3000';
  });
  const [lanUrl, setLanUrl] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setSelectedTable(defaultTable || 1);
    fetch('/api/network-info')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.baseUrl) {
          setLanUrl(data.baseUrl);
          // When running on localhost, switch QR links to LAN Wi-Fi IP so phones can scan!
          if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            setBaseUrl(data.baseUrl);
          }
        }
      })
      .catch(() => {});
  }, [isOpen, defaultTable]);

  if (!isOpen) return null;

  const cleanBase = baseUrl.replace(/\/+$/, '');
  const getTableUrl = (t) => `${cleanBase}/order?table=${t}`;
  const activeUrl = getTableUrl(selectedTable);

  const handleCopy = () => {
    navigator.clipboard.writeText(activeUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md select-none overflow-y-auto">
      <div className="w-full max-w-4xl bg-[#12131d] border border-amber-500/30 rounded-3xl p-5 sm:p-7 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200 my-auto">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-bold font-serif-title text-amber-300">
                Table QR Standee Generator
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Staff & Owner Tool
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Printable QR Standees for Hotel Jaydeep. When customers scan on their phone, they are redirected directly to their table's order page.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* View Switcher & Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 my-4">
          <div className="flex items-center gap-2 bg-zinc-900 p-1 rounded-xl border border-zinc-800">
            <button
              onClick={() => setViewMode('single')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                viewMode === 'single'
                  ? 'bg-amber-500 text-stone-950 font-bold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Single Table Card
            </button>
            <button
              onClick={() => setViewMode('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                viewMode === 'all'
                  ? 'bg-amber-500 text-stone-950 font-bold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Print All 24 Tables Sheet
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition"
            >
              <Printer className="w-4 h-4" />
              <span>Print Standee(s)</span>
            </button>
          </div>
        </div>

        {/* QR Base URL Config (Important for Phone Scanning on Local Wi-Fi or Live Domain) */}
        <div className="mb-4 p-3 rounded-xl bg-zinc-900/90 border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-zinc-300">
            <Wifi className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>QR Server Address (for Phone Scan):</span>
          </div>
          <div className="flex items-center gap-2 flex-1 max-w-md">
            <input
              type="text"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="http://192.168.1.43:3000"
              className="flex-1 bg-black/60 px-3 py-1.5 rounded-lg border border-zinc-700 text-xs text-amber-300 font-mono focus:outline-none focus:border-amber-400"
            />
            {lanUrl && baseUrl !== lanUrl && (
              <button
                onClick={() => setBaseUrl(lanUrl)}
                className="px-2.5 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold whitespace-nowrap hover:bg-emerald-500/30 transition"
              >
                Use Wi-Fi IP
              </button>
            )}
          </div>
        </div>

        {/* SINGLE VIEW MODE */}
        {viewMode === 'single' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Table Number Selector */}
            <div className="md:col-span-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-2">
                  Select Table Number (1 - 24):
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {[...Array(24)].map((_, i) => {
                    const t = i + 1;
                    const isSelected = selectedTable === t;
                    return (
                      <button
                        key={t}
                        onClick={() => setSelectedTable(t)}
                        className={`h-10 rounded-xl text-xs font-bold transition ${
                          isSelected
                            ? 'bg-amber-500 text-stone-950 font-black shadow-md shadow-amber-500/30'
                            : 'bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-amber-500/40'
                        }`}
                      >
                        T-{t}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct Link box */}
              <div className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-2">
                <span className="text-[11px] font-semibold text-zinc-400">Target Scanned URL:</span>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={activeUrl}
                    className="flex-1 bg-black/50 px-2.5 py-1.5 rounded-lg border border-zinc-800 text-[11px] text-amber-300 font-mono"
                  />
                  <button
                    onClick={handleCopy}
                    className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs transition"
                    title="Copy Link"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <a
                    href={activeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 transition"
                    title="Test Open Table"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Live Standee Preview Box (Printable) */}
            <div className="md:col-span-7 flex justify-center">
              <div
                id="printable-receipt"
                className="w-full max-w-xs bg-white text-stone-950 rounded-2xl p-6 shadow-2xl border-4 border-amber-600 flex flex-col items-center text-center relative overflow-hidden"
              >
                {/* Decorative header ribbon */}
                <div className="w-full bg-stone-950 text-amber-400 py-1.5 px-3 rounded-lg text-xs font-extrabold uppercase tracking-widest mb-3 flex items-center justify-center gap-1.5">
                  <span>🍺</span>
                  <span>{HOTEL_INFO.name}</span>
                  <span>🍽️</span>
                </div>

                <p className="text-[10px] uppercase font-bold tracking-widest text-stone-600">
                  {HOTEL_INFO.tagline}
                </p>

                {/* Table Badge */}
                <div className="my-2.5 px-6 py-1 bg-amber-500 text-stone-950 rounded-full font-black text-xl tracking-wider shadow-sm">
                  TABLE #{selectedTable}
                </div>

                {/* QR Code Graphic */}
                <div className="p-3 bg-white border-2 border-stone-900 rounded-xl my-2 shadow-inner">
                  <QRCodeSVG
                    value={activeUrl}
                    size={180}
                    level="H"
                    includeMargin={false}
                  />
                </div>

                {/* Instructions */}
                <div className="space-y-1 mt-1 text-stone-900">
                  <p className="text-xs font-black tracking-wide uppercase">
                    SCAN TO ORDER FOOD & DRINKS
                  </p>
                  <p className="text-[10px] text-stone-600 leading-tight">
                    Open Camera or Scanner on Phone ➔ Scan QR ➔ Direct Order Page
                  </p>
                </div>

                {/* Footer details */}
                <div className="w-full pt-3 mt-3 border-t border-stone-200 text-[9px] text-stone-500 flex flex-col gap-0.5">
                  <span className="font-semibold text-stone-800">
                    Prop. {HOTEL_INFO.owner} • 📞 {HOTEL_INFO.phoneDisplay}
                  </span>
                  <span>{HOTEL_INFO.address.village}, {HOTEL_INFO.address.area} (Rahata)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ALL 24 TABLES SHEET VIEW */}
        {viewMode === 'all' && (
          <div id="printable-qr-grid" className="max-h-[60vh] overflow-y-auto pr-1">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {[...Array(24)].map((_, i) => {
                const t = i + 1;
                const url = getTableUrl(t);
                return (
                  <div
                    key={t}
                    className="bg-white text-stone-950 p-3.5 rounded-xl border-2 border-stone-800 text-center flex flex-col items-center"
                  >
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-700">
                      {HOTEL_INFO.name}
                    </span>
                    <span className="text-sm font-black bg-stone-950 text-amber-400 px-3 py-0.5 rounded-full my-1">
                      TABLE #{t}
                    </span>
                    <div className="p-1.5 bg-white border border-stone-300 rounded my-1">
                      <QRCodeSVG value={url} size={110} level="M" />
                    </div>
                    <span className="text-[9px] font-bold text-stone-800 uppercase mt-0.5">
                      Scan to Order
                    </span>
                    <span className="text-[8px] text-stone-500 truncate max-w-[140px]">
                      {HOTEL_INFO.phoneDisplay}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom Tip */}
        <div className="mt-5 pt-3 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
          <span>
            💡 Scan with any phone on the same Wi-Fi ({lanUrl || baseUrl}) to jump straight to that table's order page.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-zinc-800 text-zinc-300 hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Printer, CheckCircle, IndianRupee } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelInfo';

export default function BillReceiptModal({ bill, isOpen, onClose }) {
  if (!isOpen || !bill) return null;

  const handlePrint = () => {
    window.print();
  };

  const items = Array.isArray(bill.items) ? bill.items : [];
  const itemsSubtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const hasItems = items.length > 0;
  const subtotal = hasItems ? itemsSubtotal : Math.round((Number(bill.total) || 0) / 1.05);
  const gst = hasItems ? Math.round(subtotal * 0.05) : (Number(bill.total) || 0) - subtotal;
  const grandTotal = hasItems ? subtotal + gst : (Number(bill.total) || 0);

  // Direct UPI Payment Intent string for 7410171952
  const upiPayUrl = `upi://pay?pa=${HOTEL_INFO.upiId}&pn=Hotel%20Jaydeep&am=${grandTotal}&cu=INR&tn=Table%20${bill.tableNumber}%20Bill`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none overflow-y-auto">
      <div className="w-full max-w-md bg-[#12131d] border border-amber-500/30 rounded-3xl p-5 shadow-2xl relative my-auto">
        {/* Top Controls */}
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <span className="text-sm font-bold text-amber-300">Customer Bill / Tax Invoice</span>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5 transition"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Bill</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-zinc-800 text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable 80mm Thermal Receipt Structure */}
        <div
          id="printable-receipt"
          className="my-4 bg-white text-stone-950 p-5 rounded-2xl font-mono text-xs shadow-lg max-w-sm mx-auto"
        >
          {/* Header */}
          <div className="text-center pb-3 border-b-2 border-dashed border-stone-800">
            <h2 className="text-lg font-black tracking-wider uppercase font-serif">
              {HOTEL_INFO.name}
            </h2>
            <p className="text-[10px] font-bold text-stone-600">
              {HOTEL_INFO.tagline}
            </p>
            <p className="text-[9px] text-stone-500 mt-1">
              Prop. {HOTEL_INFO.owner} • 📞 {HOTEL_INFO.phoneDisplay}
            </p>
            <p className="text-[8px] text-stone-500 leading-tight">
              {HOTEL_INFO.address.full}
            </p>
          </div>

          {/* Table & Invoice Details */}
          <div className="py-2.5 border-b border-dashed border-stone-400 text-[10px] flex justify-between">
            <div>
              <p><strong>Table:</strong> #{bill.tableNumber}</p>
              {bill.customerName && <p><strong>Guest:</strong> {bill.customerName}</p>}
              <p><strong>Bill No:</strong> HJ-{bill.id ? bill.id.slice(-5) : '8921'}</p>
            </div>
            <div className="text-right">
              <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
              <p><strong>Time:</strong> {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
          </div>

          {/* Itemized Table */}
          <div className="py-2.5 border-b-2 border-dashed border-stone-800">
            {hasItems ? (
              <>
                <div className="flex justify-between font-bold text-[10px] border-b border-stone-300 pb-1 mb-1">
                  <span className="w-1/2">Item</span>
                  <span className="w-1/6 text-center">Qty</span>
                  <span className="w-1/6 text-right">Rate</span>
                  <span className="w-1/6 text-right">Amt</span>
                </div>

                <div className="space-y-1 text-[10px]">
                  {items.map((it, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span className="w-1/2 truncate font-medium">{it.name}</span>
                      <span className="w-1/6 text-center">{it.quantity}</span>
                      <span className="w-1/6 text-right">{it.price}</span>
                      <span className="w-1/6 text-right font-bold">{it.price * it.quantity}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-[10px] space-y-1">
                <p className="font-bold border-b border-stone-300 pb-1">Order Details:</p>
                <p className="font-medium leading-relaxed">{bill.typedOrder || 'Table Order'}</p>
              </div>
            )}
          </div>

          {/* Calculations */}
          <div className="py-2 text-[10px] space-y-1 border-b border-dashed border-stone-400">
            <div className="flex justify-between">
              <span>Item Subtotal:</span>
              <span>₹{subtotal}.00</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>CGST (2.5%):</span>
              <span>₹{Math.round(gst / 2)}.00</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>SGST (2.5%):</span>
              <span>₹{Math.round(gst / 2)}.00</span>
            </div>
            <div className="flex justify-between text-sm font-black pt-1.5 border-t border-stone-800 text-stone-950">
              <span>GRAND TOTAL:</span>
              <span>₹{grandTotal}.00</span>
            </div>
          </div>

          {/* UPI Scan to Pay */}
          <div className="pt-3 text-center flex flex-col items-center">
            <p className="text-[9px] font-bold uppercase tracking-wider mb-1">
              Scan with GPay / PhonePe / Paytm to Pay:
            </p>
            <div className="p-1 border border-stone-300 rounded bg-white my-1">
              <QRCodeSVG value={upiPayUrl} size={90} level="M" />
            </div>
            <p className="text-[8px] text-stone-600">UPI ID: {HOTEL_INFO.upiId}</p>
          </div>

          {/* Thank You Note */}
          <div className="text-center pt-3 mt-2 border-t border-dashed border-stone-300 text-[9px] text-stone-600">
            <p className="font-bold">Thank You for Visiting Hotel Jaydeep!</p>
            <p>Please Visit Again with Family & Friends 🍺🍽️</p>
          </div>
        </div>

        {/* Modal Bottom Close */}
        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold transition"
        >
          Close Bill
        </button>
      </div>
    </div>
  );
}

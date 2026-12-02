import React from 'react';
import { X, Trash2, Plus, Minus, Send, ReceiptText, Sparkles, ChefHat } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  tableNumber,
  onUpdateQuantity,
  onClearCart,
  onPlaceOrder,
  orderNotes,
  setOrderNotes
}) {
  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const gst = Math.round(subtotal * 0.05); // 5% GST
  const grandTotal = subtotal + gst;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden select-none">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#11121a] border-l border-amber-500/20 shadow-2xl flex flex-col justify-between">
          {/* Cart Header */}
          <div className="p-5 border-b border-zinc-800 bg-zinc-900/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <ChefHat className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-zinc-100 flex items-center gap-2">
                  <span>Table #{tableNumber || '1'} Order</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {cart.reduce((sum, i) => sum + i.quantity, 0)} items
                  </span>
                </h2>
                <p className="text-xs text-zinc-400">Hotel Jaydeep Kitchen & Bar</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-zinc-400 py-12">
                <ReceiptText className="w-12 h-12 text-zinc-600 mb-3" />
                <p className="text-base font-bold text-zinc-300">Your order is empty</p>
                <p className="text-xs text-zinc-500 mt-1">Select chilled beers or delicious food from the menu.</p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-between gap-3"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          item.isVeg ? 'bg-emerald-500' : 'bg-red-500'
                        }`}
                      />
                      <h4 className="text-sm font-semibold text-zinc-200">{item.name}</h4>
                    </div>
                    <div className="text-xs text-amber-400 font-medium mt-0.5">
                      ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
                    </div>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex items-center gap-2 bg-zinc-800 px-2 py-1 rounded-lg border border-zinc-700">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="w-5 h-5 rounded flex items-center justify-center text-zinc-300 hover:text-white transition"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-4 text-center text-xs font-bold text-amber-300">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="w-5 h-5 rounded flex items-center justify-center text-zinc-300 hover:text-white transition"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))
            )}

            {/* Special Instructions / Notes */}
            {cart.length > 0 && (
              <div className="mt-4 pt-3 border-t border-zinc-800">
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Special Kitchen Request (Optional):
                </label>
                <input
                  type="text"
                  placeholder="e.g. Extra chilled beer, less spicy, serve chakhna first..."
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-500"
                />
              </div>
            )}
          </div>

          {/* Cart Footer / Bill Calculation */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-zinc-800 bg-zinc-900/90 space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Item Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Restaurant GST (5%)</span>
                  <span>₹{gst}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-amber-300 pt-1.5 border-t border-zinc-800">
                  <span>Payable Total</span>
                  <span className="text-lg">₹{grandTotal}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  onClick={onClearCart}
                  className="p-3 rounded-xl bg-zinc-800 hover:bg-red-950/40 text-zinc-400 hover:text-red-400 border border-zinc-700 transition"
                  title="Clear Cart"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={onPlaceOrder}
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-stone-950 font-bold text-sm tracking-wide shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 transition active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Order to Kitchen & Bar</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

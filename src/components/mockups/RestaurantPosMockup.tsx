import React, { useState } from 'react';
import { Utensils, Printer, Plus, Minus, Trash2, Check, DollarSign, Clock } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export const RestaurantPosMockup: React.FC = () => {
  const [selectedTable, setSelectedTable] = useState('T-04');
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([
    { id: '1', name: 'Paneer Butter Masala', price: 12.50, qty: 1 },
    { id: '2', name: 'Garlic Butter Naan', price: 3.00, qty: 3 },
    { id: '3', name: 'Mango Lassi', price: 4.50, qty: 2 },
  ]);

  const menuCategories = [
    { name: 'Starters', items: [{ id: '4', name: 'Veg Spring Rolls', price: 6.00 }, { id: '5', name: 'Crispy Corn', price: 7.50 }] },
    { name: 'Main Course', items: [{ id: '1', name: 'Paneer Butter Masala', price: 12.50 }, { id: '6', name: 'Dal Makhani', price: 10.00 }] },
    { name: 'Breads & Rice', items: [{ id: '2', name: 'Garlic Butter Naan', price: 3.00 }, { id: '7', name: 'Jeera Rice', price: 5.00 }] },
  ];

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const addItemToCart = (menuItem: { id: string; name: string; price: number }) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === menuItem.id);
      if (existing) {
        return prev.map(i => i.id === menuItem.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...menuItem, qty: 1 }];
    });
  };

  const subtotal = cart.reduce((acc, i) => acc + (i.price * i.qty), 0);
  const tax = subtotal * 0.05;
  const grandTotal = subtotal + tax;

  return (
    <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-2xl text-slate-100 font-sans text-xs sm:text-sm">
      {/* Header */}
      <div className="bg-slate-950 p-3 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Utensils className="w-4 h-4 text-emerald-400" />
          <span className="font-semibold text-white">POS Express Billing Terminal</span>
          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] border border-emerald-500/20 font-mono">
            Table: {selectedTable}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
          <Clock className="w-3.5 h-3.5 text-amber-400" /> Offline KOT Sync Ready
        </div>
      </div>

      {/* Main Grid: Left Menu & Right Cart */}
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-800">
        {/* Left Column: Tables & Menu Items */}
        <div className="md:col-span-2 p-3 space-y-3 bg-slate-900/60">
          {/* Floor Tables Strip */}
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400 mb-1.5 tracking-wider">Active Tables</p>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {['T-01', 'T-02', 'T-03', 'T-04', 'T-05', 'T-06'].map((tbl) => (
                <button
                  key={tbl}
                  onClick={() => setSelectedTable(tbl)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-medium transition cursor-pointer ${
                    selectedTable === tbl
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold shadow-md shadow-emerald-500/20'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750'
                  }`}
                >
                  {tbl}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Menu Selection */}
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400 mb-1.5 tracking-wider">Quick Select Menu</p>
            <div className="space-y-2">
              {menuCategories.map((cat) => (
                <div key={cat.name} className="space-y-1">
                  <span className="text-[11px] text-slate-400 font-medium">{cat.name}</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {cat.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => addItemToCart(item)}
                        className="p-2 rounded bg-slate-800/80 hover:bg-slate-750 border border-slate-700/80 text-left transition flex items-center justify-between group cursor-pointer"
                      >
                        <span className="font-medium text-slate-200 group-hover:text-white truncate">{item.name}</span>
                        <span className="text-emerald-400 font-mono text-[11px] font-semibold">${item.price.toFixed(2)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Billing Cart & Receipt Action */}
        <div className="p-3 bg-slate-950 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-800">
              <span className="font-semibold text-slate-200">Current Order ({cart.length})</span>
              <button 
                onClick={() => setCart([])}
                className="text-[10px] text-red-400 hover:text-red-300 transition"
              >
                Clear Cart
              </button>
            </div>

            {/* Cart Items List */}
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-1.5 rounded bg-slate-900 border border-slate-800">
                  <div className="flex-1 min-w-0 mr-2">
                    <p className="font-medium text-slate-200 truncate">{item.name}</p>
                    <p className="text-[10px] text-slate-400 font-mono">${(item.price * item.qty).toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">
                    <button onClick={() => updateQty(item.id, -1)} className="text-slate-400 hover:text-white cursor-pointer"><Minus className="w-3 h-3" /></button>
                    <span className="font-mono text-xs font-semibold px-1 text-emerald-400">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="text-slate-400 hover:text-white cursor-pointer"><Plus className="w-3 h-3" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Checkout Total Breakdown */}
          <div className="mt-3 pt-3 border-t border-slate-800 space-y-2">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-slate-400"><span>Subtotal</span><span className="font-mono">${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-slate-400"><span>GST Tax (5%)</span><span className="font-mono">${tax.toFixed(2)}</span></div>
              <div className="flex justify-between text-base font-bold text-emerald-400 pt-1 border-t border-slate-800">
                <span>Grand Total</span>
                <span className="font-mono">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => setShowReceiptModal(true)}
              className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Generate Receipt (KOT)
            </button>
          </div>
        </div>
      </div>

      {/* Simulated Receipt Preview Modal */}
      {showReceiptModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white text-slate-900 rounded-lg p-5 max-w-xs w-full font-mono text-xs shadow-2xl space-y-3">
            <div className="text-center border-b pb-2 border-slate-200">
              <h5 className="font-bold text-sm">Gourmet Haven Restaurant</h5>
              <p className="text-[10px] text-slate-500">Table: {selectedTable} | Order #9042</p>
              <p className="text-[10px] text-slate-400">Laravel POS Integration Engine</p>
            </div>
            <div className="space-y-1">
              {cart.map((i) => (
                <div key={i.id} className="flex justify-between">
                  <span>{i.qty}x {i.name}</span>
                  <span>${(i.price * i.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-dashed pt-2 space-y-0.5 text-right font-bold">
              <p>Total: ${grandTotal.toFixed(2)}</p>
            </div>
            <button
              onClick={() => setShowReceiptModal(false)}
              className="w-full py-1.5 bg-slate-900 text-white rounded text-center text-xs font-sans font-semibold cursor-pointer"
            >
              Close Print Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

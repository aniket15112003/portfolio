import React, { useState } from 'react';
import { Utensils, Clock, CheckCircle2, ShoppingBag, Flame, Sparkles } from 'lucide-react';

export const ThreeRestaurantMockup: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'mains' | 'desserts'>('all');
  const [cartCount, setCartCount] = useState(3);

  const menuItems = [
    { id: '1', name: 'Artisanal Truffle Paneer', category: 'mains', price: '₹480', prepTime: '15 mins', calories: '340 kcal', badge: 'Chef Special' },
    { id: '2', name: 'Saffron Reduction Risotto', category: 'mains', price: '₹520', prepTime: '20 mins', calories: '410 kcal', badge: 'Popular' },
    { id: '3', name: 'Belgian Dark Chocolate Sphere', category: 'desserts', price: '₹350', prepTime: '10 mins', calories: '280 kcal', badge: 'Signature' },
  ];

  const filteredItems = selectedCategory === 'all' ? menuItems : menuItems.filter(i => i.category === selectedCategory);

  return (
    <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-2xl text-slate-100 font-sans text-xs sm:text-sm">
      {/* Header Bar */}
      <div className="bg-slate-950 p-3 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Utensils className="w-4 h-4 text-amber-400" />
          <span className="font-semibold text-white">Gourmet Digital Ordering System</span>
          <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 text-[10px] border border-amber-500/20 font-mono">
            Interactive POS & Menu
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded bg-slate-800 text-amber-300 font-mono text-xs flex items-center gap-1.5 border border-slate-700">
            <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
            <span>Order Cart ({cartCount})</span>
          </span>
        </div>
      </div>

      {/* Main UI Area */}
      <div className="p-4 bg-slate-900 space-y-4">
        {/* Category Filter Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex gap-2">
            {(['all', 'mains', 'desserts'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-bold capitalize transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-amber-400" /> Live Kitchen Queue: Active
          </span>
        </div>

        {/* Menu Items List */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-col justify-between hover:border-amber-500/50 transition">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 text-[9px] font-bold border border-amber-500/20">
                    {item.badge}
                  </span>
                  <span className="text-xs font-mono font-bold text-amber-400">{item.price}</span>
                </div>
                <h4 className="font-bold text-slate-100 text-xs">{item.name}</h4>
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-500" /> {item.prepTime}
                  </span>
                  <span>• {item.calories}</span>
                </div>
              </div>

              <button
                onClick={() => setCartCount(prev => prev + 1)}
                className="mt-3 w-full py-1.5 bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 font-bold text-[11px] rounded-lg transition cursor-pointer flex items-center justify-center gap-1"
              >
                <ShoppingBag className="w-3 h-3" /> Add to Order
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Status */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span className="flex items-center gap-1.5 text-emerald-400">
          <CheckCircle2 className="w-3.5 h-3.5" /> Kitchen Display System Syncing Real-Time
        </span>
        <span>Table #12 • Active Session</span>
      </div>
    </div>
  );
};

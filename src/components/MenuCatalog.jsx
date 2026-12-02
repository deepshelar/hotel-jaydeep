import React, { useState, useMemo } from 'react';
import { Search, Plus, Minus, Check, Flame, Beer, Sparkles, Filter } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';

export default function MenuCatalog({ cart, onAddToCart, onUpdateQuantity }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all'); // all, veg, nonveg, beer

  // Filtered menu items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;

      // Search match
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        (item.tag && item.tag.toLowerCase().includes(query));

      // Quick filter
      let matchesFilter = true;
      if (filterType === 'veg') matchesFilter = item.isVeg;
      if (filterType === 'nonveg') matchesFilter = !item.isVeg;
      if (filterType === 'beer') matchesFilter = item.category === 'beer' || item.category === 'spirits';

      return matchesCategory && matchesSearch && matchesFilter;
    });
  }, [activeCategory, searchQuery, filterType]);

  const getItemQuantity = (itemId) => {
    const found = cart.find((i) => i.id === itemId);
    return found ? found.quantity : 0;
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Search and Filters Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search Kingfisher, Chicken Sukka, Shev Bhaji..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900/90 border border-amber-500/20 text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        {/* Veg / Non-Veg / Bar Fast Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              filterType === 'all'
                ? 'bg-amber-500 text-stone-950 font-bold'
                : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-zinc-200'
            }`}
          >
            All Items
          </button>
          <button
            onClick={() => setFilterType('beer')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition ${
              filterType === 'beer'
                ? 'bg-amber-500 text-stone-950 font-bold'
                : 'bg-zinc-900 text-amber-400 border border-amber-500/30 hover:bg-amber-500/10'
            }`}
          >
            <span>🍺</span>
            <span>Chilled Beers & Drinks</span>
          </button>
          <button
            onClick={() => setFilterType('nonveg')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition ${
              filterType === 'nonveg'
                ? 'bg-red-500 text-white font-bold'
                : 'bg-zinc-900 text-red-400 border border-red-500/30 hover:bg-red-500/10'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span>Non-Veg Special</span>
          </button>
          <button
            onClick={() => setFilterType('veg')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition ${
              filterType === 'veg'
                ? 'bg-emerald-500 text-stone-950 font-bold'
                : 'bg-zinc-900 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/10'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Pure Veg</span>
          </button>
        </div>
      </div>

      {/* Categories Horizontal Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-6">
        {MENU_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 shadow-md shadow-amber-500/25 scale-[1.02]'
                  : 'bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 border border-zinc-800'
              }`}
            >
              <span className="text-base">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Menu Item Grid */}
      {filteredItems.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center text-zinc-400">
          <Beer className="w-12 h-12 text-amber-500/50 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-zinc-200">No items found</h3>
          <p className="text-xs text-zinc-500 mt-1">Try searching for something else or switch category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredItems.map((item) => {
            const quantity = getItemQuantity(item.id);
            return (
              <div
                key={item.id}
                className="glass-panel hover:border-amber-500/40 rounded-2xl p-4 sm:p-5 transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      {/* Veg / Non-Veg Indicator */}
                      <span
                        className={`w-4 h-4 rounded-sm border flex items-center justify-center p-0.5 ${
                          item.isVeg ? 'border-emerald-500' : 'border-red-500'
                        }`}
                        title={item.isVeg ? 'Pure Vegetarian' : 'Non-Vegetarian'}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            item.isVeg ? 'bg-emerald-500' : 'bg-red-500'
                          }`}
                        />
                      </span>

                      {item.volume && (
                        <span className="text-[11px] font-medium text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                          {item.volume}
                        </span>
                      )}
                    </div>

                    {item.tag && (
                      <span className="text-[10px] font-bold tracking-wide uppercase px-2 py-0.5 rounded bg-zinc-800 text-amber-300 border border-amber-500/20">
                        {item.tag}
                      </span>
                    )}
                  </div>

                  {/* Title and Price */}
                  <div className="flex items-start justify-between gap-2 mt-1">
                    <h3 className="text-base font-bold text-zinc-100 group-hover:text-amber-300 transition-colors">
                      {item.name}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  {item.alcohol && (
                    <span className="inline-block text-[11px] text-zinc-500 mt-1">
                      Strength: {item.alcohol}
                    </span>
                  )}
                </div>

                {/* Bottom Price & Add to Cart button */}
                <div className="flex items-center justify-between pt-4 mt-3 border-t border-zinc-800/80">
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs text-amber-400 font-semibold">₹</span>
                    <span className="text-xl font-extrabold text-amber-300">{item.price}</span>
                  </div>

                  {quantity === 0 ? (
                    <button
                      onClick={() => onAddToCart(item)}
                      className="px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-stone-950 border border-amber-500/30 hover:border-amber-500 text-xs font-bold transition-all flex items-center gap-1.5 active:scale-95"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>ADD</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 bg-amber-500 text-stone-950 px-2 py-1 rounded-xl font-bold shadow-md shadow-amber-500/20">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="w-6 h-6 rounded-lg bg-stone-950/20 hover:bg-stone-950/30 flex items-center justify-center transition"
                      >
                        <Minus className="w-3 h-3 text-stone-950" />
                      </button>
                      <span className="w-5 text-center text-xs font-black">{quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="w-6 h-6 rounded-lg bg-stone-950/20 hover:bg-stone-950/30 flex items-center justify-center transition"
                      >
                        <Plus className="w-3 h-3 text-stone-950" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

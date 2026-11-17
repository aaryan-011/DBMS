import React, { useState } from 'react';
import { X, Plus, Minus, Popcorn, Coffee, ArrowRight } from 'lucide-react';
import { ConcessionItem } from '../types/cinema';
import { MOCK_CONCESSIONS } from '../data/mockCinemaData';

interface ConcessionsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedConcessions: { item: ConcessionItem; quantity: number }[];
  onUpdateQuantity: (item: ConcessionItem, delta: number) => void;
  onProceedToCheckout: () => void;
}

export const ConcessionsDrawer: React.FC<ConcessionsDrawerProps> = ({
  isOpen,
  onClose,
  selectedConcessions,
  onUpdateQuantity,
  onProceedToCheckout,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  if (!isOpen) return null;

  const categories = ['All', 'Popcorn', 'Gourmet', 'Combos', 'Beverages'];
  const filteredItems = activeCategory === 'All'
    ? MOCK_CONCESSIONS
    : MOCK_CONCESSIONS.filter(c => c.category === activeCategory);

  const getQuantity = (id: string) => {
    const entry = selectedConcessions.find(c => c.item.id === id);
    return entry ? entry.quantity : 0;
  };

  const totalSnackAmount = selectedConcessions.reduce(
    (acc, curr) => acc + curr.item.price * curr.quantity,
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Cinema Concession Add-ons"
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-lg bg-[#0D121D] border-l border-white/10 shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-400/10 text-amber-400 flex items-center justify-center">
                <Popcorn className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white font-display">
                  Concession Lounge
                </h2>
                <p className="text-xs text-slate-400">
                  Gourmet snacks delivered directly to your recliner
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close concessions"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Category Tabs */}
          <div className="px-6 py-3 border-b border-white/5 flex items-center gap-2 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat
                    ? 'bg-amber-400 text-black font-semibold'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {filteredItems.map((item) => {
              const qty = getQuantity(item.id);

              return (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-white/20 transition-all"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider">
                        {item.category}
                      </span>
                      <span className="text-slate-600">·</span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {item.calories}
                      </span>
                      <span className="text-slate-600">·</span>
                      <span className="text-[10px] text-emerald-400 font-medium">
                        {item.dietary}
                      </span>
                    </div>

                    <h3 className="text-sm font-semibold text-white mb-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 shrink-0">
                    <span className="text-sm font-bold text-white font-mono tabular-nums">
                      ${item.price.toFixed(2)}
                    </span>

                    {qty === 0 ? (
                      <button
                        onClick={() => onUpdateQuantity(item, 1)}
                        className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-amber-400 hover:text-black text-white text-xs font-semibold transition-colors flex items-center gap-1.5 border border-white/10"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 bg-white/10 rounded-lg p-1 border border-white/10">
                        <button
                          onClick={() => onUpdateQuantity(item, -1)}
                          className="w-6 h-6 rounded flex items-center justify-center hover:bg-white/20 text-white"
                          aria-label={`Decrease ${item.name}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono font-bold text-white px-1">
                          {qty}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item, 1)}
                          className="w-6 h-6 rounded flex items-center justify-center hover:bg-white/20 text-white"
                          aria-label={`Increase ${item.name}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer Bar */}
          <div className="p-6 border-t border-white/10 bg-[#090C14]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-slate-400">Concessions Subtotal</span>
              <span className="text-base font-bold text-white font-mono tabular-nums">
                ${totalSnackAmount.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onProceedToCheckout}
                className="px-4 py-2.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition-colors border border-white/10"
              >
                Skip Concessions
              </button>

              <button
                onClick={onProceedToCheckout}
                className="flex-1 px-4 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-amber-400/20"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

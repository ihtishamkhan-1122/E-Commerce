import React, { useState, useEffect } from 'react';
import { X, Search } from 'lucide-react';
import { PERFUMES, formatPKR } from '../data/perfumes';
import { useStore } from '../context/StoreContext';

export default function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen, setSelectedProduct } = useStore();
  const [q, setQ] = useState('');

  useEffect(() => {
    if (!isSearchOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setIsSearchOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const matches = PERFUMES.filter((p) =>
    [p.name, p.brand, p.family, ...p.topNotes, ...p.heartNotes, ...p.baseNotes]
      .join(' ')
      .toLowerCase()
      .includes(q.trim().toLowerCase())
  );

  return (
    <div role="dialog" aria-modal="true" aria-label="Search Ihtisham Perfumes" className="fixed inset-0 z-[85] bg-obsidian/95 backdrop-blur-xl p-6 sm:p-10 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <span className="font-serif text-2xl tracking-[0.2em] text-champagne">SEARCH IHTISHAM PERFUMES</span>
          <button type="button" onClick={() => setIsSearchOpen(false)} aria-label="Close search" className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:border-champagne">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="relative mb-8">
          <Search className="w-5 h-5 text-champagne absolute left-5 top-1/2 -translate-y-1/2" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search fragrances" placeholder="Search houses, scents, or notes..." className="w-full bg-charcoal border border-champagne/30 rounded-2xl pl-14 pr-5 py-4 text-base text-ivory outline-none" />
        </div>
        {matches.length === 0 ? (
          <div className="text-center py-14 space-y-3">
            <p className="font-serif text-2xl text-ivory">No fragrances matched "{q}"</p>
            <button type="button" onClick={() => setQ('')} className="px-5 py-2 rounded-full border border-champagne/50 text-champagne text-xs uppercase tracking-[0.18em]">
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {matches.map((p) => (
              <button key={p.id} type="button" onClick={() => { setIsSearchOpen(false); setSelectedProduct(p); }} className="flex items-center gap-4 p-3 rounded-2xl bg-charcoal border border-white/10 hover:border-champagne/50 text-left transition-colors">
                <img src={p.thumb} alt={p.name} width="160" height="200" loading="lazy" decoding="async" className="w-16 h-20 rounded-xl object-cover bg-obsidian" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-champagne">{p.brand}</p>
                  <p className="font-serif text-xl">{p.name}</p>
                  <p className="text-xs text-ivory/65">{formatPKR(p.pricePKR)}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

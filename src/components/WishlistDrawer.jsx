import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PERFUMES, formatPKR } from '../data/perfumes';

export default function WishlistDrawer() {
  const { isWishlistOpen, setIsWishlistOpen, wishlist, toggleWishlist, addToCart } = useStore();

  useEffect(() => {
    if (!isWishlistOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setIsWishlistOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isWishlistOpen, setIsWishlistOpen]);

  if (!isWishlistOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
      onClick={(e) => { if (e.target === e.currentTarget) setIsWishlistOpen(false); }}
      className="fixed inset-0 z-[85] flex justify-end bg-black/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-md bg-charcoal border-l border-champagne/20 h-full flex flex-col">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h3 className="font-serif text-2xl text-ivory">Your Wishlist</h3>
          <button type="button" onClick={() => setIsWishlistOpen(false)} aria-label="Close wishlist" className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-champagne">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {wishlist.length === 0 ? (
            <p className="text-center text-ivory/55 py-16">No saved fragrances yet.</p>
          ) : (
            wishlist.map((id) => {
              const p = PERFUMES.find((x) => x.id === id);
              if (!p) return null;
              return (
                <div key={id} className="flex gap-4 p-3.5 rounded-2xl bg-obsidian/70 border border-white/10">
                  <img src={p.thumb} alt={p.name} width="160" height="200" loading="lazy" decoding="async" className="w-16 h-20 rounded-xl object-cover bg-charcoal" />
                  <div className="flex-1">
                    <h4 className="font-serif text-lg">{p.name}</h4>
                    <p className="font-serif text-champagne">{formatPKR(p.pricePKR)}</p>
                    <div className="flex gap-2 mt-2">
                      <button type="button" onClick={() => { addToCart(p.id, 1, 1); toggleWishlist(p.id); }} className="px-3 py-1.5 rounded-full bg-champagne text-obsidian text-[10px] uppercase font-semibold">Move to Bag</button>
                      <button type="button" onClick={() => toggleWishlist(p.id)} className="px-3 py-1.5 rounded-full border border-white/15 text-[10px] uppercase">Remove</button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

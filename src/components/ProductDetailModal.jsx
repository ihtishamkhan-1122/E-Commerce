import React, { useState, useEffect } from 'react';
import { X, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OWNER, formatPKR, buildWhatsAppUrl, buildEmailUrl } from '../data/perfumes';
import { WhatsAppIcon, EmailLogoIcon } from './BrandIcons';

export default function ProductDetailModal() {
  const { selectedProduct, setSelectedProduct, addToCart, toggleWishlist, wishlist, setIsCheckoutOpen } = useStore();
  const [sizeIdx, setSizeIdx] = useState(1);
  const [qty, setQty] = useState(1);

  useEffect(() => { setSizeIdx(1); setQty(1); }, [selectedProduct]);

  useEffect(() => {
    if (!selectedProduct) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setSelectedProduct(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProduct, setSelectedProduct]);

  if (!selectedProduct) return null;

  const p = selectedProduct;
  const sizeObj = p.sizes[sizeIdx] || p.sizes[1];
  const totalPKR = sizeObj.pricePKR * qty;
  const wished = wishlist.includes(p.id);
  const msg = `Hello ${OWNER.name}, I am interested in ${p.name} (${sizeObj.label}, Qty: ${qty}, Total: ${formatPKR(totalPKR)}) from ${OWNER.brand}. Please share more details or confirm my order.`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${p.name} Details`}
      onClick={(e) => { if (e.target === e.currentTarget) setSelectedProduct(null); }}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-charcoal border border-champagne/25 p-6 sm:p-8">
        <button type="button" onClick={() => setSelectedProduct(null)} aria-label="Close product details" className="absolute top-5 right-5 w-10 h-10 rounded-full bg-obsidian/80 border border-white/15 flex items-center justify-center hover:border-champagne">
          <X className="w-5 h-5" />
        </button>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <img src={p.image} alt={`${p.name} Eau de Parfum`} width="800" height="1000" decoding="async" className="w-full aspect-[4/5] object-cover rounded-2xl border border-champagne/25 bg-obsidian" />
          </div>
          <div className="md:col-span-7 space-y-5">
            <p className="text-xs uppercase tracking-[0.3em] text-champagne">{p.brand} • {p.family}</p>
            <h3 className="font-serif text-4xl text-ivory font-semibold">{p.name}</h3>
            <p className="font-serif text-3xl text-champagne font-semibold">{formatPKR(totalPKR)}</p>
            <p className="text-sm text-ivory/80 font-light">{p.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl bg-obsidian/70 p-3"><p className="text-champagne uppercase mb-1">Top</p>{p.topNotes.join(', ')}</div>
              <div className="rounded-xl bg-obsidian/70 p-3"><p className="text-champagne uppercase mb-1">Heart</p>{p.heartNotes.join(', ')}</div>
              <div className="rounded-xl bg-obsidian/70 p-3"><p className="text-champagne uppercase mb-1">Base</p>{p.baseNotes.join(', ')}</div>
            </div>
            <div className="flex flex-wrap gap-2">
              {p.sizes.map((s, idx) => (
                <button key={s.label} type="button" onClick={() => setSizeIdx(idx)} className={`px-4 py-2 rounded-xl text-xs border transition-colors ${idx === sizeIdx ? 'border-champagne bg-champagne/15 text-champagne font-semibold' : 'border-white/15 text-ivory/70 hover:border-champagne/50'}`}>
                  {s.label} — {formatPKR(s.pricePKR)}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center rounded-full border border-white/15">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="w-10 h-10">−</button>
                <span className="w-8 text-center text-sm">{qty}</span>
                <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity" className="w-10 h-10">+</button>
              </div>
              <button type="button" onClick={() => { addToCart(p.id, sizeIdx, qty, true); setSelectedProduct(null); }} className="flex-1 py-3 px-5 rounded-full bg-champagne text-obsidian font-semibold text-xs uppercase tracking-[0.18em]">Add to Bag</button>
              <button type="button" onClick={() => { addToCart(p.id, sizeIdx, qty, false); setSelectedProduct(null); setIsCheckoutOpen(true); }} className="flex-1 py-3 px-5 rounded-full border border-champagne text-champagne font-semibold text-xs uppercase tracking-[0.18em] hover:bg-champagne hover:text-obsidian transition-colors">Buy Now</button>
              <button type="button" onClick={() => toggleWishlist(p.id)} aria-label="Toggle wishlist" className={`w-11 h-11 rounded-full border flex items-center justify-center ${wished ? 'border-champagne text-champagne' : 'border-white/15'}`}>
                <Heart className={`w-4 h-4 ${wished ? 'fill-current' : ''}`} />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10">
              <a href={buildWhatsAppUrl(msg)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366]/15 border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366] hover:text-obsidian text-xs uppercase font-semibold transition-all">
                <WhatsAppIcon className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>
              <a href={buildEmailUrl(`Perfume Inquiry: ${p.name} - ${OWNER.brand}`, msg)} className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-champagne/15 border border-champagne/50 text-champagne hover:bg-champagne hover:text-obsidian text-xs uppercase font-semibold transition-all">
                <EmailLogoIcon className="w-4 h-4" />
                <span>Inquire via Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

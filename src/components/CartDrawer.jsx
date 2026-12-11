import React, { useEffect } from 'react';
import { X, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PERFUMES, formatPKR } from '../data/perfumes';
import { WhatsAppIcon } from './BrandIcons';

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cart, updateCartQty, removeFromCart, subtotal, shipping, total, setIsCheckoutOpen } = useStore();

  useEffect(() => {
    if (!isCartOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setIsCartOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={(e) => { if (e.target === e.currentTarget) setIsCartOpen(false); }}
      className="fixed inset-0 z-[85] flex justify-end bg-black/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-md bg-charcoal border-l border-champagne/20 h-full flex flex-col">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h3 className="font-serif text-2xl text-ivory">Shopping Bag</h3>
          <button type="button" onClick={() => setIsCartOpen(false)} aria-label="Close shopping bag" className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-champagne">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <p className="text-center text-ivory/55 py-16">Your shopping bag is empty.</p>
          ) : (
            cart.map((item) => {
              const p = PERFUMES.find((x) => x.id === item.productId);
              if (!p) return null;
              return (
                <div key={item.key} className="flex gap-4 p-3.5 rounded-2xl bg-obsidian/70 border border-white/10">
                  <img src={p.thumb} alt={p.name} width="160" height="200" loading="lazy" decoding="async" className="w-16 h-20 rounded-xl object-cover bg-charcoal" />
                  <div className="flex-1">
                    <div className="flex justify-between gap-2">
                      <h4 className="font-serif text-lg">{p.name}</h4>
                      <button type="button" onClick={() => removeFromCart(item.key)} aria-label={`Remove ${p.name}`} className="text-ivory/45 hover:text-red-400">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-ivory/55">{item.sizeLabel} • {formatPKR(item.unitPricePKR)}</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center rounded-full border border-white/15">
                        <button type="button" onClick={() => updateCartQty(item.key, -1)} aria-label="Decrease quantity" className="w-7 h-7 text-xs">−</button>
                        <span className="w-7 text-center text-xs">{item.qty}</span>
                        <button type="button" onClick={() => updateCartQty(item.key, 1)} aria-label="Increase quantity" className="w-7 h-7 text-xs">+</button>
                      </div>
                      <span className="font-serif text-base text-champagne">{formatPKR(item.unitPricePKR * item.qty)}</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
        {cart.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-obsidian/70 space-y-4">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-ivory/70"><span>Subtotal</span><span>{formatPKR(subtotal)}</span></div>
              <div className="flex justify-between text-ivory/70"><span>Pakistan Courier</span><span>{shipping === 0 ? 'Complimentary' : formatPKR(shipping)}</span></div>
              <div className="flex justify-between font-semibold pt-2 border-t border-white/10"><span>Total</span><span className="font-serif text-2xl text-champagne">{formatPKR(total)}</span></div>
            </div>
            <button
              type="button"
              onClick={() => { setIsCartOpen(false); setIsCheckoutOpen(true); }}
              className="w-full py-3.5 rounded-full bg-[#25D366] text-obsidian font-semibold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:brightness-110 transition-all"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Enter Details &amp; Order on WhatsApp</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

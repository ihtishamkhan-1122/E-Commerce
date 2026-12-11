import React, { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OWNER, PERFUMES, formatPKR, buildWhatsAppUrl } from '../data/perfumes';
import { WhatsAppIcon } from './BrandIcons';

export default function CheckoutModal() {
  const { isCheckoutOpen, setIsCheckoutOpen, cart, subtotal, shipping, total, clearCart, showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [sentUrl, setSentUrl] = useState(null);

  const closeModal = () => {
    setSentUrl(null);
    setError('');
    setIsCheckoutOpen(false);
  };

  useEffect(() => {
    if (!isCheckoutOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') closeModal(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCheckoutOpen]);

  if (!isCheckoutOpen) return null;

  const submit = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      setError('Your shopping bag is empty. Please add a fragrance first.');
      return;
    }
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanAddress = address.trim();

    if (cleanName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (cleanAddress.length < 6) {
      setError('Please enter your complete delivery address and city.');
      return;
    }

    setError('');
    const ref = `IP-${Math.floor(100000 + Math.random() * 900000)}`;
    const lines = cart
      .map((i, idx) => {
        const p = PERFUMES.find((x) => x.id === i.productId);
        return `${idx + 1}. ${p ? p.name : i.productId} (${i.sizeLabel}) x${i.qty} — ${formatPKR(i.unitPricePKR * i.qty)}`;
      })
      .join('\n');

    const msg = `Assalam-o-Alaikum ${OWNER.name},\nNew Perfume Order via *${OWNER.brand}* (${ref})\n\n*Order Items:*\n${lines}\n\n*Subtotal:* ${formatPKR(subtotal)}\n*Shipping:* ${shipping === 0 ? 'Complimentary' : formatPKR(shipping)}\n*Grand Total:* ${formatPKR(total)}\n\n*Customer Details:*\nName: ${cleanName}\nEmail: ${cleanEmail}${cleanPhone ? `\nPhone: ${cleanPhone}` : ''}\nAddress: ${cleanAddress}\n\nPlease confirm availability and delivery details.`;
    const url = buildWhatsAppUrl(msg);
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your itemized order for Muhammad Ihtisham.');
    setSentUrl(url);
    clearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="WhatsApp Order Checkout"
      onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
    >
      <div className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl bg-charcoal border border-champagne/30 p-7">
        <button type="button" onClick={closeModal} aria-label="Close checkout" className="absolute top-5 right-5 w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-champagne">
          <X className="w-4 h-4" />
        </button>
        {sentUrl ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#25D366]/15 border border-[#25D366] flex items-center justify-center text-[#25D366]">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-3xl text-ivory">Your Order Is Ready on WhatsApp</h3>
            <p className="text-sm text-ivory/75">
              Tap below if WhatsApp did not open automatically to send your order to {OWNER.name} ({OWNER.phone}).
            </p>
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#25D366] text-obsidian font-semibold text-xs uppercase tracking-[0.18em]">
              <WhatsAppIcon className="w-4 h-4" />
              <span>Open WhatsApp Order</span>
            </a>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#25D366]">Direct WhatsApp Order • {OWNER.brand}</p>
            <h3 className="font-serif text-3xl text-ivory">Enter Your Order Details</h3>
            <p className="text-xs text-ivory/60">
              No online card payment is taken here—submitting opens WhatsApp directly with your itemized PKR order to confirm Cash on Delivery or bank transfer with {OWNER.name}.
            </p>
            <div className="p-4 rounded-2xl bg-obsidian/70 border border-white/10 space-y-1.5 text-sm">
              {cart.map((i) => {
                const p = PERFUMES.find((x) => x.id === i.productId);
                return (
                  <div key={i.key} className="flex justify-between text-ivory/85">
                    <span>{p?.name} ({i.sizeLabel}) × {i.qty}</span>
                    <span className="text-champagne">{formatPKR(i.unitPricePKR * i.qty)}</span>
                  </div>
                );
              })}
              <div className="flex justify-between font-semibold pt-2 border-t border-white/10">
                <span>Grand Total</span>
                <span className="font-serif text-2xl text-champagne">{formatPKR(total)}</span>
              </div>
            </div>
            {error && (
              <p role="alert" className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-2.5">
                {error}
              </p>
            )}
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name *" className="w-full bg-obsidian/80 border border-white/15 focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory outline-none" />
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address *" className="w-full bg-obsidian/80 border border-white/15 focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory outline-none" />
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone / WhatsApp Number (Optional)" className="w-full bg-obsidian/80 border border-white/15 focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory outline-none" />
            <textarea rows={2} required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Full Delivery Address & City (Pakistan) *" className="w-full bg-obsidian/80 border border-white/15 focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory outline-none resize-none" />
            <button type="submit" className="w-full py-4 rounded-full bg-[#25D366] text-obsidian font-semibold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:brightness-110 transition-all">
              <WhatsAppIcon className="w-5 h-5" />
              <span>Order Now on WhatsApp ({formatPKR(total)})</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

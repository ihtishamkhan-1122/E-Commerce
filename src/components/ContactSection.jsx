import React, { useState } from 'react';
import { Phone, Mail, ExternalLink, ArrowLeft } from 'lucide-react';
import { OWNER, PERFUMES, formatPKR, buildWhatsAppUrl, buildEmailUrl } from '../data/perfumes';
import { useStore } from '../context/StoreContext';
import { WhatsAppIcon, EmailLogoIcon } from './BrandIcons';

export default function ContactSection() {
  const { showToast, openView } = useStore();
  const [name, setName] = useState('');
  const [perfume, setPerfume] = useState(`${PERFUMES[0].name} (${formatPKR(PERFUMES[0].pricePKR)})`);
  const [message, setMessage] = useState('I am interested in this perfume and would like more details or to place an order.');
  const [error, setError] = useState('');

  const validate = () => {
    if (name.trim().length < 2) {
      setError('Please enter your name before sending your inquiry.');
      return false;
    }
    if (message.trim().length < 5) {
      setError('Please enter a brief message about the fragrance you want.');
      return false;
    }
    setError('');
    return true;
  };

  const sendWa = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const txt = `Hello ${OWNER.name}, my name is ${name.trim()}. I am interested in ${perfume} from ${OWNER.brand}. ${message.trim()}`;
    window.open(buildWhatsAppUrl(txt), '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your message for Muhammad Ihtisham.');
  };

  const sendEmail = () => {
    if (!validate()) return;
    const txt = `Hello ${OWNER.name},\n\nMy name is ${name.trim()}. I am interested in ${perfume} from ${OWNER.brand}.\n\n${message.trim()}`;
    window.location.href = buildEmailUrl(`Perfume Inquiry: ${perfume} - ${OWNER.brand}`, txt);
    showToast('Opening your email app with your pre-filled inquiry.');
  };

  return (
    <section id="contact" className="pt-28 pb-24 min-h-screen bg-gradient-to-t from-midnight/40 to-obsidian">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <button
          type="button"
          onClick={() => openView('worlds')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-champagne/40 text-champagne hover:bg-champagne hover:text-obsidian text-[11px] uppercase tracking-[0.2em] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to 19 Worlds</span>
        </button>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 glass-luxury rounded-3xl p-7 space-y-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-champagne">Founder &amp; Concierge</p>
            <h3 className="font-serif text-3xl text-ivory mt-1">{OWNER.name}</h3>
            <p className="text-xs uppercase tracking-[0.22em] text-ivory/55">{OWNER.brand}</p>
          </div>
          <div className="space-y-2.5 text-sm text-ivory/80 pt-2 border-t border-white/10">
            <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-champagne" /><span>{OWNER.phone}</span></div>
            <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-champagne" /><span>{OWNER.email}</span></div>
          </div>
          <a
            href={buildWhatsAppUrl(`Hello ${OWNER.name}, I am interested in a perfume from ${OWNER.brand}. Please share more details or help me order.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 rounded-2xl bg-[#25D366]/12 border border-[#25D366]/45 hover:bg-[#25D366] hover:text-obsidian transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0"><WhatsAppIcon className="w-6 h-6" /></div>
            <div><p className="text-xs uppercase tracking-[0.2em] font-semibold">Chat on WhatsApp</p><p className="text-xs opacity-80">{OWNER.phone}</p></div>
          </a>
          <a
            href={buildEmailUrl(`Perfume Inquiry - ${OWNER.brand}`, `Hello ${OWNER.name}, I am interested in a perfume from ${OWNER.brand}. Please share more details.`)}
            className="flex items-center gap-4 p-4 rounded-2xl bg-champagne/12 border border-champagne/45 hover:bg-champagne hover:text-obsidian transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-champagne text-obsidian flex items-center justify-center shrink-0"><EmailLogoIcon className="w-6 h-6" /></div>
            <div><p className="text-xs uppercase tracking-[0.2em] font-semibold">Email Concierge</p><p className="text-xs opacity-80">{OWNER.email}</p></div>
          </a>
        </div>

        <div className="lg:col-span-7 glass-luxury rounded-3xl p-8">
          <p className="text-xs uppercase tracking-[0.32em] text-champagne mb-2">Direct Message</p>
          <h3 className="font-serif text-3xl sm:text-4xl text-ivory font-semibold mb-6">Request Perfume Details or Order</h3>
          <form onSubmit={sendWa} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {error && (
              <p role="alert" className="sm:col-span-2 text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-2.5">
                {error}
              </p>
            )}
            <input required value={name} onChange={(e) => setName(e.target.value)} aria-label="Your Name" placeholder="Your Name" className="bg-obsidian/80 border border-white/15 focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory outline-none" />
            <select value={perfume} onChange={(e) => setPerfume(e.target.value)} aria-label="Select Perfume" className="bg-obsidian/80 border border-white/15 focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory outline-none">
              {PERFUMES.map((p) => <option key={p.id} value={`${p.name} (${formatPKR(p.pricePKR)})`}>{p.name} ({formatPKR(p.pricePKR)})</option>)}
            </select>
            <textarea rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} aria-label="Your Message" className="sm:col-span-2 bg-obsidian/80 border border-white/15 focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory outline-none resize-none" />
            <div className="sm:col-span-2 flex flex-wrap gap-3 pt-2">
              <button type="submit" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-obsidian font-semibold text-xs uppercase tracking-[0.2em] hover:brightness-110 transition-all">
                <span>Send via WhatsApp</span><ExternalLink className="w-4 h-4" />
              </button>
              <button type="button" onClick={sendEmail} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-champagne text-obsidian font-semibold text-xs uppercase tracking-[0.2em] hover:brightness-110 transition-all">
                <span>Send via Email</span><Mail className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

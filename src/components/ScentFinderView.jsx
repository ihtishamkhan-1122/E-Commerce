import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, RotateCcw, ShoppingBag, Star } from 'lucide-react';
import { PERFUMES, OWNER, formatPKR, buildWhatsAppUrl } from '../data/perfumes';
import { useStore } from '../context/StoreContext';
import { WhatsAppIcon } from './BrandIcons';

const OCCASIONS = [
  { id: 'myself', label: 'For Myself (Daily Signature)', desc: 'Versatile, effortless elegance you can wear every day.' },
  { id: 'wedding', label: 'For My Wedding & Festive', desc: 'Regal, unforgettable trail built for grand celebrations.' },
  { id: 'office', label: 'For Office & Business', desc: 'Crisp, refined, polished presence for meetings & work.' },
  { id: 'evening', label: 'Evening & Night Out', desc: 'Bold, magnetic warmth that turns heads after dark.' },
];

const AUDIENCE = [
  { id: 'Any', label: 'Any / Surprise Me' },
  { id: 'Men', label: 'Men' },
  { id: 'Women', label: 'Women' },
  { id: 'Unisex', label: 'Unisex' },
];

const VIBES = [
  { id: 'fresh', label: 'Fresh & Crisp' },
  { id: 'woody', label: 'Oud & Woody' },
  { id: 'floral', label: 'Floral & Sweet' },
  { id: 'spicy', label: 'Spicy & Amber' },
];

const OCCASION_MAP = {
  myself: ['dior-sauvage', 'bleu-de-chanel', 'ysl-y-edp-intense', 'prada-paradoxe', 'versace-bright-crystal', 'j-janan', 'gucci-guilty-pour-homme'],
  wedding: ['creed-aventus', 'baccarat-rouge-540', 'lv-ombre-nomade', 'mfk-oud-satin-mood', 'chanel-no5', 'tom-ford-oud-wood', 'ysl-libre'],
  office: ['bleu-de-chanel', 'armani-code-parfum', 'gucci-guilty-pour-homme', 'ysl-y-edp-intense', 'versace-bright-crystal', 'chanel-no5', 'dg-devotion-pour-homme'],
  evening: ['dior-sauvage', 'tom-ford-oud-wood', 'spicebomb-extreme', 'azzaro-the-most-wanted', 'lv-ombre-nomade', 'mfk-oud-satin-mood', 'ysl-libre', 'versace-eros'],
};

const VIBE_KEYWORDS = {
  fresh: ['fresh', 'citrus', 'bergamot', 'mint', 'lemon', 'yuzu', 'aromatic', 'juniper'],
  woody: ['oud', 'wood', 'sandalwood', 'cedar', 'birch', 'patchouli', 'vetiver'],
  floral: ['floral', 'rose', 'jasmine', 'peony', 'vanilla', 'orange blossom', 'lavender'],
  spicy: ['spicy', 'amber', 'saffron', 'pepper', 'tobacco', 'cardamom', 'toffee', 'coffee'],
};

export default function ScentFinderView() {
  const { openView, setSelectedProduct, addToCart, setIsCheckoutOpen } = useStore();
  const [occasion, setOccasion] = useState('wedding');
  const [audience, setAudience] = useState('Any');
  const [vibe, setVibe] = useState('woody');

  const recommendations = useMemo(() => {
    const preferredIds = OCCASION_MAP[occasion] || [];
    const keywords = VIBE_KEYWORDS[vibe] || [];

    const scored = PERFUMES.map((p) => {
      let score = 70;
      if (preferredIds.includes(p.id)) score += 16;
      if (audience === 'Any' || p.categories.includes(audience)) {
        score += 8;
      } else {
        score -= 22;
      }
      const haystack = [p.family, ...p.topNotes, ...p.heartNotes, ...p.baseNotes, p.description]
        .join(' ')
        .toLowerCase();
      const hits = keywords.filter((kw) => haystack.includes(kw)).length;
      score += Math.min(hits * 3, 9);
      return { perfume: p, score: Math.min(score, 99) };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, 3);
  }, [occasion, audience, vibe]);

  const reset = () => {
    setOccasion('myself');
    setAudience('Any');
    setVibe('fresh');
  };

  return (
    <section className="pt-28 pb-24 min-h-screen bg-obsidian">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => openView('worlds')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-champagne/40 text-champagne hover:bg-champagne hover:text-obsidian text-[11px] uppercase tracking-[0.2em] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to 19 Worlds</span>
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-ivory/75 hover:border-champagne hover:text-champagne text-[11px] uppercase tracking-[0.18em] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Finder</span>
          </button>
        </div>

        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.34em] text-champagne mb-3">
            <Sparkles className="w-4 h-4" />
            <span>Bespoke Fragrance Concierge</span>
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory font-semibold">Find Your Perfect Perfume</h1>
          <p className="mt-3 text-sm text-ivory/65 font-light">
            Choose whether you&apos;re shopping for yourself, your wedding, or office wear—and we&apos;ll match the top bottles from our 19-fragrance collection.
          </p>
        </div>

        {/* Interactive Selector Panel */}
        <div className="glass-luxury rounded-3xl p-6 sm:p-8 mb-12 space-y-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-champagne mb-3">1. Select Occasion</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {OCCASIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setOccasion(item.id)}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    occasion === item.id
                      ? 'border-champagne bg-champagne/15 text-ivory shadow-[0_0_24px_rgba(214,181,109,0.2)]'
                      : 'border-white/10 bg-obsidian/60 text-ivory/75 hover:border-champagne/40'
                  }`}
                >
                  <p className="font-serif text-xl text-champagne font-semibold">{item.label}</p>
                  <p className="text-xs text-ivory/65 mt-1 font-light">{item.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-champagne mb-3">2. Who Is It For?</p>
              <div className="flex flex-wrap gap-2.5">
                {AUDIENCE.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setAudience(a.id)}
                    className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] transition-all ${
                      audience === a.id
                        ? 'bg-champagne text-obsidian font-semibold'
                        : 'border border-white/15 text-ivory/75 hover:border-champagne/50'
                    }`}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-champagne mb-3">3. Preferred Scent Profile</p>
              <div className="flex flex-wrap gap-2.5">
                {VIBES.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVibe(v.id)}
                    className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] transition-all ${
                      vibe === v.id
                        ? 'bg-champagne text-obsidian font-semibold'
                        : 'border border-white/15 text-ivory/75 hover:border-champagne/50'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Top 3 Recommendations */}
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="font-serif text-3xl text-ivory">Recommended For You</h2>
          <span className="text-xs uppercase tracking-[0.22em] text-champagne">Top 3 Matches</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recommendations.map(({ perfume: p, score }, idx) => {
            const waUrl = buildWhatsAppUrl(
              `Hello ${OWNER.name}, the Perfume Finder recommended ${p.name} (${p.defaultSize} - ${formatPKR(p.pricePKR)}) for my ${occasion} wear. Please share more details or help me order.`
            );
            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                className="glass-luxury rounded-3xl p-5 flex flex-col justify-between border-champagne/30"
              >
                <div>
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-5 bg-charcoal">
                    <img
                      src={p.image}
                      alt={`${p.name} by ${p.brand}`}
                      width="800"
                      height="1000"
                      loading="lazy"
                      decoding="async"
                      onClick={() => setSelectedProduct(p)}
                      className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-obsidian/85 border border-champagne/50 text-champagne text-[10px] uppercase tracking-[0.18em] font-semibold">
                      {score}% Match
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-champagne/85">{p.brand}</p>
                    <span className="inline-flex items-center gap-1 text-xs text-ivory/75">
                      <Star className="w-3.5 h-3.5 text-champagne fill-current" />
                      {p.rating.toFixed(1)}
                    </span>
                  </div>
                  <h3 onClick={() => setSelectedProduct(p)} className="font-serif text-3xl text-ivory mt-1 cursor-pointer hover:text-champagne">
                    {p.name}
                  </h3>
                  <p className="text-[11px] text-champagne/75 mt-1">{p.family}</p>
                  <p className="text-xs text-ivory/65 mt-2 font-light">{p.description}</p>
                </div>

                <div className="pt-5 mt-5 border-t border-white/10 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-ivory/50">{p.defaultSize}</span>
                    <span className="font-serif text-2xl text-champagne font-semibold">{formatPKR(p.pricePKR)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => addToCart(p.id, 1, 1)} className="flex-1 py-2.5 rounded-full bg-champagne text-obsidian font-semibold text-[10px] uppercase tracking-[0.14em] inline-flex items-center justify-center gap-1.5">
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Bag</span>
                    </button>
                    <button type="button" onClick={() => { addToCart(p.id, 1, 1, false); setIsCheckoutOpen(true); }} className="px-3.5 py-2.5 rounded-full border border-champagne/60 text-champagne hover:bg-champagne hover:text-obsidian font-semibold text-[10px] uppercase tracking-[0.14em] transition-colors">
                      Buy Now
                    </button>
                    <a href={waUrl} target="_blank" rel="noopener noreferrer" aria-label={`Order ${p.name} on WhatsApp`} className="w-9 h-9 rounded-full bg-[#25D366]/15 border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366] hover:text-obsidian flex items-center justify-center shrink-0 transition-all">
                      <WhatsAppIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart, Search, Star, ArrowLeft } from 'lucide-react';
import { PERFUMES, CATEGORIES, OWNER, formatPKR, buildWhatsAppUrl } from '../data/perfumes';
import { useStore } from '../context/StoreContext';
import { WhatsAppIcon } from './BrandIcons';

export default function CollectionGrid() {
  const { activeCategory, setActiveCategory, wishlist, toggleWishlist, addToCart, setSelectedProduct, setIsCheckoutOpen, openView } = useStore();
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PERFUMES.filter((p) => {
      const catOk = activeCategory === 'All' || p.categories.includes(activeCategory);
      if (!catOk) return false;
      if (!q) return true;
      return [p.name, p.brand, p.family, ...p.topNotes, ...p.heartNotes, ...p.baseNotes]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.pricePKR - b.pricePKR);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.pricePKR - a.pricePKR);
    if (sortBy === 'rating-desc') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [activeCategory, query, sortBy]);

  return (
    <section id="collections" className="pt-28 pb-24 min-h-screen bg-obsidian">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => openView('worlds')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-champagne/40 text-champagne hover:bg-champagne hover:text-obsidian text-[11px] uppercase tracking-[0.2em] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to 19 Worlds</span>
          </button>
          <span className="text-[11px] uppercase tracking-[0.24em] text-ivory/50">{filtered.length} Fragrances</span>
        </div>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.34em] text-champagne mb-3">Ihtisham Perfumes Archive</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-ivory font-semibold">The Luxury Collection</h2>
          <p className="mt-3 text-sm text-ivory/65 font-light">
            Nineteen curated luxury fragrances with editable indicative Pakistani Rupee (PKR) pricing.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] transition-all ${
                activeCategory === cat ? 'bg-champagne text-obsidian font-semibold' : 'border border-white/15 text-ivory/75 hover:border-champagne/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="glass-luxury rounded-2xl p-4 mb-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-champagne/70 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Filter collection by perfume, house, or note"
              placeholder="Search by perfume, house, or note..."
              className="w-full bg-obsidian/80 border border-white/10 focus:border-champagne rounded-xl pl-11 pr-4 py-2.5 text-sm text-ivory outline-none"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort fragrances"
            className="bg-obsidian/80 border border-white/15 focus:border-champagne rounded-xl px-4 py-2.5 text-xs uppercase tracking-[0.15em] text-ivory outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price (PKR): Low to High</option>
            <option value="price-desc">Price (PKR): High to Low</option>
            <option value="rating-desc">Highest Rated</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-luxury rounded-3xl p-12 text-center space-y-4">
            <p className="font-serif text-3xl text-ivory">No matching fragrances found</p>
            <p className="text-sm text-ivory/65">Try a different scent note, house name, or reset your category filter.</p>
            <button
              type="button"
              onClick={() => { setQuery(''); setActiveCategory('All'); setSortBy('featured'); }}
              className="px-6 py-2.5 rounded-full bg-champagne text-obsidian font-semibold text-xs uppercase tracking-[0.18em]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p) => {
              const wished = wishlist.includes(p.id);
              const waUrl = buildWhatsAppUrl(
                `Hello ${OWNER.name}, I am interested in ordering ${p.name} (${p.defaultSize} - ${formatPKR(p.pricePKR)}) from ${OWNER.brand}.`
              );
              return (
                <motion.article key={p.id} whileHover={{ y: -6 }} className="glass-luxury rounded-3xl p-5 flex flex-col justify-between hover:border-champagne/45 transition-colors">
                  <div>
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-5 bg-charcoal">
                      <img
                        src={p.image}
                        alt={`${p.name} Eau de Parfum by ${p.brand}`}
                        width="800"
                        height="1000"
                        loading="lazy"
                        decoding="async"
                        onClick={() => setSelectedProduct(p)}
                        className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-700"
                      />
                      <button
                        type="button"
                        onClick={() => toggleWishlist(p.id)}
                        aria-label={wished ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
                        className={`absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-obsidian/75 backdrop-blur border flex items-center justify-center ${
                          wished ? 'text-champagne border-champagne' : 'text-ivory/80 border-white/15'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${wished ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-champagne/85">{p.brand}</p>
                      <span className="inline-flex items-center gap-1 text-xs text-ivory/75">
                        <Star className="w-3.5 h-3.5 text-champagne fill-current" />
                        {p.rating.toFixed(1)}
                      </span>
                    </div>
                    <h3 onClick={() => setSelectedProduct(p)} className="font-serif text-3xl text-ivory mt-1 cursor-pointer hover:text-champagne transition-colors">
                      {p.name}
                    </h3>
                    <p className="text-xs text-ivory/60 mt-2 line-clamp-2 font-light">{p.description}</p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-white/10 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-ivory/50">{p.defaultSize} EDP</span>
                      <span className="font-serif text-2xl text-champagne font-semibold">{formatPKR(p.pricePKR)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => setSelectedProduct(p)} className="px-3.5 py-2.5 rounded-full border border-white/15 text-[10px] uppercase tracking-[0.16em] hover:border-champagne transition-colors">Details</button>
                      <button type="button" onClick={() => addToCart(p.id, 1, 1)} className="flex-1 py-2.5 rounded-full bg-champagne text-obsidian font-semibold text-[10px] uppercase tracking-[0.14em] hover:brightness-110 transition-all">Add to Bag</button>
                      <button type="button" onClick={() => { addToCart(p.id, 1, 1, false); setIsCheckoutOpen(true); }} className="px-3 py-2.5 rounded-full border border-champagne/60 text-champagne hover:bg-champagne hover:text-obsidian font-semibold text-[10px] uppercase tracking-[0.14em] transition-colors">Buy Now</button>
                      <a href={waUrl} target="_blank" rel="noopener noreferrer" aria-label={`Order ${p.name} on WhatsApp`} className="w-9 h-9 rounded-full bg-[#25D366]/15 border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366] hover:text-obsidian flex items-center justify-center shrink-0 transition-all">
                        <WhatsAppIcon className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

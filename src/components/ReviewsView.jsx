import React, { useState, useEffect } from 'react';
import { ArrowLeft, Star, Quote, CheckCircle2 } from 'lucide-react';
import { PERFUMES } from '../data/perfumes';
import { useStore } from '../context/StoreContext';

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Bilal Khan',
    city: 'Peshawar, Pakistan',
    category: 'Men',
    perfumeId: 'dior-sauvage',
    perfumeName: 'Dior Sauvage',
    occasion: 'Office & Evening Wear',
    rating: 5,
    date: '2 weeks ago',
    comment:
      'Ordered Dior Sauvage through Muhammad Ihtisham on WhatsApp and the entire experience was effortless. The bergamot and smoky ambroxan trail lasts easily through a full office day and evening dinner.',
  },
  {
    id: 'rev-2',
    name: 'Laiba Bibi',
    city: 'Islamabad, Pakistan',
    category: 'Women',
    perfumeId: 'prada-paradoxe',
    perfumeName: 'Prada Paradoxe',
    occasion: 'Women Signature & Wedding',
    rating: 5,
    date: '1 week ago',
    comment:
      'I was looking for a feminine luxury women’s perfume for my sister’s wedding and chose Prada Paradoxe. The warm vanilla, neroli, and amber dry-down drew compliments all night—packaged beautifully and delivered fast.',
  },
  {
    id: 'rev-3',
    name: 'Aliza',
    city: 'Lahore, Pakistan',
    category: 'Women',
    perfumeId: 'versace-bright-crystal',
    perfumeName: 'Bright Crystal',
    occasion: 'Daily & University Wear',
    rating: 5,
    date: '5 days ago',
    comment:
      'Versace Bright Crystal is my new everyday favorite! Fresh pomegranate and peony feel so light and graceful in daytime weather without ever being overpowering.',
  },
  {
    id: 'rev-4',
    name: 'Hamza Tariq',
    city: 'Karachi, Pakistan',
    category: 'Unisex',
    perfumeId: 'lv-ombre-nomade',
    perfumeName: 'Ombre Nomade',
    occasion: 'Wedding & Formal Events',
    rating: 5,
    date: '4 days ago',
    comment:
      'Ombre Nomade is pure royal presence. One or two sprays of that smoky oud and incense fill the room with elegance—easily the best formal wedding fragrance in my collection.',
  },
  {
    id: 'rev-5',
    name: 'Ayesha Siddiqui',
    city: 'Rawalpindi, Pakistan',
    category: 'Women',
    perfumeId: 'ysl-libre',
    perfumeName: 'YSL Libre',
    occasion: 'Office & Formal Dinners',
    rating: 5,
    date: '2 days ago',
    comment:
      'YSL Libre strikes the exact balance between French lavender freshness and creamy Madagascar vanilla. Ordering directly on WhatsApp was quick and responsive.',
  },
];

export default function ReviewsView() {
  const { openView, setSelectedProduct, showToast } = useStore();
  const [filter, setFilter] = useState('All');
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('ihtisham_perfumes_reviews_v6');
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [perfumeId, setPerfumeId] = useState(PERFUMES[0].id);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try { localStorage.setItem('ihtisham_perfumes_reviews_v6', JSON.stringify(reviews)); } catch {}
  }, [reviews]);

  const visible = reviews.filter((r) => filter === 'All' || r.category === filter);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2 || comment.trim().length < 10) {
      setError('Please enter your name and at least a short sentence about your experience.');
      return;
    }
    setError('');
    const p = PERFUMES.find((x) => x.id === perfumeId) || PERFUMES[0];
    const cat = p.categories.includes('Women') ? 'Women' : p.categories.includes('Unisex') ? 'Unisex' : 'Men';
    const newRev = {
      id: `rev-${Date.now()}`,
      name: name.trim(),
      city: city.trim() || 'Pakistan',
      category: cat,
      perfumeId: p.id,
      perfumeName: p.name,
      occasion: 'Customer Review',
      rating,
      date: 'Just now',
      comment: comment.trim(),
    };
    setReviews((prev) => [newRev, ...prev]);
    setName('');
    setCity('');
    setComment('');
    showToast('Thank you! Your review has been added.');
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
          <span className="text-[11px] uppercase tracking-[0.24em] text-champagne">{reviews.length} Client Reviews</span>
        </div>

        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs uppercase tracking-[0.34em] text-champagne mb-3">Client Impressions</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory font-semibold">Voices of Ihtisham Perfumes</h1>
          <p className="mt-3 text-sm text-ivory/65 font-light">
            Discover what clients across Pakistan say about our luxury fragrances for daily wear, office presence, and weddings.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {['All', 'Men', 'Women', 'Unisex'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-[0.18em] transition-all ${
                filter === tab ? 'bg-champagne text-obsidian font-semibold' : 'border border-white/15 text-ivory/75 hover:border-champagne/50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {visible.map((rev) => {
            const matchedPerfume = PERFUMES.find((x) => x.id === rev.perfumeId);
            return (
              <article key={rev.id} className="glass-luxury rounded-3xl p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-champagne">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-champagne/40" />
                  </div>
                  <p className="text-sm text-ivory/80 font-light leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-serif text-xl text-ivory font-semibold flex items-center gap-1.5">
                        <span>{rev.name}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-champagne" />
                      </p>
                      <p className="text-[11px] text-ivory/50">{rev.city} • {rev.date}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full border border-champagne/30 text-[10px] uppercase tracking-[0.15em] text-champagne">
                      {rev.category}
                    </span>
                  </div>

                  {matchedPerfume && (
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(matchedPerfume)}
                      className="w-full flex items-center gap-3 p-2.5 rounded-2xl bg-obsidian/70 border border-white/10 hover:border-champagne/50 transition-colors text-left"
                    >
                      <img
                        src={matchedPerfume.thumb}
                        alt={matchedPerfume.name}
                        width="160"
                        height="200"
                        loading="lazy"
                        decoding="async"
                        className="w-10 h-12 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-champagne truncate">{rev.occasion}</p>
                        <p className="font-serif text-base text-ivory truncate">{matchedPerfume.name}</p>
                      </div>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Share a Review Form */}
        <div className="max-w-2xl mx-auto glass-luxury rounded-3xl p-7">
          <p className="text-xs uppercase tracking-[0.28em] text-champagne mb-1">Share Your Experience</p>
          <h2 className="font-serif text-3xl text-ivory mb-5">Leave a Review</h2>
          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {error && (
              <p role="alert" className="sm:col-span-2 text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-2.5">
                {error}
              </p>
            )}
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name *" className="bg-obsidian/80 border border-white/15 focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory outline-none" />
            <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City (e.g. Islamabad)" className="bg-obsidian/80 border border-white/15 focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory outline-none" />
            <select value={perfumeId} onChange={(e) => setPerfumeId(e.target.value)} aria-label="Perfume reviewed" className="bg-obsidian/80 border border-white/15 focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory outline-none">
              {PERFUMES.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.brand})</option>)}
            </select>
            <select value={rating} onChange={(e) => setRating(Number(e.target.value))} aria-label="Rating" className="bg-obsidian/80 border border-white/15 focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory outline-none">
              <option value={5}>5 Stars — Exceptional</option>
              <option value={4}>4 Stars — Great</option>
              <option value={3}>3 Stars — Good</option>
            </select>
            <textarea rows={3} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Write your review *" className="sm:col-span-2 bg-obsidian/80 border border-white/15 focus:border-champagne rounded-xl px-4 py-3 text-sm text-ivory outline-none resize-none" />
            <div className="sm:col-span-2">
              <button type="submit" className="px-7 py-3 rounded-full bg-champagne text-obsidian font-semibold text-xs uppercase tracking-[0.2em] hover:brightness-110 transition-all">
                Post Review
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

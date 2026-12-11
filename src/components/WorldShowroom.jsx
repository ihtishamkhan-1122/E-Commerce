import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ArrowRight, LayoutGrid, ChevronLeft, ChevronRight, ShoppingBag, MoveHorizontal } from 'lucide-react';
import GoldParticlesCanvas from './GoldParticlesCanvas';
import { PERFUMES, OWNER, formatPKR, buildWhatsAppUrl } from '../data/perfumes';
import { useStore } from '../context/StoreContext';
import { WhatsAppIcon } from './BrandIcons';

export default function WorldShowroom() {
  const { addToCart, setSelectedProduct, hasOpenOverlay, openView } = useStore();
  const [idx, setIdx] = useState(0);
  const [wiping, setWiping] = useState(false);
  const wipeRef = useRef(null);
  const textRef = useRef(null);
  const bottleRef = useRef(null);
  const touchStartX = useRef(0);

  const p = PERFUMES[idx];

  // Preload adjacent world hero images for instant zero-lag switching
  useEffect(() => {
    const nextIdx = (idx + 1) % PERFUMES.length;
    const prevIdx = (idx - 1 + PERFUMES.length) % PERFUMES.length;
    [PERFUMES[nextIdx].image, PERFUMES[prevIdx].image].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [idx]);

  const switchWorld = useCallback(
    (nextIdx, dir = 'next') => {
      const target = (nextIdx + PERFUMES.length) % PERFUMES.length;
      if (wiping || target === idx) return;

      const prefersReduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !wipeRef.current) {
        setIdx(target);
        return;
      }

      setWiping(true);
      const nextP = PERFUMES[target];
      wipeRef.current.style.background = nextP.wipeGradient;
      gsap.fromTo(
        wipeRef.current,
        { opacity: 0, xPercent: dir === 'prev' ? 115 : -115, skewX: dir === 'prev' ? 12 : -12 },
        {
          opacity: 0.94,
          xPercent: 0,
          duration: 0.32,
          ease: 'power3.in',
          onComplete: () => {
            setIdx(target);
            gsap.to(wipeRef.current, {
              opacity: 0,
              xPercent: dir === 'prev' ? -120 : 120,
              duration: 0.4,
              ease: 'power3.out',
              onComplete: () => setWiping(false),
            });
          },
        }
      );
    },
    [idx, wiping]
  );

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    if (textRef.current) {
      gsap.fromTo(textRef.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' });
    }
    if (bottleRef.current) {
      gsap.fromTo(bottleRef.current, { opacity: 0, x: 30, scale: 0.94 }, { opacity: 1, x: 0, scale: 1, duration: 0.65, ease: 'power3.out' });
    }
  }, [idx]);

  useEffect(() => {
    const onKey = (e) => {
      if (hasOpenOverlay) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable) {
        return;
      }
      if (e.key === 'ArrowRight') switchWorld(idx + 1, 'next');
      if (e.key === 'ArrowLeft') switchWorld(idx - 1, 'prev');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [idx, hasOpenOverlay, switchWorld]);

  const waUrl = buildWhatsAppUrl(
    `Hello ${OWNER.name}, I am interested in ${p.name} (${p.defaultSize} - ${formatPKR(p.pricePKR)}) from ${OWNER.brand}. Please share more details or help me place an order.`
  );

  return (
    <section
      id="worlds"
      onTouchStart={(e) => { touchStartX.current = e.changedTouches[0].screenX; }}
      onTouchEnd={(e) => {
        const diff = e.changedTouches[0].screenX - touchStartX.current;
        if (Math.abs(diff) > 48) switchWorld(diff < 0 ? idx + 1 : idx - 1, diff < 0 ? 'next' : 'prev');
      }}
      className="relative h-[100dvh] min-h-[640px] w-full flex flex-col justify-between pt-20 pb-5 overflow-hidden transition-all duration-700"
      style={{ background: p.atmosphereBg }}
    >
      {/* LENSVERSE Light-Streak Motion Wipe Overlay */}
      <div
        ref={wipeRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[75] opacity-0"
        style={{ filter: 'blur(18px)' }}
      />

      <GoldParticlesCanvas />

      {/* Giant Translucent Watermark Display Word */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden -z-10 select-none">
        <span className="font-serif font-bold uppercase tracking-[0.06em] text-[18vw] sm:text-[15vw] leading-none text-white/[0.05] whitespace-nowrap">
          {p.watermark}
        </span>
      </div>

      {/* Ambient Floating Orbs + Prisms, Rings & Sparkles */}
      <div aria-hidden="true" className="pointer-events-none orb-drift absolute top-28 right-[12%] w-72 h-72 rounded-full blur-[90px] opacity-40 -z-10" style={{ background: p.auraColor }} />
      <div aria-hidden="true" className="pointer-events-none orb-drift absolute bottom-24 left-[8%] w-60 h-60 rounded-full blur-[90px] opacity-30 -z-10" style={{ background: '#D6B56D' }} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[5]">
        <div className="float-prism-a absolute top-[18%] left-[10%] w-6 h-6 border border-champagne/55 bg-champagne/10 rotate-45 rounded-sm shadow-[0_0_24px_rgba(214,181,109,0.4)]" />
        <div className="float-prism-b absolute top-[24%] right-[8%] w-8 h-8 border border-champagne/45 bg-gradient-to-br from-champagne/25 to-transparent rotate-45 rounded-sm shadow-[0_0_28px_rgba(214,181,109,0.35)]" />
        <div className="float-ring absolute bottom-[22%] right-[14%] w-24 h-24 rounded-full border border-champagne/25" />
        <div className="float-ring absolute top-[32%] left-[44%] w-16 h-16 rounded-full border border-white/15" style={{ animationDelay: '-3.5s' }} />
        <div className="float-prism-a absolute bottom-[26%] left-[22%] w-3.5 h-3.5 rounded-full bg-champagne/70 shadow-[0_0_18px_rgba(214,181,109,0.85)]" style={{ animationDelay: '-2s' }} />
        <div className="float-prism-b absolute top-[15%] left-[52%] w-2.5 h-2.5 rounded-full bg-ivory/75 shadow-[0_0_14px_rgba(245,240,231,0.85)]" style={{ animationDelay: '-4s' }} />
      </div>

      {/* Side Floating Prev / Next Arrows on Desktop for effortless 1-by-1 switching */}
      <button
        type="button"
        onClick={() => switchWorld(idx - 1, 'prev')}
        aria-label="Previous fragrance world"
        className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full glass-luxury items-center justify-center text-champagne hover:bg-champagne hover:text-obsidian transition-all"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => switchWorld(idx + 1, 'next')}
        aria-label="Next fragrance world"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full glass-luxury items-center justify-center text-champagne hover:bg-champagne hover:text-obsidian transition-all"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-2 overflow-y-auto lg:overflow-visible no-scrollbar">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center w-full">
          <div ref={textRef} className="lg:col-span-6 space-y-4 sm:space-y-5">
            <div className="flex items-end gap-4">
              <span className="font-serif text-5xl sm:text-6xl leading-none font-light text-champagne">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div className="pb-1">
                <p className="text-[11px] uppercase tracking-[0.34em] text-ivory/70">
                  {p.name} • Eau de Parfum ({p.defaultSize})
                </p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-champagne/80 mt-0.5">{p.atmosphereTag}</p>
              </div>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl xl:text-7xl leading-[0.98] font-medium text-ivory tracking-tight">
              {p.headlineTop}
              <br />
              {p.headlineBottom}
            </h1>

            <p className="text-sm sm:text-base text-ivory/78 max-w-lg leading-relaxed font-light">{p.description}</p>

            <div className="border-t border-white/15 pt-3.5 space-y-1.5 max-w-md text-xs">
              <div className="grid grid-cols-12 gap-2">
                <span className="col-span-4 uppercase tracking-[0.22em] text-champagne/85">House</span>
                <span className="col-span-8 text-ivory/90 font-medium">{p.brand}</span>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <span className="col-span-4 uppercase tracking-[0.22em] text-champagne/85">Key Notes</span>
                <span className="col-span-8 text-ivory/85">{`${p.topNotes[0]}, ${p.heartNotes[0]}, ${p.baseNotes[0]}`}</span>
              </div>
              <div className="grid grid-cols-12 gap-2 items-baseline">
                <span className="col-span-4 uppercase tracking-[0.22em] text-champagne/85">Indicative (PKR)</span>
                <span className="col-span-8 font-serif text-2xl text-champagne font-semibold">{formatPKR(p.pricePKR)}{p.indicativeRange ? <span className="block font-sans text-[10px] font-normal text-ivory/50">Range: {p.indicativeRange}</span> : null}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setSelectedProduct(p)}
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-ivory text-obsidian font-semibold text-[11px] uppercase tracking-[0.22em] hover:bg-champagne transition-colors"
              >
                <span>Explore Details</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => addToCart(p.id, 1, 1)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-champagne/60 text-champagne hover:bg-champagne hover:text-obsidian font-semibold text-[11px] uppercase tracking-[0.22em] transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </button>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366]/15 border border-[#25D366]/55 text-[#25D366] hover:bg-[#25D366] hover:text-obsidian font-semibold text-[11px] uppercase tracking-[0.16em] transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Order</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div ref={bottleRef} className="relative w-full max-w-[260px] sm:max-w-[340px] lg:max-w-[390px] bottle-levitate">
              <div aria-hidden="true" className="pointer-events-none absolute -inset-7 rounded-[2.5rem] blur-3xl opacity-55" style={{ background: p.auraColor }} />
              <div className="relative aspect-[4/5] w-full rounded-[1.75rem] overflow-hidden border border-white/20 shadow-[0_30px_90px_rgba(0,0,0,0.85)] bg-charcoal">
                <img
                  src={p.image}
                  alt={`${p.name} Eau de Parfum by ${p.brand}`}
                  width="800"
                  height="1000"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dock */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-2">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 border-t border-white/10 pt-3.5">
          <div className="hidden lg:flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-ivory/55">
            <MoveHorizontal className="w-4 h-4 text-champagne" />
            <span>Click arrows or use ← → keys to switch worlds</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-luxury overflow-x-auto no-scrollbar max-w-full">
            {PERFUMES.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => switchWorld(i, i > idx ? 'next' : 'prev')}
                title={`${item.name} (${formatPKR(item.pricePKR)})`}
                aria-label={`View ${item.name}`}
                aria-current={i === idx ? 'true' : undefined}
                className={`relative shrink-0 w-9 h-11 sm:w-10 sm:h-12 rounded-lg overflow-hidden border transition-all duration-300 bg-charcoal ${
                  i === idx ? 'border-champagne scale-110 ring-1 ring-champagne' : 'border-white/15 opacity-65 hover:opacity-100'
                }`}
              >
                <img
                  src={item.thumb}
                  alt={item.name}
                  width="160"
                  height="200"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="font-serif text-lg tracking-widest text-champagne mr-1">
              {String(idx + 1).padStart(2, '0')} / {String(PERFUMES.length).padStart(2, '0')}
            </span>
            <button type="button" onClick={() => switchWorld(idx - 1, 'prev')} aria-label="Previous fragrance" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-champagne hover:text-obsidian transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => switchWorld(idx + 1, 'next')} aria-label="Next fragrance" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-champagne hover:text-obsidian transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => openView('collections', 'All')}
              className="inline-flex items-center gap-1.5 ml-1 px-3.5 py-2 rounded-full border border-champagne/35 text-[10px] uppercase tracking-[0.2em] text-champagne hover:bg-champagne hover:text-obsidian transition-colors"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>All Perfumes</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

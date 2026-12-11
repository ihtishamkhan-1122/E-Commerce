import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OWNER, buildWhatsAppUrl } from '../data/perfumes';
import { WhatsAppIcon } from './BrandIcons';

export default function Navbar() {
  const {
    cartCount,
    wishlist,
    activeView,
    activeCategory,
    openView,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
  } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (view, cat = null) => {
    openView(view, cat);
    setMobileOpen(false);
  };

  const isCatActive = (cat) => activeView === 'collections' && activeCategory === cat;

  const navBtnClass = (active) =>
    `uppercase whitespace-nowrap transition-colors cursor-pointer ${
      active ? 'text-champagne font-semibold' : 'text-ivory/80 hover:text-champagne'
    }`;

  const defaultWa = buildWhatsAppUrl(
    `Hello ${OWNER.name}, I am interested in a perfume from ${OWNER.brand}. Please share more details or help me place an order.`
  );

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-obsidian/75 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-3">
        <button type="button" onClick={() => go('worlds')} className="flex items-center gap-2.5 group shrink-0 text-left">
          <span className="w-8 h-8 rounded-full border border-champagne/60 flex items-center justify-center font-serif text-champagne text-base font-semibold group-hover:bg-champagne group-hover:text-obsidian transition-colors">
            IP
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-base sm:text-xl tracking-[0.18em] text-ivory font-semibold">IHTISHAM PERFUMES</span>
            <span className="text-[8px] uppercase tracking-[0.32em] text-champagne/80 mt-0.5 hidden sm:block">Luxury Fragrance Showroom</span>
          </div>
        </button>

        <nav aria-label="Primary" className="hidden xl:flex items-center gap-5 text-[10.5px] tracking-[0.18em]">
          <button type="button" onClick={() => go('worlds')} className={navBtnClass(activeView === 'worlds')}>Worlds</button>
          <button type="button" onClick={() => go('collections', 'All')} className={navBtnClass(isCatActive('All'))}>Collection</button>
          <button type="button" onClick={() => go('collections', 'Men')} className={navBtnClass(isCatActive('Men'))}>Men</button>
          <button type="button" onClick={() => go('collections', 'Women')} className={navBtnClass(isCatActive('Women'))}>Women</button>
          <button type="button" onClick={() => go('collections', 'Unisex')} className={navBtnClass(isCatActive('Unisex'))}>Unisex</button>
          <button type="button" onClick={() => go('finder')} className={navBtnClass(activeView === 'finder')}>Find Perfume</button>
          <button type="button" onClick={() => go('reviews')} className={navBtnClass(activeView === 'reviews')}>Reviews</button>
          <button type="button" onClick={() => go('about')} className={navBtnClass(activeView === 'about')}>Our Story</button>
          <button type="button" onClick={() => go('contact')} className={navBtnClass(activeView === 'contact')}>Contact</button>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href={defaultWa}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#25D366]/15 border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366] hover:text-obsidian text-[10px] uppercase tracking-[0.16em] font-semibold transition-all"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
          <button type="button" onClick={() => setIsSearchOpen(true)} aria-label="Search fragrances" className="p-2 rounded-full text-ivory/80 hover:text-champagne">
            <Search className="w-5 h-5" />
          </button>
          <button type="button" onClick={() => setIsWishlistOpen(true)} aria-label="Open wishlist" className="relative p-2 rounded-full text-ivory/80 hover:text-champagne">
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-champagne text-obsidian text-[10px] font-semibold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>
          <button type="button" onClick={() => setIsCartOpen(true)} aria-label="Open shopping bag" className="relative p-2 rounded-full text-ivory/80 hover:text-champagne">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-champagne text-obsidian text-[10px] font-semibold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="xl:hidden p-2 text-ivory/80 hover:text-champagne"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav aria-label="Mobile" className="xl:hidden bg-obsidian/95 backdrop-blur-2xl border-b border-champagne/20 px-6 py-5 flex flex-col gap-3 text-xs uppercase tracking-[0.22em] max-h-[82vh] overflow-y-auto">
          <button type="button" onClick={() => go('worlds')} className="py-1.5 text-left border-b border-white/5 uppercase">19 Cinematic Worlds</button>
          <button type="button" onClick={() => go('collections', 'All')} className="py-1.5 text-left border-b border-white/5 uppercase">Full Collection (19)</button>
          <button type="button" onClick={() => go('collections', 'Men')} className="py-1.5 text-left border-b border-white/5 uppercase">Men</button>
          <button type="button" onClick={() => go('collections', 'Women')} className="py-1.5 text-left border-b border-white/5 uppercase">Women</button>
          <button type="button" onClick={() => go('collections', 'Unisex')} className="py-1.5 text-left border-b border-white/5 uppercase">Unisex</button>
          <button type="button" onClick={() => go('finder')} className="py-1.5 text-left border-b border-white/5 uppercase text-champagne font-semibold">Find Perfume (Myself / Wedding / Office)</button>
          <button type="button" onClick={() => go('reviews')} className="py-1.5 text-left border-b border-white/5 uppercase">Client Reviews</button>
          <button type="button" onClick={() => go('about')} className="py-1.5 text-left border-b border-white/5 uppercase">Our Story</button>
          <button type="button" onClick={() => go('contact')} className="py-1.5 text-left border-b border-white/5 uppercase">Contact {OWNER.name}</button>
          <a
            href={defaultWa}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#25D366] text-obsidian font-semibold"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </nav>
      )}
    </header>
  );
}

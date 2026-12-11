import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, ArrowLeft } from 'lucide-react';
import CinematicIntro from './components/CinematicIntro';
import Navbar from './components/Navbar';
import WorldShowroom from './components/WorldShowroom';
import CollectionGrid from './components/CollectionGrid';
import ScentFinderView from './components/ScentFinderView';
import ReviewsView from './components/ReviewsView';
import ContactSection from './components/ContactSection';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import SearchOverlay from './components/SearchOverlay';
import CheckoutModal from './components/CheckoutModal';
import { WhatsAppIcon, EmailLogoIcon } from './components/BrandIcons';
import { OWNER, buildWhatsAppUrl, buildEmailUrl } from './data/perfumes';
import { useStore } from './context/StoreContext';

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [showTop, setShowTop] = useState(false);
  const { toast, activeView, openView } = useStore();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={activeView === 'worlds' ? 'h-[100dvh] overflow-hidden bg-obsidian text-ivory' : 'min-h-screen bg-obsidian text-ivory'}>
      <CinematicIntro visible={introVisible} onEnter={() => setIntroVisible(false)} />
      <Navbar />
      <main>
        <AnimatePresence mode="wait">
          {activeView === 'worlds' && (
            <motion.div key="worlds" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <WorldShowroom />
            </motion.div>
          )}

          {activeView === 'collections' && (
            <motion.div key="collections" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
              <CollectionGrid />
            </motion.div>
          )}

          {activeView === 'finder' && (
            <motion.div key="finder" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
              <ScentFinderView />
            </motion.div>
          )}

          {activeView === 'reviews' && (
            <motion.div key="reviews" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
              <ReviewsView />
            </motion.div>
          )}

          {activeView === 'about' && (
            <motion.section
              key="about"
              id="about"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="pt-28 pb-24 min-h-screen bg-charcoal/35 flex flex-col justify-center px-6"
            >
              <div className="max-w-3xl mx-auto text-center space-y-6">
                <div>
                  <button
                    type="button"
                    onClick={() => openView('worlds')}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-champagne/40 text-champagne hover:bg-champagne hover:text-obsidian text-[11px] uppercase tracking-[0.2em] transition-colors mb-6"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to 19 Worlds</span>
                  </button>
                </div>
                <p className="text-xs uppercase tracking-[0.34em] text-champagne">Our Story</p>
                <h1 className="font-serif text-4xl sm:text-6xl text-ivory font-semibold">The Art of Perfumery</h1>
                <p className="text-ivory/75 text-base sm:text-lg font-light leading-relaxed">
                  Curated by {OWNER.name}, {OWNER.brand} brings nineteen iconic luxury perfumes—including Pakistan&apos;s heritage classic J. Janan—into one cinematic showroom with indicative PKR pricing and direct WhatsApp concierge ordering.
                </p>
                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <button type="button" onClick={() => openView('collections', 'All')} className="px-7 py-3.5 rounded-full bg-champagne text-obsidian font-semibold text-xs uppercase tracking-[0.2em] hover:brightness-110 transition-all">
                    Explore All 19 Perfumes
                  </button>
                  <button type="button" onClick={() => openView('finder')} className="px-7 py-3.5 rounded-full border border-champagne/50 text-champagne font-semibold text-xs uppercase tracking-[0.2em] hover:bg-champagne hover:text-obsidian transition-all">
                    Find Your Scent
                  </button>
                </div>
              </div>
            </motion.section>
          )}

          {activeView === 'contact' && (
            <motion.div key="contact" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
              <ContactSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {activeView !== 'worlds' && (
        <footer className="bg-obsidian border-t border-champagne/15 py-10 px-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/50">
            <span className="font-serif text-xl tracking-[0.22em] text-ivory">IHTISHAM PERFUMES</span>
            <p>© 2026 {OWNER.brand} — {OWNER.name} ({OWNER.phone} • {OWNER.email})</p>
          </div>
        </footer>
      )}

      {/* Floating WhatsApp & Email Quick-Connect Logos */}
      <div className="fixed bottom-5 left-5 z-[70] flex flex-col gap-3">
        <a
          href={buildWhatsAppUrl(`Hello ${OWNER.name}, I am interested in a perfume from ${OWNER.brand}. Please share more details or help me place an order.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-12 h-12 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        >
          <WhatsAppIcon className="w-6 h-6" />
        </a>
        <a
          href={buildEmailUrl(`Perfume Inquiry - ${OWNER.brand}`, `Hello ${OWNER.name}, I am interested in a perfume from ${OWNER.brand}.`)}
          aria-label="Send Email"
          className="w-12 h-12 rounded-full bg-champagne text-obsidian shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        >
          <EmailLogoIcon className="w-5 h-5" />
        </a>
      </div>

      {/* Scroll-aware Back-to-Top Button (on scrollable views) */}
      {activeView !== 'worlds' && showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-[70] w-11 h-11 rounded-full bg-charcoal/90 border border-champagne/45 text-champagne shadow-lg flex items-center justify-center hover:bg-champagne hover:text-obsidian transition-all"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <ProductDetailModal />
      <CartDrawer />
      <WishlistDrawer />
      <SearchOverlay />
      <CheckoutModal />

      {toast && (
        <div role="status" aria-live="polite" className="fixed bottom-20 right-5 z-[95] px-5 py-3.5 rounded-2xl bg-charcoal/95 border border-champagne/40 text-ivory text-sm shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CinematicIntro({ visible, onEnter }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian px-6 text-center overflow-hidden"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(214,181,109,0.2) 0%, rgba(16,21,37,0.45) 42%, rgba(8,8,8,0.98) 80%)',
            }}
          />
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 flex flex-col items-center max-w-4xl"
          >
            <p className="text-[11px] uppercase tracking-[0.42em] text-champagne/85 mb-5">
              Nineteen Fragrances • Nineteen Cinematic Worlds
            </p>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-32 sm:w-40 aspect-[4/5] rounded-2xl overflow-hidden border border-champagne/35 shadow-[0_0_70px_rgba(214,181,109,0.28)] mb-6 bg-charcoal"
            >
              <img
                src="/images/dior-sauvage.webp"
                alt="Dior Sauvage by Ihtisham Perfumes"
                width="800"
                height="1000"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <p className="font-serif text-4xl sm:text-6xl md:text-7xl tracking-[0.18em] font-semibold gold-gradient-text leading-none">
              IHTISHAM PERFUMES
            </p>
            <p className="mt-3 font-serif italic text-lg sm:text-2xl text-ivory/80">
              The Art of an Unforgettable Presence.
            </p>
            <button
              type="button"
              onClick={onEnter}
              className="mt-8 group inline-flex items-center gap-3 px-9 py-4 rounded-full bg-gradient-to-r from-metallic via-champagne to-metallic text-obsidian font-semibold text-xs sm:text-sm uppercase tracking-[0.24em] shadow-[0_0_38px_rgba(214,181,109,0.4)] hover:scale-[1.03] transition-all"
            >
              <span>Enter The Collection</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Expand, X } from 'lucide-react';
import { useState } from 'react';
import { PRODUCT_SHOOTS_DATA, ProductShootItem } from '../data/content';
import { SpotlightTiltCard } from './SpotlightTiltCard';

export function ProductShootsSection() {
  const [activeShoot, setActiveShoot] = useState<ProductShootItem | null>(null);

  return (
    <section id="shoots" className="relative py-20 sm:py-28 px-4 sm:px-6 z-10">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#D4AF37] mb-3">
              <Camera className="w-3.5 h-3.5" />
              AI PRODUCT SHOOTS • BRAND CONSISTENCY
            </div>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-gradient-platinum tracking-tight">
              Luxury shoots. Exact product identity.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
            Every label, bottle curve, and packaging detail preserved across four distinct studio
            environments — created 100% with AI.
          </p>
        </motion.div>

        {/* Responsive 4-Card Luxury Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {PRODUCT_SHOOTS_DATA.map((shoot, idx) => (
            <motion.div
              key={shoot.id}
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightTiltCard
                tiltStrength={6}
                className="rounded-3xl glass-panel glass-panel-hover p-3 h-full cursor-pointer"
              >
                <div
                  onClick={() => setActiveShoot(shoot)}
                  className="flex flex-col h-full"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-black">
                    <img
                      src={shoot.src}
                      alt={shoot.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

                    {/* Top Badge */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-semibold tracking-wider uppercase text-amber-200">
                        {shoot.number} • {shoot.style}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white group-hover:bg-[#D4AF37] group-hover:text-black transition-colors">
                        <Expand className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Caption */}
                  <div className="pt-3.5 pb-1 px-1">
                    <h3 className="font-[var(--font-display)] text-base font-bold text-white leading-snug">
                      {shoot.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                      {shoot.description}
                    </p>
                  </div>
                </div>
              </SpotlightTiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeShoot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveShoot(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 14 }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl glass-panel border-white/15 p-4 sm:p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">
                    {activeShoot.style}
                  </span>
                  <h3 className="font-[var(--font-display)] text-lg sm:text-2xl font-bold text-white">
                    {activeShoot.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveShoot(null)}
                  aria-label="Close image preview"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative rounded-2xl overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={activeShoot.src}
                  alt={activeShoot.title}
                  className="max-h-[68vh] w-auto mx-auto rounded-xl object-contain"
                />
              </div>

              <p className="text-sm text-zinc-300 mt-4 leading-relaxed">
                {activeShoot.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

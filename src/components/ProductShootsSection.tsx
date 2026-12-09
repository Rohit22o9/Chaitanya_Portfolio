import { AnimatePresence, motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Expand, Pause, Play, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PRODUCT_SHOOTS_DATA, ProductShootItem } from '../data/content';

const AUTO_ADVANCE_MS = 4000;

export function ProductShootsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<ProductShootItem | null>(null);

  const total = PRODUCT_SHOOTS_DATA.length;
  const activeShoot = PRODUCT_SHOOTS_DATA[activeIndex];

  useEffect(() => {
    if (isPaused || lightboxItem) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [isPaused, lightboxItem, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section id="shoots" className="relative py-20 sm:py-28 px-4 sm:px-6 z-10">
      <div className="mx-auto max-w-6xl">
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          {/* LEFT SIDE: Content & Interactive Rolling Selector */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#D4AF37] mb-3">
                <Camera className="w-3.5 h-3.5" />
                AI PRODUCT SHOOTS • BRAND CONSISTENCY
              </div>
              <h2 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-gradient-platinum tracking-tight mb-4">
                Luxury shoots. Exact product identity.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-8">
                Every label, bottle curve, and packaging detail preserved across distinct studio
                environments — created 100% with AI.
              </p>
            </motion.div>

            {/* Synced Active Slide Narrative */}
            <div className="rounded-3xl glass-panel p-5 sm:p-6 mb-6 min-h-[145px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeShoot.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                      {activeShoot.number} • {activeShoot.style}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500">
                      0{activeIndex + 1} / 0{total}
                    </span>
                  </div>
                  <h3 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-white mb-2">
                    {activeShoot.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {activeShoot.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Step List with Auto-Filling Gold Progress Bars */}
            <div className="space-y-2.5 mb-6">
              {PRODUCT_SHOOTS_DATA.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left rounded-xl px-4 py-3 transition-all cursor-pointer relative overflow-hidden border ${
                      isActive
                        ? 'bg-white/[0.06] border-[#D4AF37]/50 text-white'
                        : 'bg-white/[0.02] border-white/5 text-zinc-400 hover:text-zinc-200 hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 relative z-10">
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-xs font-mono font-bold ${
                            isActive ? 'text-[#D4AF37]' : 'text-zinc-500'
                          }`}
                        >
                          {item.number}
                        </span>
                        <span className="text-xs sm:text-sm font-medium">{item.title}</span>
                      </div>
                      <span className="hidden sm:inline text-[11px] text-zinc-500">
                        {item.style}
                      </span>
                    </div>

                    {/* Smooth Auto-Roll Progress Line */}
                    {isActive && (
                      <motion.div
                        key={`progress-${activeIndex}-${isPaused}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 0 : 1 }}
                        transition={{
                          duration: isPaused ? 0.2 : AUTO_ADVANCE_MS / 1000,
                          ease: 'linear',
                        }}
                        style={{ originX: 0 }}
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-600 via-[#D4AF37] to-yellow-300"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Controls Bar */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous product shoot"
                className="w-10 h-10 rounded-full glass-panel hover:border-[#D4AF37]/60 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next product shoot"
                className="w-10 h-10 rounded-full glass-panel hover:border-[#D4AF37]/60 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                className="px-4 h-10 rounded-full glass-panel hover:border-[#D4AF37]/60 flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                {isPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Auto-Rolling</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RIGHT SIDE: Auto-Rolling Stacked Showcase Frame */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[400px]">
              {/* Ambient Gold Glow Behind Frame */}
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-amber-600/25 via-[#D4AF37]/15 to-transparent blur-2xl pointer-events-none" />

              {/* Subtle Stacked Back Card for Depth */}
              <div className="hidden sm:block absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-3xl glass-panel border-white/10 opacity-40 pointer-events-none" />

              {/* Main Animated Image Frame */}
              <div
                onClick={() => setLightboxItem(activeShoot)}
                className="relative rounded-3xl glass-panel border-white/15 p-3 shadow-2xl cursor-pointer group"
              >
                <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-black">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeShoot.id}
                      src={activeShoot.src}
                      alt={activeShoot.title}
                      initial={{ opacity: 0, scale: 1.06, x: 24 }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.96, x: -24 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none" />

                  {/* Top Overlay Badge & Expand */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-semibold tracking-wider uppercase text-amber-200">
                      {activeShoot.number} • {activeShoot.style}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-white group-hover:bg-[#D4AF37] group-hover:text-black transition-colors">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Bottom Dots */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-xs font-medium text-white/90">
                      Tap to view full screen
                    </span>
                    <div className="flex items-center gap-1.5">
                      {PRODUCT_SHOOTS_DATA.map((item, idx) => (
                        <span
                          key={item.id}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            idx === activeIndex ? 'w-6 bg-[#D4AF37]' : 'w-1.5 bg-white/35'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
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
                    {lightboxItem.style}
                  </span>
                  <h3 className="font-[var(--font-display)] text-lg sm:text-2xl font-bold text-white">
                    {lightboxItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close image preview"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative rounded-2xl overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  className="max-h-[68vh] w-auto mx-auto rounded-xl object-contain"
                />
              </div>

              <p className="text-sm text-zinc-300 mt-4 leading-relaxed">
                {lightboxItem.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

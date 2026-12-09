import { AnimatePresence, motion } from 'framer-motion';
import { Expand, Film, Pause, Play, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { REELS_DATA, ReelItem } from '../data/content';

const CATEGORIES = ['All Reels', 'Cinematic Brand Film', 'High-Impact Short-Form Ad', 'Trend-Driven Visual Story'];

function ReelCard({
  reel,
  index,
  onExpand,
}: {
  reel: ReelItem;
  index: number;
  onExpand: (reel: ReelItem) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
            setIsPlaying(true);
          } else {
            video.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 42, rotateX: 12, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      style={{ transformPerspective: 1000 }}
      className="group relative flex flex-col rounded-3xl glass-panel glass-panel-hover p-3 sm:p-4 overflow-hidden"
    >
      {/* Animated Gold Shimmer Sweep on Hover */}
      <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent z-20" />
      {/* Video Container */}
      <div
        onClick={togglePlay}
        data-cursor="watch"
        className="relative aspect-[9/15] w-full rounded-2xl overflow-hidden bg-black cursor-pointer"
      >
        <video
          ref={videoRef}
          src={reel.src}
          poster={reel.poster}
          loop
          muted={isMuted}
          playsInline
          preload="metadata"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />

        {/* Subtle Top/Bottom Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/45 pointer-events-none" />

        {/* Top Bar */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-medium tracking-wider uppercase text-amber-200">
            {reel.number} • {reel.durationLabel}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute reel' : 'Mute reel'}
              className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-[#D4AF37] hover:border-[#D4AF37] transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExpand(reel);
              }}
              aria-label="Watch in cinema mode"
              className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-[#D4AF37] hover:border-[#D4AF37] transition-colors cursor-pointer"
            >
              <Expand className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Center Play/Pause Indicator on Hover or Pause */}
        <div
          className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${
            isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
          }`}
        >
          <div className="w-14 h-14 rounded-full bg-black/55 backdrop-blur-md border border-white/25 flex items-center justify-center text-white shadow-2xl">
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
          </div>
        </div>

        {/* Bottom Overlay Info */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 pointer-events-none">
          <div className="flex flex-wrap gap-1.5 mb-2">
            {reel.highlights.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md bg-white/10 backdrop-blur-md text-[10px] text-zinc-200 border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="pt-4 pb-1 px-1 flex flex-col flex-1 justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
            {reel.category}
          </p>
          <h3 className="font-[var(--font-display)] text-xl font-bold text-white mt-1">
            {reel.title}
          </h3>
          <p className="text-sm text-zinc-400 mt-1.5 leading-relaxed">{reel.description}</p>
        </div>

        <button
          type="button"
          onClick={() => onExpand(reel)}
          className="mt-4 w-full py-2.5 rounded-xl bg-white/5 hover:bg-[#D4AF37]/15 border border-white/10 hover:border-[#D4AF37]/50 text-xs font-semibold tracking-wider uppercase text-zinc-200 hover:text-white transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Film className="w-3.5 h-3.5 text-[#D4AF37]" />
          Watch Fullscreen with Audio
        </button>
      </div>
    </motion.div>
  );
}

export function ReelsShowcase() {
  const [selectedCategory, setSelectedCategory] = useState('All Reels');
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);

  const filteredReels =
    selectedCategory === 'All Reels'
      ? REELS_DATA
      : REELS_DATA.filter((r) => r.category === selectedCategory);

  return (
    <section id="work" className="relative py-24 sm:py-32 px-4 sm:px-6 z-10">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#D4AF37] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              OUR WORK • AI REEL SHOWCASE
            </div>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-gradient-platinum tracking-tight">
              Cinematic visuals that command attention.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
            Explore our latest AI-produced commercials and reels. Tap any reel to toggle sound or
            launch Cinema Mode.
          </p>
        </motion.div>

        {/* Animated Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="reelCategoryPill"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-600/80 to-[#D4AF37]/80 border border-[#D4AF37]/60 shadow-lg shadow-[#D4AF37]/20"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Reels Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredReels.map((reel, idx) => (
              <ReelCard key={reel.id} reel={reel} index={idx} onExpand={setActiveReel} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Cinema Mode Lightbox Modal */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveReel(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl glass-panel border-white/15 p-4 sm:p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">
                    {activeReel.category}
                  </span>
                  <h3 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-white">
                    {activeReel.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveReel(null)}
                  aria-label="Close Cinema Mode"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative rounded-2xl overflow-hidden bg-black max-h-[65vh] sm:max-h-[70vh] flex items-center justify-center">
                <video
                  src={activeReel.src}
                  poster={activeReel.poster}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[65vh] sm:max-h-[70vh] w-full sm:w-auto mx-auto rounded-xl"
                />
              </div>

              <p className="text-sm text-zinc-300 mt-4 leading-relaxed">{activeReel.description}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

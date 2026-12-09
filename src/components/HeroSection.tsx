import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, ChevronDown, Play, Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Hero3DCanvas } from './Hero3DCanvas';
import { Magnetic } from './MagneticButton';

interface HeroSectionProps {
  onOpenModal: (preset?: string) => void;
}

const MARQUEE_ITEMS = [
  'AI COMMERCIALS',
  'LUXURY PRODUCT SHOOTS',
  'AI COMMERCIAL REELS',
  'AI CREATIVE REELS',
  'STUDIO-QUALITY PRODUCTION',
  'DELIVERED IN DAYS',
];

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  const headlineWords = ['Make', 'your', 'product', 'look', 'priceless.'];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);

  // Pinned Scroll Choreography (jscoeiotclub.in style) driven directly by container scroll position
  const scrollYProgress = useMotionValue(0);

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      ticking = false;
      if (window.innerWidth < 768) {
        scrollYProgress.set(0);
        return;
      }
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) {
        scrollYProgress.set(0);
        return;
      }
      const progress = Math.min(1, Math.max(0, -rect.top / totalScrollable));
      scrollYProgress.set(progress);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [scrollYProgress]);

  // Strictly disjoint Act ranges so Acts never overlap
  // Act 1: Initial Hero (0% -> 34% scroll)
  const act1Opacity = useTransform(scrollYProgress, [0, 0.22, 0.34], [1, 1, 0]);
  const act1Scale = useTransform(scrollYProgress, [0, 0.34], [1, 0.92]);
  const act1Y = useTransform(scrollYProgress, [0, 0.34], [0, -45]);
  const act1PointerEvents = useTransform(scrollYProgress, (v) => (v > 0.3 ? 'none' : 'auto'));

  // Act 2: Scroll-Revealed Mid Choreography (34% -> 70% scroll)
  const act2Opacity = useTransform(scrollYProgress, [0.34, 0.44, 0.6, 0.7], [0, 1, 1, 0]);
  const act2Scale = useTransform(scrollYProgress, [0.34, 0.46, 0.7], [0.92, 1, 1.06]);

  // Act 3: Portal Unlock into Reels (70% -> 100% scroll)
  const act3Opacity = useTransform(scrollYProgress, [0.7, 0.8, 1], [0, 1, 1]);
  const act3Scale = useTransform(scrollYProgress, [0.7, 0.88], [0.92, 1]);

  // Background ambient video subtle scrub zoom
  const bgVideoOpacity = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [0.08, 0.24, 0.28, 0.14]);
  const bgVideoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  // 3D Tilt on Featured Reel Card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 22,
  });

  const handlePreviewMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = previewRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePreviewMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section id="home" ref={containerRef} className="relative min-h-[100svh] md:h-[250vh] z-10">
      {/* Pinned Sticky Viewport on Desktop, Natural Flow on Mobile */}
      <div className="relative md:sticky md:top-0 min-h-[100svh] md:h-screen w-full overflow-hidden flex flex-col justify-center pt-24 pb-12 md:py-0 px-4 sm:px-6">
        {/* Scroll-Reactive Darkened Video Backdrop */}
        <motion.div
          style={{ opacity: bgVideoOpacity, scale: bgVideoScale }}
          className="absolute inset-0 pointer-events-none z-0"
        >
          <video
            src="./media/ai-commercials.mp4"
            poster="./media/ai-commercials-poster.jpg"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#040404] via-black/40 to-[#040404]" />
        </motion.div>

        {/* Scroll-Driven 3D Diamond Prism & Constellation Canvas */}
        <Hero3DCanvas scrollProgress={scrollYProgress} />

        {/* ACT 1: Main Hero Content */}
        <motion.div
          style={{
            opacity: act1Opacity,
            scale: act1Scale,
            y: act1Y,
            pointerEvents: act1PointerEvents,
          }}
          className="mx-auto max-w-6xl w-full relative z-10 pt-16"
        >
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border-white/10 text-xs font-medium tracking-wider uppercase text-amber-200 mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                ASCENDRA AI STUDIO • NEXT-GEN PRODUCTION
              </motion.div>

              <h1 className="font-[var(--font-display)] text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.06] mb-6">
                {headlineWords.map((word, idx) => {
                  const isHighlight = word === 'priceless.';
                  return (
                    <motion.span
                      key={word}
                      initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      transition={{
                        duration: 0.65,
                        delay: 0.12 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`inline-block mr-3 ${
                        isHighlight ? 'text-gradient-gold' : 'text-gradient-platinum'
                      }`}
                    >
                      {word}
                    </motion.span>
                  );
                })}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.52 }}
                className="text-base sm:text-xl text-zinc-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8"
              >
                Cinematic commercials, luxury product shoots and reels, made with AI and
                delivered in days.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.64 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-6"
              >
                <Magnetic className="w-full sm:w-auto">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onOpenModal('Free Sample Concept')}
                    className="relative overflow-hidden w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-amber-600 via-[#D4AF37] to-yellow-400 text-white font-semibold text-sm tracking-wide uppercase shadow-xl shadow-[#D4AF37]/30 hover:shadow-[#D4AF37]/55 transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
                  >
                    <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                    <Sparkles className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">GET A FREE SAMPLE</span>
                  </motion.button>
                </Magnetic>

                <Magnetic className="w-full sm:w-auto">
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    href="#work"
                    className="w-full sm:w-auto px-7 py-4 rounded-xl glass-panel glass-panel-hover text-white font-semibold text-sm tracking-wide uppercase flex items-center justify-center gap-2.5"
                  >
                    <Play className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                    EXPLORE OUR WORK
                  </motion.a>
                </Magnetic>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-xs sm:text-sm text-zinc-400 tracking-wide"
              >
                Studio-quality creativity. AI-powered production. No traditional studio required.
              </motion.p>
            </div>

            {/* Right 3D Cursor-Reactive Reel Frame (visible on mobile & desktop) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex lg:col-span-5 justify-center"
            >
              <div
                ref={previewRef}
                onMouseMove={handlePreviewMouseMove}
                onMouseLeave={handlePreviewMouseLeave}
                data-cursor="watch"
                className="relative w-full max-w-[270px] sm:max-w-[310px] lg:max-w-[340px]"
              >
                <motion.div
                  animate={{ opacity: [0.55, 0.9, 0.55], scale: [0.98, 1.02, 0.98] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -inset-2 rounded-[2.2rem] bg-gradient-to-tr from-amber-600/45 via-[#D4AF37]/25 to-amber-300/20 blur-xl"
                />

                <motion.div
                  style={{
                    rotateX,
                    rotateY,
                    transformPerspective: 1100,
                  }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative rounded-[1.75rem] overflow-hidden glass-panel border-white/20 p-2 shadow-2xl"
                >
                  <a
                    href="#work"
                    className="block relative aspect-[9/14] rounded-[1.35rem] overflow-hidden bg-black"
                  >
                    <video
                      src="./media/ai-commercial-reel.mp4"
                      poster="./media/ai-commercial-reel-poster.jpg"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 pointer-events-none" />

                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-medium tracking-wider uppercase text-white flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-ping" />
                        AI Commercial Reel
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] text-zinc-300">
                        4K • AI
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                          Featured Production
                        </p>
                        <p className="text-sm font-medium text-white mt-0.5">
                          Zero Studio. Pure Perception.
                        </p>
                      </div>
                      <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                        <ArrowDownRight className="w-4 h-4" />
                      </span>
                    </div>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* ACT 2: Scroll-Choreographed Mid Overlay (Desktop/Tablet) */}
        <motion.div
          style={{ opacity: act2Opacity, scale: act2Scale }}
          className="hidden md:flex absolute inset-0 items-center justify-center px-4 sm:px-6 pointer-events-none z-10"
        >
          <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-12 gap-6 items-center">
            {/* Left Floating Reel Preview */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-3">
              <div className="rounded-2xl glass-panel p-2.5 border-white/15 shadow-2xl -rotate-3">
                <div className="relative aspect-[9/13] rounded-xl overflow-hidden bg-black">
                  <video
                    src="./media/ai-commercials.mp4"
                    poster="./media/ai-commercials-poster.jpg"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-[#D4AF37]">
                      Commercial Reels
                    </span>
                    <p className="text-xs font-medium text-white">High-Impact Ad Cuts</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl glass-panel px-4 py-3 border-white/10">
                <p className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                  Turnaround
                </p>
                <p className="text-sm font-bold text-white mt-0.5">48–72 Hours Delivery</p>
              </div>
            </div>

            {/* Center Narrative */}
            <div className="lg:col-span-6 text-center flex flex-col items-center">
              <span className="px-4 py-1.5 rounded-full glass-panel border-[#D4AF37]/40 text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37] mb-5">
                01 • STUDIO-GRADE AI DIRECTION
              </span>
              <h2 className="font-[var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-bold text-gradient-platinum leading-[1.08]">
                Zero Studio. <span className="text-gradient-gold">Pure Perception.</span>
              </h2>
              <p className="text-base sm:text-lg text-zinc-300 max-w-xl mt-5 leading-relaxed">
                Every frame engineered to elevate your brand identity, preserve your product&apos;s
                exact details, and command attention.
              </p>
            </div>

            {/* Right Floating Reel Preview */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-3">
              <div className="rounded-xl glass-panel px-4 py-3 border-white/10">
                <p className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                  Brand Fidelity
                </p>
                <p className="text-sm font-bold text-white mt-0.5">Exact Logo &amp; Packaging</p>
              </div>
              <div className="rounded-2xl glass-panel p-2.5 border-white/15 shadow-2xl rotate-3">
                <div className="relative aspect-[9/13] rounded-xl overflow-hidden bg-black">
                  <video
                    src="./media/ai-creative-reels.mp4"
                    poster="./media/ai-creative-reels-poster.jpg"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-[#D4AF37]">
                      Creative Reels
                    </span>
                    <p className="text-xs font-medium text-white">Trend-Driven Stories</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ACT 3: Scroll-Choreographed Portal Into Reels (Desktop/Tablet) */}
        <motion.div
          style={{ opacity: act3Opacity, scale: act3Scale }}
          className="hidden md:flex absolute inset-x-0 top-1/2 -translate-y-1/2 flex-col items-center justify-center text-center px-4 sm:px-6 pointer-events-none z-10"
        >
          <div className="mx-auto max-w-6xl w-full">
            <div className="grid lg:grid-cols-12 gap-6 items-center mb-10">
              {/* Left Capability Pills */}
              <div className="hidden lg:flex lg:col-span-3 flex-col gap-3 text-left">
                <div className="rounded-2xl glass-panel p-4 border-white/12">
                  <span className="text-[10px] font-mono text-[#D4AF37]">01 / COMMERCIALS</span>
                  <h3 className="text-sm font-bold text-white mt-1">Cinematic Brand Films</h3>
                  <p className="text-xs text-zinc-400 mt-1">4K AI direction &amp; sound design.</p>
                </div>
                <div className="rounded-2xl glass-panel p-4 border-white/12">
                  <span className="text-[10px] font-mono text-[#D4AF37]">02 / PRODUCT SHOOTS</span>
                  <h3 className="text-sm font-bold text-white mt-1">Luxury Stills</h3>
                  <p className="text-xs text-zinc-400 mt-1">No physical studio required.</p>
                </div>
              </div>

              {/* Center Headline */}
              <div className="lg:col-span-6 flex flex-col items-center">
                <span className="px-4 py-1.5 rounded-full glass-panel border-[#D4AF37]/40 text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37] mb-5">
                  02 • ENTER THE SHOWCASE
                </span>
                <h2 className="font-[var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                  See AI Commercials &amp; Reels in Action.
                </h2>
              </div>

              {/* Right Capability Pills */}
              <div className="hidden lg:flex lg:col-span-3 flex-col gap-3 text-left">
                <div className="rounded-2xl glass-panel p-4 border-white/12">
                  <span className="text-[10px] font-mono text-[#D4AF37]">03 / COMMERCIAL REELS</span>
                  <h3 className="text-sm font-bold text-white mt-1">Performance Ads</h3>
                  <p className="text-xs text-zinc-400 mt-1">Hook-first pacing for conversion.</p>
                </div>
                <div className="rounded-2xl glass-panel p-4 border-white/12">
                  <span className="text-[10px] font-mono text-[#D4AF37]">04 / CREATIVE REELS</span>
                  <h3 className="text-sm font-bold text-white mt-1">Viral Storytelling</h3>
                  <p className="text-xs text-zinc-400 mt-1">Unforgettable brand aesthetics.</p>
                </div>
              </div>
            </div>

            {/* Infinite Animated Marquee Strip */}
            <div className="w-full border-y border-white/10 py-4 overflow-hidden">
              <div className="flex w-max">
                <motion.div
                  animate={{ x: ['0%', '-50%'] }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                  className="flex items-center gap-10 pr-10 whitespace-nowrap"
                >
                  {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
                    <div key={idx} className="flex items-center gap-10">
                      <span className="text-xs sm:text-sm font-medium tracking-[0.26em] text-zinc-300">
                        {text}
                      </span>
                      <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]" />
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Scroll Cue (Desktop/Tablet) */}
        <motion.a
          href="#work"
          style={{ opacity: act1Opacity }}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.25em] text-zinc-400 hover:text-white transition-colors"
        >
          <span>Scroll to Explore</span>
          <ChevronDown className="w-4 h-4 text-[#D4AF37]" />
        </motion.a>
      </div>
    </section>
  );
}

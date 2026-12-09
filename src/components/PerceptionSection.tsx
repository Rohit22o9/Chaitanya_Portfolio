import { motion } from 'framer-motion';
import { Crown, Infinity as InfinityIcon, Wallet, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ADVANTAGES_DATA } from '../data/content';
import { SpotlightTiltCard } from './SpotlightTiltCard';

const CARD_ICONS = [InfinityIcon, Crown, Zap, Wallet];

export function PerceptionSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (isHovering) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ADVANTAGES_DATA.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isHovering]);

  return (
    <section
      id="why-us"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative py-20 sm:py-24 px-4 sm:px-6 z-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative, Metrics & Interactive Selector */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#D4AF37] mb-3">
              WHY ASCENDRA
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-gradient-platinum tracking-tight leading-[1.08] mb-4">
              We don&apos;t just create visuals. We create{' '}
              <span className="text-gradient-gold">perception.</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6">
              We combine creative storytelling, advanced AI technology and strategic thinking to
              transform how people see your brand.
            </p>

            {/* Animated Studio Metrics Strip */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
              {[
                { value: '48–72h', label: 'Fast Delivery' },
                { value: '100%', label: 'Brand Fidelity' },
                { value: '4K AI', label: 'Studio Quality' },
              ].map((stat, sIdx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 14, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: 0.1 + sIdx * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl glass-panel p-2.5 sm:p-3 text-center border-white/10 hover:border-[#D4AF37]/45 transition-colors"
                >
                  <div className="font-[var(--font-display)] text-base sm:text-lg font-bold text-gradient-gold whitespace-nowrap">
                    {stat.value}
                  </div>
                  <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-zinc-400 mt-0.5">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Compact Interactive Advantage Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {ADVANTAGES_DATA.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={item.number}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full text-left flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white/[0.06] border-[#D4AF37]/50 text-white shadow-[0_0_20px_rgba(212,175,55,0.12)]'
                        : 'bg-white/[0.02] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-[var(--font-display)] text-xs font-bold ${
                          isActive ? 'text-[#D4AF37]' : 'text-zinc-500'
                        }`}
                      >
                        {item.number}.
                      </span>
                      <span className="text-xs sm:text-sm font-semibold">{item.title}</span>
                    </div>
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-all ${
                        isActive ? 'bg-[#D4AF37] scale-125' : 'bg-white/15'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right 4 Compact Auto-Spotlighted 3D Glassmorphism Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {ADVANTAGES_DATA.map((item, idx) => {
              const Icon = CARD_ICONS[idx % CARD_ICONS.length];
              const isActive = idx === activeIdx;
              return (
                <motion.div
                  key={item.cardLabel}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={idx % 2 === 1 ? 'sm:translate-y-4' : ''}
                >
                  <SpotlightTiltCard
                    tiltStrength={8}
                    className={`rounded-2xl glass-panel glass-panel-hover p-5 sm:p-6 min-h-[185px] transition-all duration-300 ${
                      isActive
                        ? 'border-[#D4AF37]/60 shadow-[0_14px_40px_-14px_rgba(212,175,55,0.28)]'
                        : ''
                    }`}
                  >
                    {/* Animated Gold Top Edge */}
                    <div
                      className={`absolute top-0 left-5 right-5 h-[1.5px] bg-gradient-to-r from-[#D4AF37] via-amber-300/50 to-transparent transition-opacity duration-500 ${
                        isActive ? 'opacity-100' : 'opacity-20'
                      }`}
                    />

                    {/* Diagonal Shimmer Sweep */}
                    <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent" />

                    <div className="flex items-center justify-between mb-5">
                      <motion.div
                        animate={{ y: [0, -3, 0] }}
                        transition={{
                          duration: 3.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: idx * 0.35,
                        }}
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-300 ${
                          isActive
                            ? 'bg-gradient-to-br from-[#D4AF37]/30 to-amber-900/20 border-[#D4AF37]/60 text-[#D4AF37] shadow-[0_0_18px_rgba(212,175,55,0.35)]'
                            : 'bg-gradient-to-br from-[#D4AF37]/15 to-amber-950/15 border-[#D4AF37]/25 text-[#D4AF37]/80'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </motion.div>
                      <span
                        className={`text-xs font-mono transition-colors ${
                          isActive ? 'text-[#D4AF37]' : 'text-zinc-500'
                        }`}
                      >
                        {item.number}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-[var(--font-display)] text-lg sm:text-xl font-bold text-white mb-1.5">
                        {item.cardLabel}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </SpotlightTiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

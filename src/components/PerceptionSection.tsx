import { motion } from 'framer-motion';
import { Crown, Infinity as InfinityIcon, Wallet, Zap } from 'lucide-react';
import { ADVANTAGES_DATA } from '../data/content';
import { SpotlightTiltCard } from './SpotlightTiltCard';

const CARD_ICONS = [InfinityIcon, Crown, Zap, Wallet];

export function PerceptionSection() {
  return (
    <section id="why-us" className="relative py-24 sm:py-32 px-4 sm:px-6 z-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Narrative + Numbered Advantages */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#D4AF37] mb-3">
              WHY ASCENDRA
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-gradient-platinum tracking-tight leading-[1.1] mb-5">
              We don&apos;t just create visuals. We create perception.
            </h2>
            <p className="text-base text-zinc-400 leading-relaxed mb-6">
              We combine creative storytelling, advanced AI technology and strategic thinking to
              transform how people see your brand.
            </p>

            {/* Animated Studio Metrics Strip */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-7">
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
                  className="rounded-2xl glass-panel p-2.5 sm:p-3.5 text-center border-white/10 hover:border-[#D4AF37]/45 transition-colors"
                >
                  <div className="font-[var(--font-display)] text-base sm:text-xl font-bold text-gradient-gold whitespace-nowrap">
                    {stat.value}
                  </div>
                  <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-zinc-400 mt-0.5">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="space-y-4">
              {ADVANTAGES_DATA.map((item, idx) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-[#D4AF37]/35 transition-colors"
                >
                  <span className="font-[var(--font-display)] text-sm font-bold text-[#D4AF37] mt-0.5">
                    {item.number}.
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-white">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right 4 Premium 3D Tilt Glassmorphism Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {ADVANTAGES_DATA.map((item, idx) => {
              const Icon = CARD_ICONS[idx % CARD_ICONS.length];
              return (
                <motion.div
                  key={item.cardLabel}
                  initial={{ opacity: 0, y: 32, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className={idx % 2 === 1 ? 'sm:translate-y-6' : ''}
                >
                  <SpotlightTiltCard
                    tiltStrength={9}
                    className="rounded-3xl glass-panel glass-panel-hover p-7 sm:p-8 min-h-[240px]"
                  >
                    <div className="flex items-center justify-between mb-8">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D4AF37]/25 to-amber-950/20 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-zinc-500">{item.number}</span>
                    </div>

                    <div>
                      <h3 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-white mb-2">
                        {item.cardLabel}
                      </h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">{item.description}</p>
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

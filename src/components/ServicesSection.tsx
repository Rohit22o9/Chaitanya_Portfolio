import { motion } from 'framer-motion';
import { ArrowUpRight, Camera, Clapperboard, Flame, Film } from 'lucide-react';
import { SERVICES_DATA } from '../data/content';
import { SpotlightTiltCard } from './SpotlightTiltCard';

const ICONS = [Clapperboard, Camera, Film, Flame];

interface ServicesSectionProps {
  onSelectService?: (serviceName: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="relative py-20 sm:py-24 px-4 sm:px-6 z-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl mb-10 sm:mb-12"
        >
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#D4AF37] mb-3">
            OUR SERVICES
          </p>
          <h2 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-gradient-platinum tracking-tight mb-4">
            Extraordinary brand experiences,{' '}
            <span className="relative inline-block text-gradient-gold">
              powered by AI.
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.25 }}
                style={{ originX: 0 }}
                className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-[#D4AF37] via-yellow-300 to-transparent"
              />
            </span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            We transform ordinary product visuals into extraordinary brand experiences. From
            cinematic AI commercials to luxury product photography and scroll-stopping reels, we
            help businesses create visuals that capture attention and elevate perception.
          </p>
        </motion.div>

        {/* Compact Animated 2x2 Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {SERVICES_DATA.map((service, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 26, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.09 }}
                whileHover={{ y: -5 }}
              >
                <SpotlightTiltCard className="rounded-2xl glass-panel glass-panel-hover p-5 sm:p-6 h-full">
                  {/* Animated Top Gold Edge Line */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15 + idx * 0.1 }}
                    style={{ originX: 0 }}
                    className="absolute top-0 left-6 right-6 h-[1.5px] bg-gradient-to-r from-[#D4AF37]/70 via-amber-300/40 to-transparent"
                  />

                  {/* Compact Watermark Number */}
                  <span className="pointer-events-none select-none absolute -bottom-3 right-4 font-[var(--font-display)] text-[4.5rem] sm:text-[5.5rem] font-bold leading-none text-white/[0.025] group-hover:text-[#D4AF37]/[0.09] group-hover:-translate-y-1.5 transition-all duration-500">
                    {service.number}
                  </span>

                  {/* Diagonal Shimmer Sweep on Hover */}
                  <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-[#D4AF37]/12 to-transparent" />

                  <div className="flex items-center justify-between gap-4 mb-4 relative z-10">
                    <div className="flex items-center gap-3">
                      <motion.div
                        animate={{ y: [0, -3, 0] }}
                        transition={{
                          duration: 3.2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: idx * 0.4,
                        }}
                        className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600/25 to-[#D4AF37]/10 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300"
                      >
                        <Icon className="w-4 h-4" />
                      </motion.div>
                      <span className="font-[var(--font-display)] text-xs font-semibold tracking-widest text-zinc-500 group-hover:text-[#D4AF37] transition-colors">
                        {service.number}
                      </span>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 group-hover:border-[#D4AF37]/40 text-[10px] font-medium text-zinc-300 transition-colors">
                      {service.tag}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-white mb-1.5 flex items-center justify-between">
                      <span>{service.title}</span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#D4AF37] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4">
                      {service.description}
                    </p>

                    {/* Compact Deliverables + Action */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/[0.06]">
                      <div className="flex flex-wrap gap-1.5">
                        {service.deliverables.map((item) => (
                          <span
                            key={item}
                            className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.07] text-[10px] text-zinc-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      {onSelectService && (
                        <button
                          type="button"
                          onClick={() => onSelectService(service.title)}
                          className="text-[11px] font-semibold text-[#D4AF37] hover:text-amber-200 transition-colors cursor-pointer"
                        >
                          Request Sample →
                        </button>
                      )}
                    </div>
                  </div>
                </SpotlightTiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

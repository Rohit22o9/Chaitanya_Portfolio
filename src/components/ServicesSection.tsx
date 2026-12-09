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
    <section id="services" className="relative py-24 sm:py-32 px-4 sm:px-6 z-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl mb-14"
        >
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#D4AF37] mb-3">
            OUR SERVICES
          </p>
          <h2 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-gradient-platinum tracking-tight mb-5">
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
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            We transform ordinary product visuals into extraordinary brand experiences. From
            cinematic AI commercials to luxury product photography and scroll-stopping reels, we
            help businesses create visuals that capture attention and elevate perception.
          </p>
        </motion.div>

        {/* 2x2 Bento Grid with Watermarks, Shimmer Sweeps & Interactive Deliverables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES_DATA.map((service, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 32, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
              >
                <SpotlightTiltCard className="rounded-3xl glass-panel glass-panel-hover p-7 sm:p-9 h-full">
                  {/* Large Watermark Number */}
                  <span className="pointer-events-none select-none absolute -bottom-4 right-5 font-[var(--font-display)] text-[6.5rem] sm:text-[8rem] font-bold leading-none text-white/[0.025] group-hover:text-[#D4AF37]/[0.08] group-hover:-translate-y-2 transition-all duration-500">
                    {service.number}
                  </span>

                  {/* Diagonal Shimmer Sweep on Hover */}
                  <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent" />

                  <div className="flex items-start justify-between gap-4 mb-7 relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-600/25 to-[#D4AF37]/10 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 group-hover:shadow-[0_0_24px_rgba(212,175,55,0.35)] transition-all duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-[var(--font-display)] text-sm font-semibold tracking-widest text-zinc-500 group-hover:text-[#D4AF37] transition-colors">
                        {service.number}
                      </span>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 group-hover:border-[#D4AF37]/40 text-[11px] font-medium text-zinc-300 transition-colors">
                      {service.tag}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-white mb-3 flex items-center justify-between">
                      <span>{service.title}</span>
                      <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-[#D4AF37] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </h3>

                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Deliverable Pills + Interactive Request Link */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.06]">
                      <div className="flex flex-wrap gap-1.5">
                        {service.deliverables.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.07] text-[11px] text-zinc-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      {onSelectService && (
                        <button
                          type="button"
                          onClick={() => onSelectService(service.title)}
                          className="text-xs font-semibold text-[#D4AF37] hover:text-amber-200 transition-colors cursor-pointer"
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

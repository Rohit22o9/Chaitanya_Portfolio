import { motion } from 'framer-motion';
import { ArrowUpRight, Camera, Clapperboard, Flame, Film } from 'lucide-react';
import { SERVICES_DATA } from '../data/content';
import { SpotlightTiltCard } from './SpotlightTiltCard';

const ICONS = [Clapperboard, Camera, Film, Flame];

export function ServicesSection() {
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
            Extraordinary brand experiences, powered by AI.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            We transform ordinary product visuals into extraordinary brand experiences. From
            cinematic AI commercials to luxury product photography and scroll-stopping reels, we
            help businesses create visuals that capture attention and elevate perception.
          </p>
        </motion.div>

        {/* 2x2 Bento Grid with 3D Cursor Tilt & Spotlight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES_DATA.map((service, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <SpotlightTiltCard className="rounded-3xl glass-panel glass-panel-hover p-7 sm:p-9 h-full">
                  <div className="flex items-start justify-between gap-4 mb-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-600/25 to-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-[var(--font-display)] text-sm font-semibold tracking-widest text-zinc-500">
                        {service.number}
                      </span>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-zinc-300">
                      {service.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-white mb-3 flex items-center justify-between">
                      <span>{service.title}</span>
                      <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-[#D4AF37] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </h3>

                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                      {service.description}
                    </p>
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

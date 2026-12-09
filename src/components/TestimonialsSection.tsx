import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/content';
import { SpotlightTiltCard } from './SpotlightTiltCard';

export function TestimonialsSection() {
  return (
    <section id="feedback" className="relative py-24 sm:py-32 px-4 sm:px-6 z-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#D4AF37] mb-3">
            CLIENT FEEDBACK
          </p>
          <h2 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-gradient-platinum tracking-tight mb-4">
            Trusted by ambitious brands.
          </h2>
          <p className="text-base text-zinc-400">
            See what founders and creative leads say after launching their AI-powered visuals with
            ASCENDRA AI STUDIO.
          </p>
        </motion.div>

        {/* 4-Card Responsive Feedback Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
            >
              <SpotlightTiltCard
                tiltStrength={5}
                className="rounded-3xl glass-panel glass-panel-hover p-7 sm:p-8 h-full"
              >
                {/* Floating Quote Watermark */}
                <Quote className="pointer-events-none absolute top-6 right-6 w-10 h-10 text-[#D4AF37]/10 group-hover:text-[#D4AF37]/25 transition-colors" />

                <div>
                  {/* 5 Stars + Result Pill */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]"
                        />
                      ))}
                    </div>

                    <span className="px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[11px] font-semibold text-amber-200">
                      {item.metric}
                    </span>
                  </div>

                  {/* Quote */}
                  <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Author Footer */}
                <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600/30 to-[#D4AF37]/10 border border-[#D4AF37]/40 flex items-center justify-center font-[var(--font-display)] text-sm font-bold text-[#D4AF37]">
                      {item.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{item.name}</h3>
                      <p className="text-xs text-zinc-400">
                        {item.role}, {item.company}
                      </p>
                    </div>
                  </div>

                  <span className="text-[11px] font-medium text-zinc-500">
                    {item.serviceUsed}
                  </span>
                </div>
              </SpotlightTiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

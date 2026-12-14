import { motion } from 'framer-motion';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { PLANS_DATA } from '../data/content';
import { SpotlightTiltCard } from './SpotlightTiltCard';

interface PlansSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function PlansSection({ onSelectPlan }: PlansSectionProps) {
  return (
    <section id="plans" className="relative py-24 sm:py-28 px-4 sm:px-6 z-10">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#D4AF37] mb-3">
            PLANS &amp; PACKAGES
          </p>
          <h2 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-gradient-platinum tracking-tight mb-4">
            Built for speed. Priced for scale.
          </h2>
          <p className="text-base text-zinc-400">
            Choose the monthly creative plan tailored to your brand&apos;s stage of growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {PLANS_DATA.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="relative flex"
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-7 z-20 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-600 to-[#D4AF37] text-[11px] font-semibold uppercase tracking-wider text-white flex items-center gap-1.5 shadow-lg">
                  <Sparkles className="w-3 h-3" />
                  {plan.badge}
                </div>
              )}

              <SpotlightTiltCard
                tiltStrength={5}
                className={`rounded-3xl p-6 sm:p-7 w-full transition-all ${
                  plan.highlighted
                    ? 'bg-gradient-to-b from-[#1f1606]/90 to-[#090b10]/95 border border-[#D4AF37]/60 shadow-2xl shadow-[#D4AF37]/15'
                    : 'glass-panel glass-panel-hover'
                }`}
              >
                <div>
                  {/* Plan Title & Price */}
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37] mb-2">
                    {plan.name}
                  </p>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="text-xs font-semibold tracking-wider text-zinc-400">
                      {plan.period}
                    </span>
                  </div>

                  {/* Headline & Subtitle */}
                  <h3 className="font-[var(--font-display)] text-base sm:text-lg font-semibold text-zinc-100 leading-snug">
                    {plan.headline}
                  </h3>
                  <p className="text-xs text-[#D4AF37]/90 font-medium mt-1 mb-5 pb-4 border-b border-white/10">
                    {plan.subtitle}
                  </p>

                  {/* Feature List */}
                  <ul className="space-y-2.5 mb-6">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                        <span className="w-4 h-4 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footnote, Bottom Tagline & CTA */}
                <div className="pt-4 border-t border-white/[0.08]">
                  <p className="text-[11px] text-zinc-500 leading-relaxed mb-3">
                    {plan.footnote}
                  </p>
                  <p className="text-xs font-medium text-zinc-300 mb-4 italic">
                    {plan.footerNote}
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => onSelectPlan(plan.name)}
                    className={`w-full py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      plan.highlighted
                        ? 'bg-gradient-to-r from-amber-600 to-[#D4AF37] text-white shadow-lg shadow-[#D4AF37]/30 hover:shadow-[#D4AF37]/50'
                        : 'bg-white/5 hover:bg-white/10 border border-white/12 text-white'
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </SpotlightTiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

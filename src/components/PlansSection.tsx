import { motion } from 'framer-motion';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { PLANS_DATA } from '../data/content';
import { SpotlightTiltCard } from './SpotlightTiltCard';

interface PlansSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function PlansSection({ onSelectPlan }: PlansSectionProps) {
  return (
    <section id="plans" className="relative py-24 sm:py-32 px-4 sm:px-6 z-10">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#D4AF37] mb-3">
            PLANS & PACKAGES
          </p>
          <h2 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-gradient-platinum tracking-tight mb-4">
            Built for speed. Priced for scale.
          </h2>
          <p className="text-base text-zinc-400">
            Start with a risk-free sample concept or launch a full AI-powered commercial campaign.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
          {PLANS_DATA.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="relative"
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-7 z-20 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-600 to-[#D4AF37] text-[11px] font-semibold uppercase tracking-wider text-white flex items-center gap-1.5 shadow-lg">
                  <Sparkles className="w-3 h-3" />
                  {plan.badge}
                </div>
              )}

              <SpotlightTiltCard
                tiltStrength={6}
                className={`rounded-3xl p-7 sm:p-8 h-full transition-all ${
                  plan.highlighted
                    ? 'bg-gradient-to-b from-[#1f1606]/90 to-[#090b10]/95 border border-[#D4AF37]/60 shadow-2xl shadow-[#D4AF37]/15'
                    : 'glass-panel glass-panel-hover'
                }`}
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] mb-2">
                    {plan.delivery}
                  </p>
                  <h3 className="font-[var(--font-display)] text-2xl font-bold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-7">{plan.tagline}</p>

                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm text-zinc-300">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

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
              </SpotlightTiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

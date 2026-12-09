import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { PROCESS_DATA } from '../data/content';

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.75', 'end 0.6'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" ref={containerRef} className="relative py-24 sm:py-32 px-4 sm:px-6 z-10">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-16 sm:mb-20"
        >
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#D4AF37] mb-3">
            OUR PROCESS
          </p>
          <h2 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-gradient-platinum tracking-tight mb-4">
            From your vision to the final frame.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            A seamless creative process designed to turn your ideas into powerful brand experiences.
          </p>
        </motion.div>

        {/* Animated Timeline */}
        <div className="relative">
          {/* Background vertical line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />
          {/* Scroll-animated glowing blue beam */}
          <motion.div
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-amber-500 via-[#D4AF37] to-amber-300 -translate-x-1/2 shadow-[0_0_18px_rgba(212, 175, 55,0.65)]"
          />

          <div className="space-y-8 md:space-y-12">
            {PROCESS_DATA.map((step, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-0 ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Center Node Dot with Pulsing Gold Halo */}
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.45, delay: idx * 0.1 }}
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#040404] border border-[#D4AF37]/70 items-center justify-center z-10 shadow-[0_0_24px_rgba(212,175,55,0.4)]"
                  >
                    <span className="absolute inset-0 rounded-full border border-[#D4AF37]/40 animate-ping" />
                    <span className="text-xs font-bold text-[#D4AF37] relative z-10">{step.number}</span>
                  </motion.div>

                  {/* Step Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -28 : 28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, delay: idx * 0.1 }}
                    whileHover={{ y: -4 }}
                    className={`w-full md:w-[45%] ${isLeft ? 'md:pr-4' : 'md:pl-4'}`}
                  >
                    <div className="rounded-3xl glass-panel glass-panel-hover p-6 sm:p-8">
                      <div className="flex items-center gap-3 mb-3 md:hidden">
                        <span className="px-2.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-xs font-bold text-[#D4AF37]">
                          {step.number}
                        </span>
                      </div>
                      <h3 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

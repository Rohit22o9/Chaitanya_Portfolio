import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const STATUS_MESSAGES = [
  'INITIALIZING AI STUDIO...',
  'CALIBRATING CINEMA OPTICS...',
  'LOADING CREATIVE ENGINE...',
  'READY TO ELEVATE.',
];

export function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1750; // 1.75s sleek studio preloader

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const statusIdx = Math.min(
    STATUS_MESSAGES.length - 1,
    Math.floor((progress / 100) * STATUS_MESSAGES.length)
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#040404] flex flex-col items-center justify-center overflow-hidden select-none"
        >
          {/* Ambient radial glow */}
          <div
            className="absolute w-[520px] h-[520px] rounded-full blur-[120px] opacity-40 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(212, 175, 55, 0.35) 0%, rgba(69, 45, 10, 0.25) 55%, transparent 75%)',
            }}
          />

          {/* 3D Rotating Interlocking Diamond Emblem */}
          <div className="relative w-28 h-28 flex items-center justify-center mb-8">
            <motion.div
              animate={{ rotateZ: [45, 225], rotateX: [0, 25, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-2 border-2 border-zinc-300/80 rounded-sm shadow-[0_0_20px_rgba(255,255,255,0.15)]"
            />
            <motion.div
              animate={{ rotateZ: [45, -135], rotateY: [0, 35, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-5 border border-[#D4AF37]/80 rounded-sm shadow-[0_0_20px_rgba(212, 175, 55,0.35)]"
            />
            <motion.div
              animate={{ scale: [0.85, 1.2, 0.85], rotate: 45 }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-5 h-5 bg-gradient-to-br from-white to-[#D4AF37] shadow-[0_0_30px_#D4AF37]"
            />
          </div>

          {/* Brand Wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <h1 className="font-[var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-[0.28em] text-white uppercase">
              ASCENDRA
            </h1>
            <p className="text-[11px] tracking-[0.42em] text-[#D4AF37] uppercase mt-2">
              AI STUDIO
            </p>
          </motion.div>

          {/* Progress Bar & Percentage Counter */}
          <div className="w-64 sm:w-80 relative z-10">
            <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-zinc-400 mb-2">
              <span>{STATUS_MESSAGES[statusIdx]}</span>
              <span className="text-[#D4AF37] font-bold">{progress}%</span>
            </div>
            <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-600 via-[#D4AF37] to-amber-300 shadow-[0_0_12px_#D4AF37]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

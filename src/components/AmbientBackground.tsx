import { motion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Top scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-600 via-[#D4AF37] to-amber-300 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Fixed ambient canvas */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Subtle architectural grid */}
        <div className="absolute inset-0 bg-grid-pattern opacity-60" />

        {/* Mouse-tracking spotlight (desktop) */}
        <div
          className="hidden md:block absolute w-[600px] h-[600px] rounded-full transition-transform duration-200 ease-out"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, rgba(180, 83, 9, 0.02) 45%, transparent 70%)',
            transform: `translate(${mousePos.x - 300}px, ${mousePos.y - 300}px)`,
          }}
        />

        {/* Lightweight static radial glow for mobile (zero GPU blur cost) */}
        <div
          className="md:hidden absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.14) 0%, transparent 55%)',
          }}
        />

        {/* Breathing champagne-gold glow top-center (desktop only) */}
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.35, 0.55, 0.35],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="hidden md:block absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[480px] rounded-full blur-[130px]"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 175, 55, 0.22) 0%, rgba(69, 45, 10, 0.35) 50%, transparent 80%)',
          }}
        />

        {/* Secondary deep amber glow bottom-right (desktop only) */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
          className="hidden md:block absolute bottom-[-180px] right-[-120px] w-[620px] h-[620px] rounded-full blur-[140px]"
          style={{
            background:
              'radial-gradient(circle, rgba(180, 83, 9, 0.2) 0%, rgba(45, 28, 8, 0.25) 60%, transparent 80%)',
          }}
        />
      </div>
    </>
  );
}

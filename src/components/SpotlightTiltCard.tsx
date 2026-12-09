import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ReactNode, useRef } from 'react';

interface SpotlightTiltCardProps {
  children: ReactNode;
  className?: string;
  tiltStrength?: number;
}

export function SpotlightTiltCard({
  children,
  className = '',
  tiltStrength = 7,
}: SpotlightTiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const rotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-tiltStrength, tiltStrength]), {
    stiffness: 240,
    damping: 24,
  });
  const rotateX = useSpring(useTransform(normY, [-0.5, 0.5], [tiltStrength, -tiltStrength]), {
    stiffness: 240,
    damping: 24,
  });

  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(212, 175, 55, 0.16), transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    normX.set(x / rect.width - 0.5);
    normY.set(y / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    normX.set(0);
    normY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      className={`group relative overflow-hidden ${className}`}
    >
      {/* Dynamic Cursor-Tracking Spotlight */}
      <motion.div
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
      />
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </motion.div>
  );
}

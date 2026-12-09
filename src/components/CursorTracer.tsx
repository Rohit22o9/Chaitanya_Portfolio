import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

interface ClickSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  size: number;
}

interface ClickRing {
  x: number;
  y: number;
  age: number;
  maxAge: number;
}

export function CursorTracer() {
  const [enabled, setEnabled] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'pointer' | 'watch'>('default');
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Instant luxury pointer
  const pointerX = useSpring(mouseX, { stiffness: 1400, damping: 55, mass: 0.12 });
  const pointerY = useSpring(mouseY, { stiffness: 1400, damping: 55, mass: 0.12 });

  // Soft trailing aura
  const auraX = useSpring(mouseX, { stiffness: 200, damping: 28, mass: 0.55 });
  const auraY = useSpring(mouseY, { stiffness: 200, damping: 28, mass: 0.55 });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const trailRef = useRef<TrailPoint[]>([]);
  const sparksRef = useRef<ClickSpark[]>([]);
  const ringsRef = useRef<ClickRing[]>([]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      mouseX.set(clientX);
      mouseY.set(clientY);
      setIsVisible(true);

      trailRef.current.push({ x: clientX, y: clientY, age: 0 });
      if (trailRef.current.length > 22) {
        trailRef.current.shift();
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="watch"]')) {
        setCursorMode('watch');
      } else if (target.closest('a, button, [role="button"], input, select, textarea')) {
        setCursorMode('pointer');
      } else {
        setCursorMode('default');
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsMouseDown(true);
      // Spawn expanding gold shockwave ring + 10 radial sparks on click
      ringsRef.current.push({ x: e.clientX, y: e.clientY, age: 0, maxAge: 26 });
      for (let i = 0; i < 10; i++) {
        const angle = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.4;
        const speed = 2.2 + Math.random() * 2.8;
        sparksRef.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          age: 0,
          maxAge: 22 + Math.random() * 10,
          size: 1.5 + Math.random() * 1.5,
        });
      }
    };
    const handleMouseUp = () => setIsMouseDown(false);
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY]);

  // Smooth glowing light-ribbon trail
  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let wasDirty = false;
    const render = () => {
      const pts = trailRef.current;
      const rings = ringsRef.current;
      const sparks = sparksRef.current;

      if (pts.length === 0 && rings.length === 0 && sparks.length === 0) {
        if (wasDirty) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          wasDirty = false;
        }
        rafId = requestAnimationFrame(render);
        return;
      }

      wasDirty = true;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = pts.length - 1; i >= 0; i--) {
        pts[i].age += 1;
        if (pts[i].age > 18) {
          pts.splice(i, 1);
        }
      }

      if (pts.length > 1) {
        for (let i = 1; i < pts.length; i++) {
          const p0 = pts[i - 1];
          const p1 = pts[i];
          const ratio = i / pts.length;
          const alpha = ratio * (1 - p1.age / 18) * 0.65;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(212, 175, 55, ${alpha})`;
          ctx.lineWidth = ratio * 2.2;
          ctx.lineCap = 'round';
          ctx.shadowColor = '#D4AF37';
          ctx.shadowBlur = 10;
          ctx.stroke();
        }
      }

      // Render expanding gold click rings
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.age += 1;
        if (r.age >= r.maxAge) {
          rings.splice(i, 1);
          continue;
        }
        const t = r.age / r.maxAge;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 8 + t * 34, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245, 196, 81, ${(1 - t) * 0.7})`;
        ctx.lineWidth = 1.5 * (1 - t);
        ctx.stroke();
      }

      // Render radial click sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.93;
        s.vy *= 0.93;
        s.age += 1;
        if (s.age >= s.maxAge) {
          sparks.splice(i, 1);
          continue;
        }
        const t = s.age / s.maxAge;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (1 - t * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(253, 230, 138, ${(1 - t) * 0.9})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Glowing Light-Ribbon Trail */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[60]" />

      {/* Soft Trailing Radial Aura / Watch Pill */}
      <motion.div
        style={{
          x: auraX,
          y: auraY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: cursorMode === 'watch' ? 1 : cursorMode === 'pointer' ? 1.15 : 0.9,
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="fixed top-0 left-0 pointer-events-none z-[61] flex items-center justify-center"
      >
        {cursorMode === 'watch' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-3.5 py-1.5 rounded-full bg-[#D4AF37]/90 backdrop-blur-md border border-white/30 shadow-[0_0_24px_rgba(212, 175, 55,0.6)] flex items-center gap-1.5"
          >
            <span className="w-0 h-0 border-y-[4px] border-y-transparent border-l-[7px] border-l-white ml-0.5" />
            <span className="text-[10px] font-bold tracking-[0.2em] text-white uppercase">
              WATCH
            </span>
          </motion.div>
        ) : (
          <div
            className="w-9 h-9 rounded-full blur-[6px]"
            style={{
              background:
                cursorMode === 'pointer'
                  ? 'radial-gradient(circle, rgba(212, 175, 55, 0.45) 0%, transparent 70%)'
                  : 'radial-gradient(circle, rgba(212, 175, 55, 0.22) 0%, transparent 70%)',
            }}
          />
        )}
      </motion.div>

      {/* Sleek Luxury Studio Pointer SVG (No boxy square) */}
      <motion.div
        style={{
          x: pointerX,
          y: pointerY,
        }}
        animate={{
          opacity: isVisible && cursorMode !== 'watch' ? 1 : 0,
          scale: isMouseDown ? 0.82 : cursorMode === 'pointer' ? 1.14 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 pointer-events-none z-[62] -translate-x-[2px] -translate-y-[2px]"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_2px_10px_rgba(212, 175, 55,0.55)]"
        >
          <path
            d="M3.5 2.5L19.5 10.2L12.2 12.6L9.8 19.8L3.5 2.5Z"
            fill="url(#ascendraCursorGrad)"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient
              id="ascendraCursorGrad"
              x1="3.5"
              y1="2.5"
              x2="19.5"
              y2="19.8"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#D4AF37" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
    </>
  );
}

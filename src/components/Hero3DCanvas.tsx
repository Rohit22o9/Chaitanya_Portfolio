import { MotionValue } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Hero3DCanvasProps {
  scrollProgress?: MotionValue<number>;
}

export function Hero3DCanvas({ scrollProgress }: Hero3DCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // 3D Mouse parallax + Scroll lerp inertia (Apple/jscoeiotclub style)
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let smoothScroll = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 1.4;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 1.4;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Create 3D Octahedron / Ascendra Diamond vertices & edges
    const createOctahedron = (scale: number): { verts: Vec3[]; edges: [number, number][] } => ({
      verts: [
        { x: 0, y: -scale, z: 0 },
        { x: scale * 0.85, y: 0, z: 0 },
        { x: 0, y: 0, z: scale * 0.85 },
        { x: -scale * 0.85, y: 0, z: 0 },
        { x: 0, y: 0, z: -scale * 0.85 },
        { x: 0, y: scale, z: 0 },
      ],
      edges: [
        [0, 1], [0, 2], [0, 3], [0, 4],
        [5, 1], [5, 2], [5, 3], [5, 4],
        [1, 2], [2, 3], [3, 4], [4, 1],
      ],
    });

    const outerDiamond = createOctahedron(185);
    const innerDiamond = createOctahedron(110);

    // 3D Tunnel / Starfield Particles (fewer on mobile for 60fps scroll)
    const particleCount = window.innerWidth < 768 ? 45 : 110;
    const particles: Vec3[] = Array.from({ length: particleCount }, () => {
      const radius = 140 + Math.random() * 320;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      return {
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
      };
    });

    const rotateY = (v: Vec3, angle: number): Vec3 => ({
      x: v.x * Math.cos(angle) - v.z * Math.sin(angle),
      y: v.y,
      z: v.x * Math.sin(angle) + v.z * Math.cos(angle),
    });

    const rotateX = (v: Vec3, angle: number): Vec3 => ({
      x: v.x,
      y: v.y * Math.cos(angle) - v.z * Math.sin(angle),
      z: v.y * Math.sin(angle) + v.z * Math.cos(angle),
    });

    const project = (v: Vec3, cx: number, cy: number, zoomBoost: number) => {
      const fov = 560;
      const dist = fov + v.z - zoomBoost;
      const scale = dist > 30 ? fov / dist : 0;
      return {
        x: cx + v.x * scale,
        y: cy + v.y * scale,
        scale,
        z: v.z,
      };
    };

    let time = 0;
    let rafId = 0;
    let isInView = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const render = () => {
      if (!isInView) {
        rafId = requestAnimationFrame(render);
        return;
      }
      time += 0.0055;
      currentMouseX += (targetMouseX - currentMouseX) * 0.06;
      currentMouseY += (targetMouseY - currentMouseY) * 0.06;

      const targetScroll = scrollProgress ? scrollProgress.get() : 0;
      // Smooth Apple-grade scroll inertia (LERP_FACTOR = 0.12)
      smoothScroll += (targetScroll - smoothScroll) * 0.12;

      ctx.clearRect(0, 0, width, height);

      // Center shifts smoothly as you scroll into Act 2/3
      const cx = width >= 1024 ? width * (0.52 - smoothScroll * 0.02) : width * 0.5;
      const cy = height * 0.5;

      // Scroll-driven 3D rotation & zoom tunnel
      const rotY = time + currentMouseX * 0.8 + smoothScroll * Math.PI * 1.8;
      const rotX = Math.sin(time * 0.7) * 0.22 + currentMouseY * 0.6 + smoothScroll * 0.85;
      const zoomBoost = smoothScroll * 270;

      // Project & draw 3D particles + constellation links
      const projectedParticles = particles.map((p, idx) => {
        const speed = idx % 2 === 0 ? 1 : -0.7;
        let v = rotateY(p, time * 0.45 * speed + currentMouseX * 0.6 + smoothScroll * 1.4);
        v = rotateX(v, rotX * 0.6);
        return project(v, cx, cy, zoomBoost * 0.7);
      });

      for (let i = 0; i < projectedParticles.length; i++) {
        const a = projectedParticles[i];
        if (a.scale <= 0) continue;

        const alpha = Math.min(0.9, Math.max(0.1, a.scale * 0.55));
        ctx.beginPath();
        ctx.arc(a.x, a.y, Math.max(1, a.scale * 1.8), 0, Math.PI * 2);
        ctx.fillStyle =
          i % 4 === 0 ? `rgba(255, 255, 255, ${alpha})` : `rgba(212, 175, 55, ${alpha})`;
        ctx.fill();

        for (let j = i + 1; j < projectedParticles.length; j++) {
          const b = projectedParticles[j];
          if (b.scale <= 0) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < 85) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(212, 175, 55, ${(1 - d / 85) * 0.15})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // Draw Outer 3D Diamond Wireframe (Metallic Platinum)
      const projOuter = outerDiamond.verts.map((v) =>
        project(rotateX(rotateY(v, rotY), rotX), cx, cy, zoomBoost)
      );
      ctx.lineWidth = 1.2;
      outerDiamond.edges.forEach(([i, j]) => {
        const a = projOuter[i];
        const b = projOuter[j];
        if (a.scale <= 0 || b.scale <= 0) return;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(226, 232, 240, ${0.18 + smoothScroll * 0.22})`;
        ctx.stroke();
      });

      // Draw Inner Counter-Rotating 3D Diamond (Electric Blue)
      const projInner = innerDiamond.verts.map((v) =>
        project(rotateX(rotateY(v, -rotY * 1.45), -rotX * 0.8), cx, cy, zoomBoost * 0.9)
      );
      ctx.lineWidth = 1.4;
      innerDiamond.edges.forEach(([i, j]) => {
        const a = projInner[i];
        const b = projInner[j];
        if (a.scale <= 0 || b.scale <= 0) return;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(212, 175, 55, ${0.35 + smoothScroll * 0.35})`;
        ctx.stroke();
      });

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [scrollProgress]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-90"
    />
  );
}

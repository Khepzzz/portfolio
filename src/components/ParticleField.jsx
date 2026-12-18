import { useEffect, useRef } from 'react';

/**
 * Lightweight interactive particle network without expensive Canvas shadowBlur.
 * Automatically pauses when scrolled out of view, when tab is hidden, or when paused prop is true.
 */
export default function ParticleField({ paused = false }) {
  const canvasRef = useRef(null);
  const pausedRef = useRef(paused);
  const resumeRef = useRef(null);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let inView = true;
    let rafId = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    const palette = ['139, 92, 246', '56, 189, 248', '167, 139, 250', '34, 211, 238'];

    const createParticles = () => {
      const count = width < 768 ? 24 : 52;
      return Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        r: Math.random() * 1.8 + 1.1,
        rgb: palette[Math.floor(Math.random() * palette.length)],
        alpha: Math.random() * 0.45 + 0.35,
      }));
    };

    let particles = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles();
    };

    resize();

    const maxDist = 128;
    const maxDistSq = maxDist * maxDist;

    const draw = () => {
      if (!inView || document.hidden || pausedRef.current) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dSq = dx * dx + dy * dy;
          if (dSq > 1 && dSq < 13000) {
            const force = (13000 - dSq) / 13000;
            p.vx += (dx / Math.sqrt(dSq)) * force * 0.08;
            p.vy += (dy / Math.sqrt(dSq)) * force * 0.08;
          }
        }

        // Gentle velocity damping
        p.vx *= 0.992;
        p.vy *= 0.992;
        if (Math.abs(p.vx) < 0.12) p.vx += (Math.random() - 0.5) * 0.04;
        if (Math.abs(p.vy) < 0.12) p.vy += (Math.random() - 0.5) * 0.04;

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) {
          p.x = 0;
          p.vx *= -1;
        } else if (p.x > width) {
          p.x = width;
          p.vx *= -1;
        }

        if (p.y < 0) {
          p.y = 0;
          p.vy *= -1;
        } else if (p.y > height) {
          p.y = height;
          p.vy *= -1;
        }

        // Soft outer halo (cheap circle, no shadowBlur)
        ctx.fillStyle = `rgba(${p.rgb}, ${p.alpha * 0.25})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.6, 0, Math.PI * 2);
        ctx.fill();

        // Crisp core
        ctx.fillStyle = `rgba(${p.rgb}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Connection lines
      if (width >= 640) {
        ctx.lineWidth = 0.75;
        for (let i = 0; i < particles.length; i += 1) {
          const p1 = particles[i];
          for (let j = i + 1; j < particles.length; j += 1) {
            const p2 = particles[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < maxDistSq) {
              const opacity = (1 - distSq / maxDistSq) * 0.34;
              ctx.strokeStyle = `rgba(139, 92, 246, ${opacity.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    const ensureRunning = () => {
      if (!rafId && inView && !document.hidden && !pausedRef.current) {
        rafId = requestAnimationFrame(draw);
      }
    };
    resumeRef.current = ensureRunning;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        ensureRunning();
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onMouseLeave = () => {
      pointer.active = false;
    };

    const onVisibility = () => ensureRunning();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('visibilitychange', onVisibility);

    ensureRunning();

    return () => {
      resumeRef.current = null;
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!paused && resumeRef.current) {
      resumeRef.current();
    }
  }, [paused]);

  return <canvas ref={canvasRef} className="hero-particles" aria-hidden="true" />;
}

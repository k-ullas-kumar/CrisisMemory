import { useEffect, useRef, useCallback } from 'react';
import { useApp } from '../context/AppContext';

export default function InteractiveBackground() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const particlesRef = useRef([]);
  const animFrameRef = useRef(null);
  const { theme } = useApp();

  const initParticles = useCallback((w, h) => {
    const count = Math.min(Math.floor((w * h) / 12000), 120);
    const particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        baseX: Math.random() * w,
        baseY: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 1,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.01 + Math.random() * 0.02,
      });
    }
    return particles;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      if (particlesRef.current.length === 0 || Math.abs(particlesRef.current.length - Math.min(Math.floor((w * h) / 12000), 120)) > 20) {
        particlesRef.current = initParticles(w, h);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouse = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const handleLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };
    window.addEventListener('mousemove', handleMouse);
    window.addEventListener('mouseleave', handleLeave);

    const isDark = () => document.documentElement.getAttribute('data-theme') !== 'light';

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const mouse = mouseRef.current;
      const dark = isDark();
      const particles = particlesRef.current;
      const mouseRadius = 180;
      const connectDist = 140;

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Idle drift
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += p.pulseSpeed;

        // Bounce off edges softly
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        p.x = Math.max(0, Math.min(w, p.x));
        p.y = Math.max(0, Math.min(h, p.y));

        // Mouse repulsion/attraction
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouseRadius) {
          const force = (mouseRadius - dist) / mouseRadius;
          // Push away slightly, then pull gently
          const angle = Math.atan2(dy, dx);
          p.x -= Math.cos(angle) * force * 2;
          p.y -= Math.sin(angle) * force * 2;
        }

        // Pulsing radius
        const r = p.radius + Math.sin(p.pulse) * 0.5;

        // Draw particle with glow
        const alpha = dark ? 0.5 + Math.sin(p.pulse) * 0.2 : 0.3 + Math.sin(p.pulse) * 0.15;
        const colors = dark
          ? [`rgba(99,102,241,${alpha})`, `rgba(139,92,246,${alpha})`, `rgba(6,182,212,${alpha})`, `rgba(236,72,153,${alpha})`]
          : [`rgba(99,102,241,${alpha * 0.7})`, `rgba(139,92,246,${alpha * 0.7})`, `rgba(6,182,212,${alpha * 0.7})`, `rgba(236,72,153,${alpha * 0.7})`];
        const color = colors[i % colors.length];

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        // Glow near mouse
        if (dist < mouseRadius) {
          const glowAlpha = (1 - dist / mouseRadius) * (dark ? 0.6 : 0.3);
          ctx.beginPath();
          ctx.arc(p.x, p.y, r + 3, 0, Math.PI * 2);
          ctx.fillStyle = dark ? `rgba(99,102,241,${glowAlpha})` : `rgba(139,92,246,${glowAlpha})`;
          ctx.fill();
        }

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const ddx = p.x - p2.x;
          const ddy = p.y - p2.y;
          const d = Math.sqrt(ddx * ddx + ddy * ddy);

          if (d < connectDist) {
            const lineAlpha = (1 - d / connectDist) * (dark ? 0.12 : 0.06);

            // Brighter lines near cursor
            const midX = (p.x + p2.x) / 2;
            const midY = (p.y + p2.y) / 2;
            const mouseDist = Math.sqrt((mouse.x - midX) ** 2 + (mouse.y - midY) ** 2);
            const boost = mouseDist < mouseRadius ? (1 - mouseDist / mouseRadius) * (dark ? 0.25 : 0.12) : 0;

            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = dark
              ? `rgba(99,102,241,${lineAlpha + boost})`
              : `rgba(139,92,246,${lineAlpha + boost})`;
            ctx.lineWidth = 0.6 + boost * 2;
            ctx.stroke();
          }
        }
      }

      // Draw mouse glow ring
      if (mouse.x > 0 && mouse.y > 0) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 120);
        if (dark) {
          grad.addColorStop(0, 'rgba(99,102,241,0.06)');
          grad.addColorStop(0.5, 'rgba(139,92,246,0.03)');
          grad.addColorStop(1, 'transparent');
        } else {
          grad.addColorStop(0, 'rgba(99,102,241,0.04)');
          grad.addColorStop(0.5, 'rgba(139,92,246,0.02)');
          grad.addColorStop(1, 'transparent');
        }
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 120, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('mouseleave', handleLeave);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 1 }}
    />
  );
}

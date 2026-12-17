import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);
  const posRef = useRef({ x: -100, y: -100 });
  const ringPosRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Don't show on touch devices
    if ('ontouchstart' in window) return;

    document.body.style.cursor = 'none';
    document.querySelectorAll('a, button, [role="button"], input, select, textarea, [class*="cursor-pointer"]').forEach(el => {
      el.style.cursor = 'none';
    });

    const observer = new MutationObserver(() => {
      document.querySelectorAll('a, button, [role="button"], input, select, textarea, [class*="cursor-pointer"]').forEach(el => {
        el.style.cursor = 'none';
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    const onMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    const onOver = (e) => {
      const target = e.target.closest('a, button, [role="button"], input, select, textarea, [class*="cursor-pointer"]');
      setHovering(!!target);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('mouseover', onOver);

    let frame;
    const animate = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      const glow = glowRef.current;
      if (!dot || !ring || !glow) { frame = requestAnimationFrame(animate); return; }

      const { x, y } = posRef.current;

      // Dot follows instantly
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;

      // Ring follows with lag (smooth trailing)
      ringPosRef.current.x += (x - ringPosRef.current.x) * 0.15;
      ringPosRef.current.y += (y - ringPosRef.current.y) * 0.15;
      ring.style.transform = `translate(${ringPosRef.current.x}px, ${ringPosRef.current.y}px) translate(-50%, -50%)`;

      // Glow follows with more lag
      glow.style.transform = `translate(${ringPosRef.current.x}px, ${ringPosRef.current.y}px) translate(-50%, -50%)`;

      frame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.body.style.cursor = '';
    };
  }, []);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && 'ontouchstart' in window) return null;

  return (
    <>
      {/* Outer glow */}
      <div ref={glowRef} className="custom-cursor-glow" style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: hovering ? '60px' : '50px',
        height: hovering ? '60px' : '50px',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 99997,
        background: 'radial-gradient(circle, rgba(99,102,241,0.12), rgba(139,92,246,0.06), transparent 70%)',
        transition: 'width 0.3s, height 0.3s',
      }} />

      {/* Ring */}
      <div ref={ringRef} style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: hovering ? '44px' : clicking ? '28px' : '36px',
        height: hovering ? '44px' : clicking ? '28px' : '36px',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 99998,
        border: `2px solid ${hovering ? 'rgba(236,72,153,0.5)' : 'rgba(99,102,241,0.35)'}`,
        boxShadow: hovering
          ? '0 0 15px rgba(236,72,153,0.3), 0 0 30px rgba(236,72,153,0.1), inset 0 0 10px rgba(236,72,153,0.05)'
          : '0 0 10px rgba(99,102,241,0.2), 0 0 20px rgba(99,102,241,0.08), inset 0 0 8px rgba(99,102,241,0.03)',
        transition: 'width 0.25s cubic-bezier(0.4,0,0.2,1), height 0.25s cubic-bezier(0.4,0,0.2,1), border-color 0.3s, box-shadow 0.3s',
        backdropFilter: 'blur(1px)',
      }} />

      {/* Dot center */}
      <div ref={dotRef} style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: clicking ? '10px' : '6px',
        height: clicking ? '10px' : '6px',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 99999,
        background: hovering
          ? 'linear-gradient(135deg, #ec4899, #f472b6)'
          : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        boxShadow: hovering
          ? '0 0 8px rgba(236,72,153,0.6), 0 0 16px rgba(236,72,153,0.3)'
          : '0 0 6px rgba(99,102,241,0.5), 0 0 12px rgba(99,102,241,0.25)',
        transition: 'width 0.15s, height 0.15s, background 0.3s, box-shadow 0.3s',
      }} />
    </>
  );
}

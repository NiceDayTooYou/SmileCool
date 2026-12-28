import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

export default function Hyperspace() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme ? resolvedTheme === 'dark' : typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    let w = 0, h = 0, raf = 0;
    const stars = Array.from({ length: 260 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() }));
    const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    resize(); window.addEventListener('resize', resize);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frame = () => {
      ctx.fillStyle = dark ? '#000' : '#fff'; ctx.fillRect(0, 0, w, h);
      for (const s of stars) {
        const pz = s.z; if (!reduced) s.z -= 0.008;
        if (s.z <= 0.05) { s.x = Math.random() * 2 - 1; s.y = Math.random() * 2 - 1; s.z = 1; continue; }
        const x = w / 2 + (s.x / s.z) * w * 0.35, y = h / 2 + (s.y / s.z) * h * 0.35;
        const px = w / 2 + (s.x / pz) * w * 0.35, py = h / 2 + (s.y / pz) * h * 0.35;
        ctx.strokeStyle = dark ? `rgba(34,255,136,${Math.min(1, 1 - s.z)})` : `rgba(0,0,0,${Math.min(1, (1 - s.z) * 1.5)})`; ctx.lineWidth = dark ? 1.6 : 1.9;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke();
      }
      if (!reduced) raf = requestAnimationFrame(frame);
    };
    frame();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, [dark]);
  return <canvas ref={ref} style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', background: dark ? '#000' : '#fff' }} />;
}

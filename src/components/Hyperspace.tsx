import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

export default function Hyperspace(): JSX.Element {
	const ref = useRef<HTMLCanvasElement>(null);
	const { resolvedTheme } = useTheme();
	const dark = resolvedTheme
		? resolvedTheme === 'dark'
		: typeof document !== 'undefined' && document.documentElement.classList.contains('dark');

	useEffect(() => {
		const canvas = ref.current;
		if (!canvas) return;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		let w = 0;
		let h = 0;
		let raf = 0;
		const stars = Array.from({ length: 170 }, () => ({
			x: Math.random() * 2 - 1,
			y: Math.random() * 2 - 1,
			z: Math.random(),
		}));

		const resize = (): void => {
			w = canvas.width = window.innerWidth;
			h = canvas.height = window.innerHeight;
		};
		resize();
		window.addEventListener('resize', resize);

		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		const frame = (): void => {
			ctx.fillStyle = dark ? '#0b0f14' : '#f7f9fc';
			ctx.fillRect(0, 0, w, h);

			const cx = w / 2;
			const cy = h / 2;
			const maxR = Math.hypot(cx, cy);

			for (const s of stars) {
				const pz = s.z;
				if (!reduced) s.z -= 0.006;
				if (s.z <= 0.05) {
					s.x = Math.random() * 2 - 1;
					s.y = Math.random() * 2 - 1;
					s.z = 1;
					continue;
				}

				const x = cx + (s.x / s.z) * w * 0.35;
				const y = cy + (s.y / s.z) * h * 0.35;
				const px = cx + (s.x / pz) * w * 0.35;
				const py = cy + (s.y / pz) * h * 0.35;

				const dist = Math.hypot(x - cx, y - cy) / maxR;
				const centerFade = Math.min(1, Math.max(0.08, (dist - 0.08) / 0.38));
				const alpha = Math.min(0.38, (1 - s.z) * 0.62) * centerFade;

				ctx.strokeStyle = dark
					? `rgba(148, 176, 214, ${alpha})`
					: `rgba(100, 116, 139, ${alpha})`;
				ctx.lineWidth = dark ? 1.15 : 1.25;
				ctx.beginPath();
				ctx.moveTo(px, py);
				ctx.lineTo(x, y);
				ctx.stroke();
			}

			if (!reduced) raf = requestAnimationFrame(frame);
		};

		frame();

		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener('resize', resize);
		};
	}, [dark]);

	return (
		<canvas
			aria-hidden="true"
			ref={ref}
			style={{
				position: 'fixed',
				inset: 0,
				zIndex: 0,
				pointerEvents: 'none',
				background: dark ? '#0b0f14' : '#f7f9fc',
			}}
		/>
	);
}

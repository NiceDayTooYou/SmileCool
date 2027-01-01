import { useEffect, useRef } from 'react';

const HELLO_PATH =
	'M78 168 C70 168 62 150 64 118 C66 78 78 42 98 38 C118 34 128 62 124 108 C120 150 112 176 128 176 C146 176 154 150 168 132 C180 116 198 112 210 124 C222 136 216 158 198 166 C176 176 156 160 160 140 C164 122 184 118 196 130 C214 148 236 176 258 176 C276 176 286 150 292 112 C300 62 312 36 332 36 C352 36 360 70 354 118 C348 158 340 178 358 178 C376 178 386 148 394 112 C404 62 416 36 436 36 C456 36 464 72 458 120 C452 160 446 178 466 178 C488 178 508 156 522 138 C538 118 560 112 578 126 C598 142 596 170 574 182 C548 196 518 180 516 154 C514 130 536 118 556 128 C572 136 578 156 566 170';

export function HelloMark(): JSX.Element {
	const pathRef = useRef<SVGPathElement>(null);

	useEffect(() => {
		const path = pathRef.current;
		if (!path) return;

		const length = path.getTotalLength();
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		path.style.strokeDasharray = `${length}`;
		if (reduced) {
			path.style.strokeDashoffset = '0';
			path.style.transition = 'none';
			return;
		}

		path.style.strokeDashoffset = `${length}`;
		path.getBoundingClientRect();
		path.style.transition = 'stroke-dashoffset 2.4s cubic-bezier(0.45, 0.05, 0.25, 1)';
		path.style.strokeDashoffset = '0';
	}, []);

	return (
		<svg
			aria-label="hello"
			className="hello-mark mx-auto block w-[min(86vw,28rem)] sm:w-[32rem] md:w-[36rem]"
			fill="none"
			role="img"
			viewBox="0 0 640 230">
			<defs>
				<linearGradient id="hello-stroke-light" x1="0%" x2="100%" y1="0%" y2="0%">
					<stop offset="0%" stopColor="#0f172a" />
					<stop offset="48%" stopColor="#1d4ed8" />
					<stop offset="100%" stopColor="#047857" />
				</linearGradient>
				<linearGradient id="hello-stroke-dark" x1="0%" x2="100%" y1="0%" y2="0%">
					<stop offset="0%" stopColor="#f8fafc" />
					<stop offset="46%" stopColor="#7dd3fc" />
					<stop offset="100%" stopColor="#6ee7b7" />
				</linearGradient>
				<filter id="hello-glow" x="-20%" y="-30%" width="140%" height="160%">
					<feGaussianBlur in="SourceGraphic" stdDeviation="2.4" result="blur" />
					<feMerge>
						<feMergeNode in="blur" />
						<feMergeNode in="SourceGraphic" />
					</feMerge>
				</filter>
			</defs>
			<path
				ref={pathRef}
				className="hello-mark-stroke"
				d={HELLO_PATH}
				filter="url(#hello-glow)"
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth="11"
			/>
		</svg>
	);
}

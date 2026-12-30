import { Camera, Color, Geometry, Mesh, Program, Renderer } from 'ogl-typescript';
import { log } from 'next-axiom';
import { useTheme } from 'next-themes';
import { useEffect, useRef } from 'react';

import VertexShader from './vertex.glsl';
import FragmentShader from './fragment.glsl';

export function Standard(): JSX.Element {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const { resolvedTheme } = useTheme();
	const dark = resolvedTheme === 'dark';

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		let animationId = 1;
		let disposed = false;

		const renderer = new Renderer({
			depth: false,
			dpr: 2,
			alpha: true,
		});

		const gl = renderer.gl;
		gl.canvas.style.display = 'block';
		gl.canvas.style.width = '100%';
		gl.canvas.style.height = '100%';
		gl.canvas.style.pointerEvents = 'none';

		const camera = new Camera(gl, {
			fov: 15,
		});
		camera.position.z = 15;

		function handleResize(): void {
			renderer.setSize(window.innerWidth, window.innerHeight);
			camera.perspective({
				aspect: gl.canvas.width / gl.canvas.height,
			});
		}

		try {
			container.appendChild(gl.canvas);
			gl.clearColor(0, 0, 0, 0);
			window.addEventListener('resize', handleResize, false);
			handleResize();
		} catch (error) {
			console.error(error);
			log.error('Failed to initialize canvas', error);
		}

		const numParticles = 72;
		const position = new Float32Array(numParticles * 3);
		const random = new Float32Array(numParticles * 4);

		for (let i = 0; i < numParticles; i++) {
			position.set([Math.random(), Math.random(), Math.random()], i * 3);
			random.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
		}

		const geometry = new Geometry(gl, {
			position: {
				size: 3,
				data: position,
			},
			random: {
				size: 4,
				data: random,
			},
		});

		const program = new Program(gl, {
			vertex: VertexShader,
			fragment: FragmentShader,
			uniforms: {
				uTime: {
					value: 0,
				},
				uColorA: {
					value: new Color(dark ? '#5aa8ff' : '#3b82c4'),
				},
				uColorB: {
					value: new Color(dark ? '#94a3b8' : '#64748b'),
				},
				uOpacity: {
					value: dark ? 0.42 : 0.38,
				},
			},
			transparent: true,
			depthTest: false,
		});

		const particles = new Mesh(gl, {
			mode: gl.POINTS,
			geometry,
			program,
		});

		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		function update(t: number): void {
			if (disposed) return;
			animationId = requestAnimationFrame(update);

			if (!reduced) particles.rotation.z += 0.002;
			program.uniforms.uTime.value = reduced ? 0 : t * 0.00025;

			renderer.render({
				scene: particles,
				camera: camera,
			});
		}
		animationId = requestAnimationFrame(update);

		return () => {
			disposed = true;
			cancelAnimationFrame(animationId);
			window.removeEventListener('resize', handleResize, false);
			if (gl.canvas.parentNode === container) container.removeChild(gl.canvas);
		};
	}, [dark]);

	return (
		<div
			aria-hidden="true"
			className="pointer-events-none fixed inset-0 z-0"
			ref={containerRef}
			style={{
				maskImage:
					'radial-gradient(ellipse 58% 48% at 50% 46%, transparent 0%, transparent 22%, rgba(0,0,0,0.35) 42%, black 68%)',
				WebkitMaskImage:
					'radial-gradient(ellipse 58% 48% at 50% 46%, transparent 0%, transparent 22%, rgba(0,0,0,0.35) 42%, black 68%)',
			}}
		/>
	);
}

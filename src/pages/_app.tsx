import splitbee from '@splitbee/web';
import NProgress from 'nprogress';
import { AppProps } from 'next/app';
import { ThemeProvider } from 'next-themes';
import { useEffectOnce, useEvent } from 'react-use';
import { useRouter } from 'next/router';

import 'inter-ui/inter.css';
import 'nprogress/nprogress.css';
import 'windi.css';
import '../styles/hyperspace.css';

import { colors, useClick } from '~/lib';
import { Theme } from '~/types';
import Hyperspace from '../components/Hyperspace';

NProgress.configure({
	easing: 'ease',
	minimum: 0.3,
	showSpinner: false,
	speed: 800,
});

export default function App({ Component, pageProps }: AppProps) {
	const router = useRouter();
	const [play] = useClick();

	useEvent('mousedown', () => play());
	useEvent('mouseup', () => play());

	useEffectOnce(() => {
		splitbee.init();

		router.events.on('routeChangeStart', () => NProgress.start());
		router.events.on('routeChangeComplete', () => NProgress.done());
		router.events.on('routeChangeError', () => NProgress.done());
	});

	return (
		<>
			<ThemeProvider
				attribute="class"
				defaultTheme={Theme.SYSTEM}
				value={{ [Theme.LIGHT]: Theme.LIGHT, [Theme.DARK]: Theme.DARK }}
			>
				<Hyperspace />
				{/* Liquid Glass lens refraction (native SVG, React 17-safe) */}
				<svg aria-hidden="true" style={{ position: 'absolute', width: 0, height: 0 }}>
					<defs>
						<filter id="liquid-glass" x="-20%" y="-20%" width="140%" height="140%">
							<feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves={2} seed={7} result="n" />
							<feDisplacementMap in="SourceGraphic" in2="n" scale={10} xChannelSelector="R" yChannelSelector="G" />
						</filter>
					</defs>
				</svg>
				<Component {...pageProps} />
			</ThemeProvider>

			<style jsx global>{`
				#nprogress .bar {
					background: ${colors.nprogress};
				}
				#nprogress .peg {
					box-shadow: 0 0 10px ${colors.nprogress}, 0 0 5px ${colors.nprogress};
				}
			`}</style>
		</>
	);
}

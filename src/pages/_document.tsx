import clsx from 'clsx';
import { Head, Html, Main, NextScript } from 'next/document';

export default function Document(): JSX.Element {
	return (
		<Html lang="zh-CN">
			<Head>
				<link rel="icon" type="image/png" href="/favicon.png" /> 				
				<meta name="theme-color" content="#000000" />
			</Head>
			<body
				className={clsx(
					'antialiased',
					'bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 from-20% dark:via-slate-900 dark:to-slate-950 to-80%',
					'font-inter text-slate-600 dark:text-slate-300',
					'selection:bg-gray-900 selection:dark:bg-white selection:text-white selection:dark:text-primary-500',
				)}>
				<Main />
				<NextScript />
			</body>
		</Html>
	);
}

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Home, PenLine } from 'lucide-react';

import { usePersistantState } from '~/lib';
import { springSnappy, springSoft } from '~/lib/motion';
import { EventType, NavigationItemType } from '~/types';
import { Layout } from '~/layouts';

import type { EventProps } from '~/components/Event.component';
import type { NavigationItem } from '~/types';
import type { LucideProps } from 'lucide-react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';

type LucideIcon = ForwardRefExoticComponent<LucideProps & RefAttributes<SVGSVGElement>>;

const Event = dynamic<EventProps>(
	() => import('~/components/Event.component').then(({ Event }) => Event),
	{
		ssr: false,
	},
);

type HomeAction = NavigationItem & {
	icon: LucideIcon;
	primary?: boolean;
};

const ACTIONS: Array<HomeAction> = [
	{
		type: NavigationItemType.LINK,
		href: 'https://two.199681.xyz',
		icon: Home,
		text: '主页',
	},
	{
		type: NavigationItemType.LINK,
		href: 'https://199681.xyz',
		icon: BookOpen,
		text: '博客',
		primary: true,
	},
	{
		type: NavigationItemType.LINK,
		external: true,
		href: 'https://web.199681.xyz',
		icon: PenLine,
		text: '写作',
	},
];

export default function HomePage(): JSX.Element {
	const today = new Date();
	const birthday = new Date('1997-08-09');
	const isBirthday =
		today.getDate() === birthday.getDate() && today.getMonth() === birthday.getMonth();

	const { animations } = usePersistantState().get();
	const prefersReducedMotion = useReducedMotion();
	const motionOn = animations !== false && prefersReducedMotion !== true;

	return (
		<Layout.Default>
			{isBirthday && <Event event={EventType.BIRTHDAY} />}
			<div className="relative min-h-screen flex items-center justify-center py-12">
				<div aria-hidden="true" className="hero-glow" />
				<motion.div
					className="relative z-10 max-w-md sm:max-w-lg md:sm:max-w-2xl lg:sm:max-w-3xl w-full space-y-8 text-center">
					<motion.h1
						animate={motionOn ? { y: 0 } : undefined}
						className="text-gray-500 dark:text-white text-5xl sm:text-6xl md:text-6xl lg:text-8xl tracking-tight font-extrabold"
						initial={motionOn ? { y: 10 } : false}
						transition={{ ...springSoft, delay: 0.02 }}>
						Hello <span className="inline-block origin-70 hover:(animate-wave)">😶</span>{' '}
						I&apos;m
						<span className="mt-5 sm:mt-6 block">
							<span className="hero-name inline-flex items-center justify-center px-4 sm:px-6 py-1.5 sm:py-2 rounded-2xl bg-primary-500/10 dark:bg-primary-400/15 ring-1 ring-primary-400/20 dark:ring-primary-300/20 tracking-tight">
								Li Yong
							</span>
						</span>
					</motion.h1>

					<motion.p
						animate={motionOn ? { y: 0 } : undefined}
						className="home-quote max-w-[18.5rem] sm:max-w-2xl md:max-w-3xl mt-5 md:mt-8 mx-auto text-base sm:text-lg md:text-xl leading-8 sm:leading-9"
						initial={motionOn ? { y: 10 } : false}
						transition={{ ...springSoft, delay: 0.1 }}>
						昨天是段历史，明天是个谜团，
						<br className="sm:hidden" />
						而今天是<span className="whitespace-nowrap">天赐的礼物</span>，
						<br className="sm:hidden" />
						要像<span className="whitespace-nowrap">珍惜礼物</span>那样珍惜今天
					</motion.p>

					<motion.div
						animate={motionOn ? { y: 0 } : undefined}
						className="flex flex-col sm:flex-row items-center justify-center sm:space-x-4 space-y-3 sm:space-y-0 w-full mt-8 sm:mt-5"
						initial={motionOn ? { y: 10 } : false}
						transition={{ ...springSoft, delay: 0.18 }}>
						{ACTIONS.map((action) => {
							if (action.type !== NavigationItemType.LINK) return null;

							const Icon = action.icon;
							const external = action.external ?? false;

							return (
								<Link href={action.href} key={action.text} passHref>
									<motion.a
										className={
											action.primary
												? 'inline-flex items-center justify-center w-full sm:w-auto px-8 py-2.5 rounded-xl font-medium text-white bg-primary-500 hover:bg-primary-400 shadow-lg shadow-primary-500/20 cursor-pointer default-focus'
												: 'inline-flex items-center justify-center w-full sm:w-auto px-8 py-2.5 rounded-xl font-medium text-slate-600 dark:text-slate-200 bg-white/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 backdrop-filter backdrop-blur-sm hover:bg-white dark:hover:bg-white/10 cursor-pointer default-focus'
										}
										href={action.href}
										rel="noopener noreferrer"
										target={external ? '_blank' : undefined}
										transition={springSnappy}
										whileHover={motionOn ? { scale: 1.045, y: -1 } : undefined}
										whileTap={motionOn ? { scale: 0.96 } : undefined}>
										<Icon
											aria-hidden="true"
											className="mr-2.5 h-4 w-4"
											strokeWidth={1.75}
										/>
										<span>{action.text}</span>
									</motion.a>
								</Link>
							);
						})}
					</motion.div>
				</motion.div>
			</div>
		</Layout.Default>
	);
}

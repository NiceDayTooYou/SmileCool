import clsx from 'clsx';
import { motion, useReducedMotion } from 'framer-motion';
import { forwardRef } from 'react';

import { springSnappy } from '~/lib/motion';
import { usePersistantState } from '~/lib';

import type { ButtonHTMLAttributes } from 'react';

type IconProps = Omit<
	ButtonHTMLAttributes<HTMLButtonElement>,
	'onAnimationStart' | 'onAnimationEnd' | 'onDrag' | 'onDragStart' | 'onDragEnd' | 'style'
>;

export const Icon = forwardRef<HTMLButtonElement, IconProps>(function Icon(
	{ children, className, onClick, ...rest },
	ref,
) {
	const { animations } = usePersistantState().get();
	const prefersReducedMotion = useReducedMotion();
	const motionOn = Boolean(animations) && prefersReducedMotion !== true;

	return (
		<motion.button
			ref={ref}
			className={clsx(
				'group',
				'relative inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 py-2 bg-white/70 hover:(bg-white text-slate-700) dark:(bg-white/5 hover:bg-white/10 hover:text-white) text-slate-500 dark:text-slate-300 rounded-xl text-sm font-medium default-focus border border-slate-200/70 dark:border-white/10 backdrop-filter backdrop-blur-sm',
				className,
			)}
			onClick={(e): void => onClick && onClick(e)}
			transition={springSnappy}
			whileHover={motionOn ? { scale: 1.06 } : undefined}
			whileTap={motionOn ? { scale: 0.94 } : undefined}
			{...rest}>
			{children}
		</motion.button>
	);
});

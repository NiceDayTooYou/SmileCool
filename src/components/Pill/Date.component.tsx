import clsx from 'clsx';
import { Icon } from '@iconify/react';

import type { WithChildren, WithClassName } from '~/types';

interface DatePillProps extends WithClassName, WithChildren {
	small?: boolean;
}

export function DatePill({ children, className, small = false }: DatePillProps): JSX.Element {
	return (
		<div
			className={clsx(
				'lg-glass lg-glass-pill inline-flex justify-center w-full sm:w-auto rounded-lg text-sm text-gray-900 dark:text-white',
				small ? 'px-2 py-1' : 'px-4 py-2',
				className,
			)}>
			<Icon className={clsx('mt-0.5', small ? 'mr-1.5' : 'mr-3')} icon="feather:calendar" />
			{children}
		</div>
	);
}

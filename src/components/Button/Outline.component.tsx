import clsx from 'clsx';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import type { AnchorHTMLAttributes } from 'react';

import type { WithClassName } from '~/types';

interface OutlineProps extends AnchorHTMLAttributes<HTMLAnchorElement>, WithClassName {
	external?: boolean;
	icon?: string;
	small?: boolean;
}

export function Outline({
	children,
	className,
	external = false,
	href,
	icon,
	onClick,
	small = false,
	...rest
}: OutlineProps): JSX.Element {
	return (
		<Link href={href} passHref>
			<a
				className={clsx(
					'lg-glass lg-glass-btn inline-flex items-center justify-center w-full sm:w-auto bg-gray-50/75 hover:text-gray-900 dark:text-white text-gray-900 font-semibold border rounded-xl cursor-pointer default-focus',
					small ? 'px-4 py-1 text-sm' : 'px-8 py-3',
					className,
				)}
				href={href}
				onClick={(...args): void => onClick && onClick(...args)}
				rel="noopener noreferrer"
				target={external ? '_blank' : undefined}
				{...rest}>
				{icon && <Icon className="mt-1 mr-3" icon={icon} />}
				{children}
			</a>
		</Link>
	);
}

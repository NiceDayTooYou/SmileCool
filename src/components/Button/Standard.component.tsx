import clsx from 'clsx';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import { NavigationItemType } from '~/types';

import type { MouseEvent } from 'react';

import type { WithChildren, WithClassName } from '~/types';

interface DefaultProps extends WithClassName, WithChildren {
	icon?: string;
}

type StandardProps =
	| ({
			type: NavigationItemType.ACTION;
			onClick: (e: MouseEvent) => void;
	  } & DefaultProps)
	| ({
			type: NavigationItemType.LINK;
			href: string;
			external?: boolean;
	  } & DefaultProps);

const ButtonStyles =
	'lg-glass lg-glass-btn flex justify-center items-center h-12 px-8 py-4 text-base font-bold text-gray-900 dark:text-white rounded-xl default-focus';

export function Standard({ children, className, icon, ...rest }: StandardProps): JSX.Element {
	switch (rest.type) {
		case NavigationItemType.LINK:
			if (rest.external ?? true)
				return (
					<a {...rest} className={clsx(ButtonStyles, className)}>
						{icon && <Icon className="mr-2" icon={icon} />}
						{children}
					</a>
				);

			return (
				<Link href={rest.href} passHref>
					<a {...rest} className={clsx(ButtonStyles, className)} href={rest.href}>
						{icon && <Icon className="mr-2" icon={icon} />}
						{children}
					</a>
				</Link>
			);

		case NavigationItemType.ACTION:
			return (
				<button
					{...rest}
					className={clsx(ButtonStyles, className)}
					onClick={(e): void => rest.onClick(e)}
					type="button">
					{icon && <Icon className="mr-2" icon={icon} />}
					{children}
				</button>
			);
	}
}

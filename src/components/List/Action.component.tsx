import clsx from 'clsx';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ElementType } from 'react';

type ActionProps = {
	as?: ElementType;
} & (
	| ({
			as?: 'button';
	  } & ButtonHTMLAttributes<HTMLButtonElement>)
	| ({
			as?: 'a';
	  } & AnchorHTMLAttributes<HTMLAnchorElement>)
);

export function Action({
	as: Component = 'button',
	children,
	className,
	...rest
}: ActionProps): JSX.Element {
	return (
		<Component
			className={clsx(
				'lg-glass lg-glass-btn relative inline-flex justify-center w-full sm:w-10 h-10 px-3 py-2 text-gray-900 dark:text-white rounded-xl text-sm font-medium default-focus',
				className,
			)}
			{...rest}>
			{children}
		</Component>
	);
}

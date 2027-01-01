import clsx from 'clsx';

import { LanyardAvatarType } from '~/types';

interface LoadingTypes {
	type?: LanyardAvatarType;
}

export function Loading({ type }: LoadingTypes): JSX.Element {
	return (
		<div className="lg-glass lg-glass-card flex space-x-4 w-full max-w-sm mx-auto px-4 py-4 rounded-2xl hover:shadow-lg default-transition motion-safe:animate-pulse">
			<div
				className={clsx(
					'w-12 h-12 my-auto bg-gray-200 dark:bg-gray-600',
					type === LanyardAvatarType.MUSIC ? 'rounded' : 'rounded-full',
				)}
			/>
			<div className="flex-1 space-y-4 py-1">
				<div className="w-3/4 h-4 rounded bg-gray-200 dark:bg-gray-600" />
				<div className="h-4 rounded bg-gray-200 dark:bg-gray-600" />
			</div>
		</div>
	);
}

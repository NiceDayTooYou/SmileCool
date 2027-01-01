import { useTheme } from 'next-themes';

import { Status } from '~/components';
import { usePersistantState, useStatus } from '~/lib';

import { NavigationItemType, Theme } from '~/types';

import type { NavigationItem, NavigationItems } from '~/types';

const staticMenuItems: Array<Array<NavigationItem>> = [
	[
		{
			type: NavigationItemType.LINK,
			icon: 'feather:home',
			text: 'Home',
			href: 'https://two.199681.xyz',
		},
		{
			type: NavigationItemType.LINK,
			icon: 'feather:copy',
			text: '博客',
			href: 'https://199681.xyz',
		},
		{
			type: NavigationItemType.LINK,
			icon: 'feather:star',
			text: 'Write',
			href: 'https://web.199681.xyz',
			external: true,
		},
	],
	[
		{
			type: NavigationItemType.LINK,
			icon: 'feather:heart',
			text: '首页',
			href: '/',
		},
                {
			type: NavigationItemType.LINK,
			icon: 'feather:edit-3',
			text: '笔记',
			href: '/blog',
		},
                {
			type: NavigationItemType.LINK,
			icon: 'feather:gift',
			text: '赞助',
			href: 'https://nice.199681.xyz',
		},
                {
			type: NavigationItemType.LINK,
			icon: 'feather:headphones',
			text: '歌单',
			href: 'https://music.199681.xyz',
		},
                {
			type: NavigationItemType.LINK,
			icon: 'feather:circle',
			text: '检测',
			href: 'https://time.199681.xyz',
		},
                {
			type: NavigationItemType.LINK,
			icon: 'feather:at-sign',
			text: 'About',
			href: 'https://series.199681.xyz',
		},
                {
			type: NavigationItemType.LINK,
			icon: 'feather:tv',
			text: 'Print',
			href: 'https://print.199681.xyz',
		},
                {
			type: NavigationItemType.LINK,
			icon: 'feather:smile',
			text: 'One',
			href: 'https://mean.199681.xyz',
		},
                {
			type: NavigationItemType.LINK,
			icon: 'feather:check-circle',
			text: 'Code',
			href: 'https://code.199681.xyz',
		},
		{
			type: NavigationItemType.LINK,
			icon: 'feather:clock',
			text: '时间线',
			href: '/timeline',
		},
                {
			type: NavigationItemType.LINK,
			icon: 'feather:wifi',
			text: 'Discord',
			href: 'https://discord.199681.xyz',
		},
	],
	[
		{
			type: NavigationItemType.LINK,
			icon: 'feather:twitter',
			text: 'TwitterX',
			href: 'https://x.com/NiceDayTooYou',
			external: true,
		},
		{
			type: NavigationItemType.LINK,
			icon: 'feather:star',
			text: 'instagram',
			href: 'https://www.instagram.com/serendipityniceday',
			external: true,
		},
	],
];

export function useNavigation(): {
	menu: NavigationItems;
	settings: NavigationItems;
} {
	const state = usePersistantState();
	const { animations: background, sound } = state.get();
	const { color, loading, status } = useStatus();
	const { theme, setTheme } = useTheme();

	const menuItems: NavigationItems = [
		...staticMenuItems,
		...(!loading && status.discord_status !== 'offline'
			? [
					[
						{
							type: NavigationItemType.LINK,
							icon: <Status.Indicator color={color} pulse />,
							text: 'Status',
							href: '/status',
						} as NavigationItem,
					],
			  ]
			: []),
	];

	const settingsItems: NavigationItems = [
		[
			{
				type: NavigationItemType.ACTION,
				icon: 'feather:image',
				endIcon: background ? 'feather:check-circle' : 'feather:circle',
				text: `Animations ${background ? 'On' : 'Off'}`,
				onClick: () =>
					state.set((settings) => ({
						...settings,
						animations: !settings.animations,
					})),
			},
			{
				type: NavigationItemType.ACTION,
				icon: sound ? 'feather:volume-2' : 'feather:volume-x',
				endIcon: sound ? 'feather:check-circle' : 'feather:circle',
				text: `Sounds ${sound ? 'On' : 'Off'}`,
				onClick: () =>
					state.set((settings) => ({
						...settings,
						sound: !settings.sound,
					})),
			},
			{
				type: NavigationItemType.DIVIDER,
			},
			{
				type: NavigationItemType.ACTION,
				icon: 'feather:monitor',
				endIcon: theme === Theme.SYSTEM ? 'feather:check-circle' : undefined,
				text: 'System Theme',
				onClick: () => setTheme(Theme.SYSTEM),
			},
			{
				type: NavigationItemType.ACTION,
				icon: 'feather:sun',
				endIcon: theme === Theme.LIGHT ? 'feather:check-circle' : undefined,
				text: 'Light Theme',
				onClick: () => setTheme(Theme.LIGHT),
			},
			{
				type: NavigationItemType.ACTION,
				icon: 'feather:moon',
				endIcon: theme === Theme.DARK ? 'feather:check-circle' : undefined,
				text: 'Dark Theme',
				onClick: () => setTheme(Theme.DARK),
			},
		],
	];

	return {
		menu: menuItems,
		settings: settingsItems,
	};
}

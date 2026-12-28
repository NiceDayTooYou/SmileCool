import { NextSeo } from 'next-seo';
import { useRouter } from 'next/router';

import type { ComponentProps } from 'react';

export function useSeoProps(
	props: Partial<ComponentProps<typeof NextSeo>> = {},
): Partial<ComponentProps<typeof NextSeo>> {
	const router = useRouter();

	const title = 'Li Yong';
        const description = "Hello 😶 I'm Li Yong";

	const url = `https://www.199681.xyz${router.asPath === '/' ? '' : router.asPath}`;

	return {
		title,
		description,
		canonical: url,
		openGraph: {
			title,
			description,
			site_name: 'Li Yong',
			url,
			type: 'website',
			images: [
				{
					url: 'https://www.199681.xyz/favicon.png',
					alt: 'Li Yong',
				},
			],
		},
		// 删除twitter对象
		...props,
	};
}

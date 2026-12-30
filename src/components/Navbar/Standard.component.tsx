import { Disclosure } from '@headlessui/react';
import { Menu, Settings } from 'lucide-react';

import { Button, Navbar } from '~/components';
import { useNavigation } from '~/lib';

export function Standard(): JSX.Element {
	const { menu, settings } = useNavigation();

	return (
		<Disclosure as="nav" className="fixed top-0 left-0 w-full z-20">
			<div className="mx-auto px-2">
				<div className="relative flex items-center justify-between h-16">
					<Navbar.Dropdown items={menu} position="top-left">
						<Button.Icon aria-label="Menu">
							<Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
						</Button.Icon>
					</Navbar.Dropdown>
					<Navbar.Dropdown items={settings} position="top-right">
						<Button.Icon aria-label="Settings">
							<Settings aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
						</Button.Icon>
					</Navbar.Dropdown>
				</div>
			</div>
		</Disclosure>
	);
}

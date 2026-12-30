export const springSnappy = {
	type: 'spring' as const,
	stiffness: 460,
	damping: 32,
	mass: 0.7,
};

export const springSoft = {
	type: 'spring' as const,
	stiffness: 280,
	damping: 26,
	mass: 0.85,
};

export const heroStagger = {
	hidden: {},
	show: {
		transition: {
			staggerChildren: 0.09,
			delayChildren: 0.05,
		},
	},
};

export const heroItem = {
	hidden: { opacity: 0, y: 16, scale: 0.98 },
	show: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: springSoft,
	},
};

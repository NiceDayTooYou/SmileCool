import { useState } from 'react';

const HELLO_PATH =
	'M-109.061 632.230 C1.954 570.516 103.114 491.159 217.881 356.081 C296.000 263.871 338.000 158.583 340.000 85.962 C341.000 31.964 314.670 -9.000 266.000 -9.000 C212.000 -9.000 178.000 31.964 157.000 125.995 C134.000 229.336 117.000 347.916 74.000 728.156 C70.854 755.979 75.050 718.816 78.215 690.995 C100.229 497.473 184.000 356.156 291.000 356.156 C355.000 356.156 395.675 407.156 384.125 480.156 C377.624 523.156 370.087 567.156 361.306 618.156 C351.071 682.156 380.325 732.156 468.962 732.156 C598.225 732.156 739.244 660.322 811.412 549.062 C836.000 511.156 846.000 477.156 847.000 444.156 C848.000 384.156 814.000 339.156 754.000 339.156 C678.000 339.156 620.000 425.156 620.000 535.156 C620.000 653.156 684.000 736.156 819.918 736.156 C1004.724 736.156 1209.425 514.308 1303.481 266.733 C1330.037 196.830 1340.000 131.921 1340.000 86.562 C1340.000 32.780 1323.000 -8.518 1275.000 -8.518 C1228.000 -8.518 1197.000 27.978 1169.000 85.602 C1136.194 152.434 1111.928 248.830 1102.000 357.796 C1077.000 631.216 1133.000 732.156 1266.152 732.156 C1427.608 732.156 1607.115 507.227 1698.772 265.967 C1725.037 196.830 1735.000 131.921 1735.000 86.562 C1735.000 32.780 1718.000 -8.518 1670.000 -8.518 C1623.000 -8.518 1592.000 27.978 1564.000 85.602 C1531.194 152.434 1506.928 248.830 1497.000 357.796 C1472.000 631.216 1528.000 732.156 1646.906 732.156 C1765.624 732.156 1830.115 628.671 1868.779 518.785 C1907.000 410.156 1954.000 343.156 2052.000 343.156 C2133.000 343.156 2197.000 403.156 2197.000 516.156 C2197.000 641.156 2115.901 735.156 2013.418 736.156 C1923.234 737.156 1864.000 664.156 1870.000 554.156 C1877.000 432.156 1951.000 343.156 2048.000 343.156 C2104.000 343.156 2151.036 368.049 2188.000 395.156 C2288.214 468.263 2365.429 423.085 2395.000 350.799';

export function HelloMark(): JSX.Element {
	const [drawId, setDrawId] = useState(0);

	return (
		<button
			aria-label="hello"
			className="hello-mark"
			onClick={(): void => setDrawId((id: number): number => id + 1)}
			type="button">
			<svg
				className="hello-mark-svg"
				key={drawId}
				overflow="visible"
				viewBox="-170 -70 2680 940"
				xmlns="http://www.w3.org/2000/svg">
				<defs>
					<path d={HELLO_PATH} fill="none" id="apple-hello-path" pathLength={1000} />
					<filter
						colorInterpolationFilters="sRGB"
						filterUnits="objectBoundingBox"
						height="170%"
						id="hello-glass-shadow"
						width="150%"
						x="-25%"
						y="-25%">
						<feGaussianBlur in="SourceGraphic" stdDeviation="15" />
					</filter>
				</defs>
				<use className="hello-glass hello-glass-shadow" href="#apple-hello-path" />
				<use className="hello-glass hello-glass-rim" href="#apple-hello-path" />
				<use className="hello-glass hello-glass-core" href="#apple-hello-path" />
				<use className="hello-glass hello-glass-ridge" href="#apple-hello-path" />
				<use className="hello-glass hello-glass-sheen" href="#apple-hello-path" />
			</svg>
		</button>
	);
}

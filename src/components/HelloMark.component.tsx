const tailPath =
	'M422 88 C436 80, 450 74, 466 76 C484 80, 500 94, 516 100 C530 104, 540 96, 546 84 C550 76, 550 68, 548 62';
const tailRidgePath =
	'M470 72 C488 78, 504 92, 518 96 C530 98, 540 90, 546 80 C549 74, 548 68, 546 64';

export function HelloMark(): JSX.Element {
	return (
		<span aria-label="hello" className="hello-mark" role="img">
			<svg
				className="hello-mark-svg"
				overflow="visible"
				viewBox="202 -64 368 300"
				xmlns="http://www.w3.org/2000/svg">
				<defs>
					<filter
						id="hello-tube-light"
						colorInterpolationFilters="sRGB"
						filterUnits="objectBoundingBox"
						height="170%"
						width="170%"
						x="-35%"
						y="-35%">
						<feGaussianBlur in="SourceAlpha" result="blur" stdDeviation="1.35" />
						<feSpecularLighting
							in="blur"
							lightingColor="#ffffff"
							result="spec"
							specularConstant="1.45"
							specularExponent="42"
							surfaceScale="4.2">
							<feDistantLight azimuth="235" elevation="62" />
						</feSpecularLighting>
						<feComposite in="spec" in2="SourceAlpha" operator="in" result="specClip" />
						<feDropShadow
							dx="0"
							dy="10"
							floodColor="#334155"
							floodOpacity="0.28"
							in="SourceGraphic"
							result="shadow"
							stdDeviation="6"
						/>
						<feMerge>
							<feMergeNode in="shadow" />
							<feMergeNode in="SourceGraphic" />
							<feMergeNode in="specClip" />
						</feMerge>
					</filter>
					<filter
						id="hello-tube-dark"
						colorInterpolationFilters="sRGB"
						filterUnits="objectBoundingBox"
						height="170%"
						width="170%"
						x="-35%"
						y="-35%">
						<feGaussianBlur in="SourceAlpha" result="blur" stdDeviation="1.25" />
						<feSpecularLighting
							in="blur"
							lightingColor="#ffffff"
							result="spec"
							specularConstant="1.6"
							specularExponent="46"
							surfaceScale="4.6">
							<feDistantLight azimuth="235" elevation="60" />
						</feSpecularLighting>
						<feComposite in="spec" in2="SourceAlpha" operator="in" result="specClip" />
						<feDropShadow
							dx="0"
							dy="8"
							floodColor="#000000"
							floodOpacity="0.55"
							in="SourceGraphic"
							result="shadow"
							stdDeviation="5"
						/>
						<feMerge>
							<feMergeNode in="shadow" />
							<feMergeNode in="SourceGraphic" />
							<feMergeNode in="specClip" />
						</feMerge>
					</filter>
				</defs>
				<text className="hello-tube-shadow" textAnchor="middle" x="340" y="145">
					hello
				</text>
				<path className="hello-tail-shadow" d={tailPath} />
				<text className="hello-tube-rim" textAnchor="middle" x="340" y="135">
					hello
				</text>
				<path className="hello-tail-rim" d={tailPath} />
				<text className="hello-tube-body" textAnchor="middle" x="340" y="135">
					hello
				</text>
				<path className="hello-tail-body" d={tailPath} />
				<text className="hello-tube-ridge" textAnchor="middle" x="340" y="130.5">
					hello
				</text>
				<path className="hello-tail-ridge" d={tailRidgePath} />
			</svg>
		</span>
	);
}

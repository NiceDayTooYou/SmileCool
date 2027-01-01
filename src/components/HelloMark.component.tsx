const tailPath =
	'M442 79 C456 74, 470 76, 484 82 C494 87, 502 85, 508 79 C512 75, 513 71, 512 67';
const tailRidgePath =
	'M470 70 C480 72, 490 77, 498 81 C504 83, 508 80, 511 75 C513 72, 513 68, 512 65';

export function HelloMark(): JSX.Element {
	return (
		<span aria-label="hello" className="hello-mark" role="img">
			<svg
				className="hello-mark-svg"
				overflow="visible"
				viewBox="196 -72 366 324"
				xmlns="http://www.w3.org/2000/svg">
				<defs>
					<filter
						id="hello-tube-light"
						colorInterpolationFilters="sRGB"
						filterUnits="objectBoundingBox"
						height="220%"
						width="180%"
						x="-40%"
						y="-50%">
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
						height="220%"
						width="180%"
						x="-40%"
						y="-50%">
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
					<filter
						id="hello-tail-light"
						colorInterpolationFilters="sRGB"
						filterUnits="userSpaceOnUse"
						height="180"
						width="220"
						x="380"
						y="10">
						<feDropShadow
							dx="0"
							dy="10"
							floodColor="#334155"
							floodOpacity="0.28"
							stdDeviation="6"
						/>
					</filter>
					<filter
						id="hello-tail-dark"
						colorInterpolationFilters="sRGB"
						filterUnits="userSpaceOnUse"
						height="180"
						width="220"
						x="380"
						y="10">
						<feDropShadow
							dx="0"
							dy="8"
							floodColor="#000000"
							floodOpacity="0.55"
							stdDeviation="5"
						/>
					</filter>
					<mask
						id="hello-tail-cut"
						height="324"
						maskUnits="userSpaceOnUse"
						width="366"
						x="196"
						y="-72">
						<rect fill="#fff" height="324" width="366" x="196" y="-72" />
						<text
							className="hello-tail-mask-cut"
							textAnchor="middle"
							x="340"
							y="135">
							hello
						</text>
					</mask>
				</defs>
				<text className="hello-tube-shadow" textAnchor="middle" x="340" y="145">
					hello
				</text>
				<text className="hello-tube-rim" textAnchor="middle" x="340" y="135">
					hello
				</text>
				<text className="hello-tube-body" textAnchor="middle" x="340" y="135">
					hello
				</text>
				<text className="hello-tube-ridge" textAnchor="middle" x="340" y="130.5">
					hello
				</text>
				<g mask="url(#hello-tail-cut)">
					<path className="hello-tail-shadow" d={tailPath} />
					<path className="hello-tail-rim" d={tailPath} />
					<path className="hello-tail-core" d={tailPath} />
					<path className="hello-tail-ridge" d={tailRidgePath} />
				</g>
			</svg>
		</span>
	);
}

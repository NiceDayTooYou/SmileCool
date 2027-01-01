export function HelloMark(): JSX.Element {
	return (
		<span aria-label="hello" className="hello-mark" role="img">
			<svg
				className="hello-mark-svg"
				overflow="visible"
				viewBox="202 -58 276 286"
				xmlns="http://www.w3.org/2000/svg">
				<defs>
					<filter
						id="hello-solid-light"
						colorInterpolationFilters="sRGB"
						filterUnits="objectBoundingBox"
						height="180%"
						width="180%"
						x="-40%"
						y="-40%">
						<feGaussianBlur in="SourceAlpha" result="blur" stdDeviation="1.6" />
						<feSpecularLighting
							in="blur"
							lightingColor="#94a3b8"
							result="spec"
							specularConstant="0.14"
							specularExponent="16"
							surfaceScale="2.6">
							<feDistantLight azimuth="225" elevation="68" />
						</feSpecularLighting>
						<feComposite in="spec" in2="SourceAlpha" operator="in" result="specClip" />
						<feOffset dx="1.4" dy="2.2" in="SourceAlpha" result="shadeShift" />
						<feGaussianBlur in="shadeShift" result="shadeBlur" stdDeviation="1.8" />
						<feComposite in="SourceAlpha" in2="shadeBlur" operator="out" result="shadeMask" />
						<feFlood floodColor="#000000" floodOpacity="0.28" result="shadeColor" />
						<feComposite in="shadeColor" in2="shadeMask" operator="in" result="shade" />
						<feBlend in="SourceGraphic" in2="specClip" mode="screen" result="sheen" />
						<feComposite in="shade" in2="sheen" operator="over" result="shaded" />
						<feDropShadow
							dx="0"
							dy="11"
							floodColor="#111318"
							floodOpacity="0.22"
							in="shaded"
							result="shadow"
							stdDeviation="6.5"
						/>
						<feMerge>
							<feMergeNode in="shadow" />
							<feMergeNode in="shaded" />
						</feMerge>
					</filter>
					<filter
						id="hello-solid-dark"
						colorInterpolationFilters="sRGB"
						filterUnits="objectBoundingBox"
						height="180%"
						width="180%"
						x="-40%"
						y="-40%">
						<feGaussianBlur in="SourceAlpha" result="blur" stdDeviation="1.8" />
						<feDiffuseLighting
							diffuseConstant="0.92"
							in="blur"
							lightingColor="#ffffff"
							result="diffuse"
							surfaceScale="4.2">
							<feDistantLight azimuth="225" elevation="58" />
						</feDiffuseLighting>
						<feComposite in="diffuse" in2="SourceAlpha" operator="in" result="diffuseClip" />
						<feSpecularLighting
							in="blur"
							lightingColor="#ffffff"
							result="spec"
							specularConstant="0.28"
							specularExponent="24"
							surfaceScale="3.4">
							<feDistantLight azimuth="225" elevation="68" />
						</feSpecularLighting>
						<feComposite in="spec" in2="SourceAlpha" operator="in" result="specClip" />
						<feComposite
							in="SourceGraphic"
							in2="diffuseClip"
							k1="0.72"
							k2="0.28"
							k3="0"
							k4="0"
							operator="arithmetic"
							result="lit"
						/>
						<feBlend in="lit" in2="specClip" mode="screen" result="shaded" />
						<feDropShadow
							dx="0"
							dy="9"
							floodColor="#000000"
							floodOpacity="0.42"
							in="shaded"
							result="shadow"
							stdDeviation="5.5"
						/>
						<feMerge>
							<feMergeNode in="shadow" />
							<feMergeNode in="shaded" />
						</feMerge>
					</filter>
				</defs>
				<text className="hello-solid-body" textAnchor="middle" x="340" y="135">
					hello
				</text>
			</svg>
		</span>
	);
}

precision highp float;

uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uOpacity;

varying vec4 vRandom;

void main() {
	vec2 uv = gl_PointCoord.xy;

	float circle = smoothstep(0.5, 0.38, length(uv - 0.5));

	gl_FragColor.rgb = vRandom.x < 0.58 ? uColorA : uColorB;
	gl_FragColor.a = circle * uOpacity;
}

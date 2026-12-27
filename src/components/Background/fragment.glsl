precision highp float;

uniform float uTime;
uniform vec3 uColor;

varying vec4 vRandom;

void main() {
	vec2 uv = gl_PointCoord.xy;

	float circle = smoothstep(0.5, 0.4, length(uv - 0.5)) * 1.0;

	vec3 green = vec3(0.13, 0.77, 0.37);
	vec3 red = vec3(0.94, 0.27, 0.27);
	gl_FragColor.rgb = vRandom.x < 0.5 ? green : red;
	gl_FragColor.a = circle;
}

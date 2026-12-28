import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 uv = (vUv - 0.5) * 18.0;
    uv.y += uTime * 0.18;

    vec2 grid = abs(fract(uv - 0.5) - 0.5) / fwidth(uv);
    float line = min(grid.x, grid.y);
    float gridMask = 1.0 - min(line, 1.0);

    float dist = length(vUv - 0.5) * 2.0;
    float radialFade = smoothstep(1.0, 0.15, dist);

    vec3 violet = vec3(0.54, 0.36, 0.96);
    vec3 indigo = vec3(0.32, 0.38, 0.9);
    vec3 col = mix(indigo, violet, vUv.y);

    float alpha = gridMask * radialFade * 0.22;
    gl_FragColor = vec4(col, alpha);
  }
`;

export function AtmosphereBackdrop() {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    [],
  );

  useEffect(() => {
    const material = matRef.current;
    return () => {
      material?.dispose();
    };
  }, []);

  useFrame((_, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
    }
  });

  return (
    <mesh position={[0, -2.05, -1.2]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[28, 28, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

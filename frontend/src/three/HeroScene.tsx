import { ContactShadows, Float, RoundedBox, Sparkles } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';
import { AtmosphereBackdrop } from './AtmosphereBackdrop';
import { GlassUiPlates } from './GlassUiPlates';

function createScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const bgGrad = ctx.createLinearGradient(0, 0, 1024, 640);
    bgGrad.addColorStop(0, '#080811');
    bgGrad.addColorStop(0.55, '#100c20');
    bgGrad.addColorStop(1, '#07070d');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 640);

    const radial = ctx.createRadialGradient(780, 120, 20, 780, 120, 440);
    radial.addColorStop(0, 'rgba(139, 92, 246, 0.34)');
    radial.addColorStop(1, 'rgba(139, 92, 246, 0)');
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, 1024, 640);

    // Chrome top bar
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.fillRect(0, 0, 1024, 52);
    ctx.fillStyle = 'rgba(255,255,255,0.09)';
    ctx.fillRect(0, 52, 1024, 1);

    ['#a78bfa', '#6366f1', '#3f3f52'].forEach((c, idx) => {
      ctx.beginPath();
      ctx.arc(36 + idx * 24, 26, 6, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });

    ctx.fillStyle = '#ddd6fe';
    ctx.font = '500 18px monospace';
    ctx.fillText('priya-portfolio / architecture.ts', 124, 32);

    // Sidebar
    ctx.fillStyle = 'rgba(255,255,255,0.025)';
    ctx.fillRect(0, 53, 210, 587);
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.fillRect(210, 53, 1, 587);

    const sidebarItems = ['overview', 'crm-engine', 'fintech-ui', 'api-watch', 'nexus-ops', 'contact'];
    sidebarItems.forEach((item, i) => {
      if (i === 1) {
        ctx.fillStyle = 'rgba(139, 92, 246, 0.22)';
        ctx.fillRect(16, 86 + i * 44, 178, 32);
      }
      ctx.fillStyle = i === 1 ? '#f5f3ff' : '#71717a';
      ctx.font = '500 16px monospace';
      ctx.fillText(item, 32, 108 + i * 44);
    });

    // Code lines
    const codeLines: Array<[string, string]> = [
      ['const engineer =', " 'Priya Guru';"],
      ['const studio =', " 'PractoMind · IN';"],
      ['const domains = [', ''],
      ["  'Real Estate CRM',", " 'Fintech',"],
      ["  'AI Workflows',", " 'Observability'"],
      ['];', ''],
      ['', ''],
      ['export async function', ' buildImpact() {'],
      ['  return createApp({', ''],
      ['    frontend:', " 'React + 3D',"],
      ['    backend:', " 'Node + Express',"],
      ['    database:', " 'MySQL · Mongo',"],
      ['    scalable:', ' true'],
      ['  });', ''],
      ['}', ''],
    ];

    codeLines.forEach(([left, right], i) => {
      const yPos = 112 + i * 32;
      ctx.fillStyle = '#3f3f52';
      ctx.font = '400 16px monospace';
      ctx.fillText(String(i + 1).padStart(2, '0'), 240, yPos);

      ctx.fillStyle = '#c4b5fd';
      ctx.font = '500 19px monospace';
      ctx.fillText(left, 286, yPos);

      const widthLeft = ctx.measureText(left).width;
      ctx.fillStyle = '#93c5fd';
      ctx.fillText(right, 286 + widthLeft, yPos);
    });

    // Telemetry mini card bottom-right
    ctx.fillStyle = 'rgba(18, 16, 32, 0.9)';
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.32)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(690, 420, 290, 175, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#a1a1aa';
    ctx.font = '500 14px monospace';
    ctx.fillText('SYSTEM STATUS', 718, 456);
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.arc(942, 451, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    const pts = [
      [718, 540],
      [760, 520],
      [802, 532],
      [844, 492],
      [886, 505],
      [924, 478],
      [954, 486],
    ];
    pts.forEach(([x, y], idx) => {
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.fillStyle = '#f4f4f5';
    ctx.font = '600 16px monospace';
    ctx.fillText('PRODUCTION READY', 718, 570);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function LaptopModel({ isCompact }: { isCompact: boolean }) {
  const screenTexture = useMemo(() => createScreenTexture(), []);

  useEffect(() => {
    return () => {
      screenTexture.dispose();
    };
  }, [screenTexture]);

  const keyRows = isCompact ? 3 : 4;
  const keyCols = isCompact ? 8 : 11;

  return (
    <group position={[0, -0.35, 0]} rotation={[0.12, -0.3, 0]}>
      {/* Machined aluminum base chassis */}
      <RoundedBox args={[3.46, 0.14, 2.28]} radius={0.05} smoothness={5} position={[0, 0, 0]}>
        <meshStandardMaterial color="#181823" metalness={0.9} roughness={0.22} />
      </RoundedBox>

      {/* Recessed deck trim */}
      <mesh position={[0, 0.072, 1.09]}>
        <boxGeometry args={[3.0, 0.014, 0.022]} />
        <meshStandardMaterial color="#a78bfa" emissive="#8b5cf6" emissiveIntensity={1.6} />
      </mesh>

      {/* Keyboard keys */}
      {Array.from({ length: keyRows }).map((_, r) =>
        Array.from({ length: keyCols }).map((__, c) => {
          const x = (c - (keyCols - 1) / 2) * (2.64 / keyCols);
          const z = -0.58 + r * 0.28;
          return (
            <mesh key={`${r}-${c}`} position={[x, 0.078, z]}>
              <boxGeometry args={[0.18, 0.022, 0.18]} />
              <meshStandardMaterial color="#262638" metalness={0.45} roughness={0.48} />
            </mesh>
          );
        }),
      )}

      {/* Recessed glass trackpad */}
      <mesh position={[0, 0.074, 0.69]}>
        <boxGeometry args={[0.96, 0.01, 0.58]} />
        <meshPhysicalMaterial
          color="#1e1d2c"
          metalness={0.6}
          roughness={0.14}
          clearcoat={0.9}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Brushed hinge */}
      <mesh position={[0, 0.08, -1.07]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.056, 0.056, 2.66, 24]} />
        <meshStandardMaterial color="#0e0e16" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* Screen lid */}
      <group position={[0, 0.09, -1.07]} rotation={[-0.22, 0, 0]}>
        <RoundedBox args={[3.46, 2.2, 0.1]} radius={0.04} smoothness={5} position={[0, 1.1, 0]}>
          <meshStandardMaterial color="#14141e" metalness={0.9} roughness={0.22} />
        </RoundedBox>

        {/* OLED Display panel */}
        <mesh position={[0, 1.11, 0.056]}>
          <planeGeometry args={[3.18, 1.96]} />
          <meshBasicMaterial map={screenTexture} toneMapped={false} />
        </mesh>

        {/* Rear illuminated geometric emblem */}
        <mesh position={[0, 1.1, -0.055]}>
          <ringGeometry args={[0.16, 0.21, 32]} />
          <meshStandardMaterial
            color="#c4b5fd"
            emissive="#7c3aed"
            emissiveIntensity={0.9}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}

interface RigProps {
  scrollProgressRef: MutableRefObject<number>;
  isCompact: boolean;
}

function SceneRig({ scrollProgressRef, isCompact }: RigProps) {
  const rootGroup = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const satelliteRef = useRef<THREE.Group>(null);
  const crystalRef = useRef<THREE.Mesh>(null);
  const pointerLightRef = useRef<THREE.PointLight>(null);
  const introProgressRef = useRef(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const scroll = scrollProgressRef.current;
    introProgressRef.current = Math.min(introProgressRef.current + dt * 0.9, 1);
    const easeIntro = 1 - Math.pow(1 - introProgressRef.current, 3);

    if (rootGroup.current) {
      const targetY = state.pointer.x * 0.3 + scroll * 0.62;
      const targetX = -state.pointer.y * 0.14 + scroll * 0.2;
      rootGroup.current.rotation.y = THREE.MathUtils.lerp(
        rootGroup.current.rotation.y,
        targetY,
        dt * 3.5,
      );
      rootGroup.current.rotation.x = THREE.MathUtils.lerp(
        rootGroup.current.rotation.x,
        targetX,
        dt * 3.5,
      );
      rootGroup.current.position.y = THREE.MathUtils.lerp(
        rootGroup.current.position.y,
        -scroll * 0.72,
        dt * 3.5,
      );
    }

    if (pointerLightRef.current) {
      const lx = state.pointer.x * 3.8;
      const ly = state.pointer.y * 2.4 + 0.8;
      pointerLightRef.current.position.x = THREE.MathUtils.lerp(
        pointerLightRef.current.position.x,
        lx,
        dt * 5,
      );
      pointerLightRef.current.position.y = THREE.MathUtils.lerp(
        pointerLightRef.current.position.y,
        ly,
        dt * 5,
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += dt * 0.12;
      ringRef.current.rotation.x = Math.PI / 2.38 + Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= dt * 0.07;
    }

    if (satelliteRef.current) {
      satelliteRef.current.rotation.y += dt * 0.35;
    }

    if (crystalRef.current) {
      crystalRef.current.rotation.x += dt * 0.32;
      crystalRef.current.rotation.y += dt * 0.42;
    }

    // Smooth intro camera dolly-in + scroll depth offset
    const targetRestZ = isCompact ? 7.6 : 6.15;
    const introZ = THREE.MathUtils.lerp(isCompact ? 9.4 : 8.2, targetRestZ, easeIntro);
    const desiredZ = introZ + scroll * 1.5;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, desiredZ, dt * 3.4);
  });

  const scale = isCompact ? 0.74 : 0.92;

  return (
    <>
      {/* Cursor-chasing specular violet light */}
      <pointLight
        ref={pointerLightRef}
        position={[0, 0.8, 3.2]}
        intensity={4.2}
        distance={11}
        color="#a78bfa"
      />

      <group ref={rootGroup} scale={scale}>
        <Float speed={1.55} rotationIntensity={0.12} floatIntensity={0.32}>
          <LaptopModel isCompact={isCompact} />
        </Float>

        {/* Floating holographic 3D glass UI cards */}
        <GlassUiPlates isCompact={isCompact} />

        {/* Brushed precision orbital ring */}
        <mesh ref={ringRef} position={[0, 0.32, -0.35]}>
          <torusGeometry args={[2.95, 0.014, 16, 128]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#6d28d9"
            emissiveIntensity={0.8}
            metalness={0.7}
            roughness={0.22}
            transparent
            opacity={0.72}
          />
        </mesh>

        {/* Secondary tilted wireframe orbit */}
        <mesh ref={outerRingRef} position={[0, 0.28, -0.45]} rotation={[0.92, -0.42, 0]}>
          <torusGeometry args={[3.55, 0.008, 8, 96]} />
          <meshBasicMaterial color="#6366f1" transparent opacity={0.3} />
        </mesh>

        {/* Orbiting satellite light node */}
        <group ref={satelliteRef} position={[0, 0.32, -0.35]}>
          <mesh position={[2.95, 0, 0]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshBasicMaterial color="#e9d5ff" />
          </mesh>
        </group>

        {/* Faceted refractive crystal prism */}
        <Float speed={2.2} rotationIntensity={0.45} floatIntensity={0.5}>
          <mesh ref={crystalRef} position={[-2.15, 1.85, -0.35]}>
            <octahedronGeometry args={[0.3, 0]} />
            <meshPhysicalMaterial
              color="#d8b4fe"
              metalness={0.15}
              roughness={0.08}
              transmission={0.68}
              ior={1.48}
              thickness={0.7}
            />
          </mesh>
        </Float>

        {/* Soft ground reflection shadow */}
        <ContactShadows
          position={[0, -1.65, 0]}
          opacity={0.55}
          scale={11}
          blur={2.4}
          far={4.2}
          color="#4c1d95"
        />

        {/* Subtle particle dust */}
        <Sparkles
          count={isCompact ? 24 : 64}
          scale={[9.5, 5.8, 5]}
          size={isCompact ? 1.4 : 1.75}
          speed={0.22}
          opacity={0.48}
          color="#c4b5fd"
        />
      </group>

      {/* Procedural GLSL horizon perspective grid */}
      <AtmosphereBackdrop />
    </>
  );
}

export interface HeroSceneProps {
  isVisible: boolean;
  isCompact: boolean;
  scrollProgressRef: MutableRefObject<number>;
}

export default function HeroScene({ isVisible, isCompact, scrollProgressRef }: HeroSceneProps) {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';

  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        frameloop={isVisible ? 'always' : 'demand'}
        dpr={isCompact ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0.55, isCompact ? 9.4 : 8.2], fov: 38 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleContextLost = (e: Event) => {
            e.preventDefault();
          };
          canvas.addEventListener('webglcontextlost', handleContextLost, false);
        }}
      >
        <fog attach="fog" args={[isLight ? '#f7f7fb' : '#050508', 7, 19]} />
        <ambientLight intensity={isLight ? 0.72 : 0.42} color={isLight ? '#f5f3ff' : '#e0dbff'} />
        <hemisphereLight
          args={[isLight ? '#c4b5fd' : '#a78bfa', isLight ? '#e9e7f2' : '#0e0e18', isLight ? 0.95 : 0.65]}
        />
        <directionalLight position={[5, 6, 5]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-4.5, 2.2, 2]} intensity={3.2} distance={14} color="#8b5cf6" />
        <pointLight position={[3.8, -1.5, 2.8]} intensity={2.1} distance={12} color="#6366f1" />
        <SceneRig scrollProgressRef={scrollProgressRef} isCompact={isCompact} />
      </Canvas>
    </div>
  );
}

import { Float, RoundedBox } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

type PlateKind = 'crm' | 'fintech' | 'apiwatch';

function createPlateTexture(kind: PlateKind): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 300;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep translucent obsidian background
    const bg = ctx.createLinearGradient(0, 0, 512, 300);
    bg.addColorStop(0, 'rgba(18, 15, 32, 0.96)');
    bg.addColorStop(1, 'rgba(9, 9, 16, 0.94)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 300);

    // Subtle hairline border inside canvas
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.35)';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, 504, 292);

    if (kind === 'crm') {
      ctx.fillStyle = '#a78bfa';
      ctx.font = '600 18px monospace';
      ctx.fillText('REAL ESTATE CRM', 30, 44);

      ctx.fillStyle = '#f5f5f7';
      ctx.font = '600 26px sans-serif';
      ctx.fillText('Lead Pipeline', 30, 82);

      const bars = [
        { label: 'New Leads', w: 320, color: '#7c3aed' },
        { label: 'Site Visits', w: 230, color: '#6366f1' },
        { label: 'Closed', w: 155, color: '#34d399' },
      ];
      bars.forEach((b, i) => {
        const y = 126 + i * 52;
        ctx.fillStyle = '#a1a1aa';
        ctx.font = '500 16px sans-serif';
        ctx.fillText(b.label, 30, y);
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fillRect(150, y - 14, 330, 14);
        ctx.fillStyle = b.color;
        ctx.fillRect(150, y - 14, b.w, 14);
      });
    } else if (kind === 'fintech') {
      ctx.fillStyle = '#c4b5fd';
      ctx.font = '600 18px monospace';
      ctx.fillText('FINTECH UI', 30, 44);

      ctx.fillStyle = '#f5f5f7';
      ctx.font = '600 26px sans-serif';
      ctx.fillText('Portfolio Stream', 30, 82);

      // Glowing sparkline
      ctx.beginPath();
      const pts = [
        [30, 232],
        [95, 200],
        [155, 214],
        [225, 162],
        [295, 178],
        [365, 128],
        [435, 138],
        [480, 96],
      ];
      pts.forEach(([x, y], idx) => {
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = '#a78bfa';
      ctx.lineWidth = 5;
      ctx.stroke();

      // Fill underneath
      ctx.lineTo(480, 260);
      ctx.lineTo(30, 260);
      ctx.closePath();
      const fill = ctx.createLinearGradient(0, 100, 0, 260);
      fill.addColorStop(0, 'rgba(139, 92, 246, 0.35)');
      fill.addColorStop(1, 'rgba(139, 92, 246, 0.0)');
      ctx.fillStyle = fill;
      ctx.fill();
    } else {
      ctx.fillStyle = '#34d399';
      ctx.beginPath();
      ctx.arc(42, 40, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#a7f3d0';
      ctx.font = '600 18px monospace';
      ctx.fillText('APIWATCH · HEALTHY', 62, 46);

      const rows = [
        ['GET /api/health', '200 OK'],
        ['GET /api/projects', '200 OK'],
        ['REACT + NODE', 'FULL-STACK'],
      ];
      rows.forEach(([left, right], i) => {
        const y = 108 + i * 58;
        ctx.fillStyle = 'rgba(255,255,255,0.05)';
        ctx.fillRect(28, y - 30, 456, 44);
        ctx.fillStyle = '#e4e4e7';
        ctx.font = '500 18px monospace';
        ctx.fillText(left, 44, y);
        ctx.fillStyle = '#a78bfa';
        ctx.font = '600 16px monospace';
        ctx.fillText(right, 340, y);
      });
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function GlassCard({
  kind,
  position,
  rotation,
  scale = 1,
}: {
  kind: PlateKind;
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
}) {
  const texture = useMemo(() => createPlateTexture(kind), [kind]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return (
    <Float speed={1.9} rotationIntensity={0.18} floatIntensity={0.42}>
      <group position={position} rotation={rotation} scale={scale}>
        <RoundedBox args={[1.65, 0.96, 0.04]} radius={0.04} smoothness={3}>
          <meshPhysicalMaterial
            color="#1c1830"
            metalness={0.2}
            roughness={0.14}
            transmission={0.25}
            transparent
            opacity={0.78}
            ior={1.4}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.024]}>
          <planeGeometry args={[1.56, 0.89]} />
          <meshBasicMaterial map={texture} toneMapped={false} transparent opacity={0.96} />
        </mesh>
      </group>
    </Float>
  );
}

export function GlassUiPlates({ isCompact }: { isCompact: boolean }) {
  if (isCompact) return null;

  return (
    <group>
      <GlassCard
        kind="crm"
        position={[-2.55, 0.55, 0.72]}
        rotation={[0.05, 0.36, -0.04]}
        scale={0.86}
      />
      <GlassCard
        kind="fintech"
        position={[2.42, 0.22, 0.88]}
        rotation={[-0.04, -0.34, 0.04]}
        scale={0.86}
      />
      <GlassCard
        kind="apiwatch"
        position={[1.95, 1.92, -0.58]}
        rotation={[0.08, -0.22, 0.02]}
        scale={0.72}
      />
    </group>
  );
}

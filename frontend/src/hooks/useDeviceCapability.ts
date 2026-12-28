import { useState } from 'react';

export interface DeviceCapability {
  canRender3D: boolean;
  isCompactViewport: boolean;
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useDeviceCapability(): DeviceCapability {
  const [capability] = useState<DeviceCapability>(() => {
    if (typeof window === 'undefined') {
      return { canRender3D: false, isCompactViewport: false };
    }
    const isCompactViewport = window.innerWidth < 768;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2;
    const hasWebGL = detectWebGLSupport();
    return {
      canRender3D: hasWebGL && !lowMemory,
      isCompactViewport,
    };
  });

  return capability;
}

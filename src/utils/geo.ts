import * as THREE from 'three';

/**
 * Converts geographic coordinates (latitude, longitude in degrees)
 * to a 3D Cartesian point on a sphere of given radius.
 * Matches Three.js SphereGeometry UV mapping.
 */
export function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return new THREE.Vector3(x, y, z);
}

/**
 * Creates a crisp, atmospheric procedural star/glow sprite texture for particles.
 */
export function createGlowSpriteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  gradient.addColorStop(0, 'rgba(255, 250, 235, 1)');
  gradient.addColorStop(0.25, 'rgba(245, 199, 107, 0.75)');
  gradient.addColorStop(0.6, 'rgba(147, 197, 253, 0.18)');
  gradient.addColorStop(1, 'rgba(7, 20, 38, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates an immediate fallback Earth texture with deep midnight oceans
 * and subtle graticule lines while high-resolution NASA/Three.js textures load.
 */
export function createFallbackEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Deep ocean gradient
  const ocean = ctx.createLinearGradient(0, 0, 0, canvas.height);
  ocean.addColorStop(0, '#183654');
  ocean.addColorStop(0.15, '#0b223d');
  ocean.addColorStop(0.5, '#081b33');
  ocean.addColorStop(0.85, '#0b223d');
  ocean.addColorStop(1, '#183654');
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle latitude/longitude grid lines
  ctx.strokeStyle = 'rgba(147, 197, 253, 0.12)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= canvas.width; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y <= canvas.height; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Soft, patchy clouds drawn on a canvas. */
export function createCloudTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  for (let i = 0; i < 90; i++) {
    const cx = Math.random() * canvas.width;
    const cy = 60 + Math.random() * 392;
    for (let j = 0; j < 12; j++) {
      const x = cx + (Math.random() - 0.5) * 110;
      const y = cy + (Math.random() - 0.5) * 28;
      const r = 10 + Math.random() * 26;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,0.16)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
  }
  return new THREE.CanvasTexture(canvas);
}

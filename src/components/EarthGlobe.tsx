import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CountryTradition } from '../types/christmas';
import { Flag, flagSrc } from './Flag';
import { PHOTOS, photoUrl } from '../data/story';
import {
  latLngToVector3,
  createGlowSpriteTexture,
  createFallbackEarthTexture,
  createCloudTexture,
} from '../utils/geo';

interface EarthGlobeProps {
  countries: CountryTradition[];
  selectedCountry: CountryTradition | null;
  onSelectCountry: (country: CountryTradition) => void;
  resetTrigger: number;
}

const EARTH_RADIUS = 2.15;
const DEFAULT_CAMERA_POS = new THREE.Vector3(0.4, 1.4, 6.2);

/**
 * Builds a graceful, sculpted 3D Santa Claus, curved sleigh, gift sack,
 * and a four-reindeer galloping team with branching antlers and golden reins.
 */
function buildSantaSleighGroup(): THREE.Group {
  const sleighGroup = new THREE.Group();

  const crimsonMat = new THREE.MeshStandardMaterial({
    color: 0x9b1c22,
    roughness: 0.28,
    metalness: 0.2,
  });
  const velvetMat = new THREE.MeshStandardMaterial({
    color: 0x6f1116,
    roughness: 0.72,
    metalness: 0.05,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf5c76b,
    roughness: 0.22,
    metalness: 0.88,
    emissive: 0x3b2a0a,
    emissiveIntensity: 0.35,
  });
  const furMat = new THREE.MeshStandardMaterial({
    color: 0xf8f6f0,
    roughness: 0.92,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xf1c7a6,
    roughness: 0.58,
  });
  const leatherMat = new THREE.MeshStandardMaterial({
    color: 0x261610,
    roughness: 0.55,
  });
  const coatMat = new THREE.MeshStandardMaterial({
    color: 0xb21f26,
    roughness: 0.5,
  });
  const sackMat = new THREE.MeshStandardMaterial({
    color: 0x7a4a2a,
    roughness: 0.82,
  });
  const deerCoatMat = new THREE.MeshStandardMaterial({
    color: 0x7c4e2a,
    roughness: 0.65,
  });
  const deerChestMat = new THREE.MeshStandardMaterial({
    color: 0xbfa084,
    roughness: 0.75,
  });
  const antlerMat = new THREE.MeshStandardMaterial({
    color: 0xd8c3a0,
    roughness: 0.55,
  });

  // Sculpted curved sleigh profile using ExtrudeGeometry
  const sleighShape = new THREE.Shape();
  sleighShape.moveTo(-0.18, 0.03);
  sleighShape.bezierCurveTo(-0.22, 0.12, -0.17, 0.17, -0.12, 0.16);
  sleighShape.lineTo(-0.08, 0.09);
  sleighShape.lineTo(0.09, 0.09);
  sleighShape.bezierCurveTo(0.14, 0.09, 0.17, 0.13, 0.19, 0.15);
  sleighShape.bezierCurveTo(0.18, 0.04, 0.12, 0.01, -0.14, 0.01);
  sleighShape.closePath();

  const hullGeo = new THREE.ExtrudeGeometry(sleighShape, {
    depth: 0.15,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 3,
  });
  hullGeo.center();
  hullGeo.rotateY(Math.PI / 2);
  const hull = new THREE.Mesh(hullGeo, crimsonMat);
  hull.position.set(0, 0.075, -0.02);
  sleighGroup.add(hull);

  // Plush velvet seat cushion
  const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.03, 0.11), velvetMat);
  cushion.position.set(0, 0.085, 0.01);
  sleighGroup.add(cushion);

  // Curved golden runners with front scroll curl
  const buildRunner = (x: number) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, -0.005, -0.2),
      new THREE.Vector3(x, -0.012, -0.05),
      new THREE.Vector3(x, -0.008, 0.12),
      new THREE.Vector3(x, 0.025, 0.195),
      new THREE.Vector3(x, 0.068, 0.215),
    ]);
    const tube = new THREE.TubeGeometry(curve, 20, 0.009, 8, false);
    const runner = new THREE.Mesh(tube, goldMat);
    sleighGroup.add(runner);

    // Vertical brass struts connecting hull to runner
    for (const z of [-0.1, 0.06]) {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.06, 6), goldMat);
      strut.position.set(x, 0.022, z);
      sleighGroup.add(strut);
    }
  };
  buildRunner(-0.082);
  buildRunner(0.082);

  // Sculpted gift sack & wrapped presents nestled behind Santa
  const sack = new THREE.Mesh(new THREE.SphereGeometry(0.072, 16, 14), sackMat);
  sack.scale.set(1.05, 0.92, 1.15);
  sack.position.set(0, 0.135, -0.095);
  sleighGroup.add(sack);

  const gift1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.048, 0.048, 0.048),
    new THREE.MeshStandardMaterial({ color: 0xf8f6f0, roughness: 0.4 })
  );
  gift1.position.set(-0.032, 0.175, -0.08);
  gift1.rotation.set(0.2, 0.4, -0.15);
  sleighGroup.add(gift1);

  const gift2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.042, 0.055, 0.042),
    new THREE.MeshStandardMaterial({ color: 0x2f6f4e, roughness: 0.45 })
  );
  gift2.position.set(0.034, 0.172, -0.085);
  gift2.rotation.set(-0.1, -0.35, 0.2);
  sleighGroup.add(gift2);

  // Sculpted Santa Claus figure
  const santa = new THREE.Group();
  santa.position.set(0, 0.095, 0.035);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.045, 8, 12), coatMat);
  torso.position.set(0, 0.048, 0);
  santa.add(torso);

  // Leather belt & gold buckle
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.041, 0.015, 14), leatherMat);
  belt.position.set(0, 0.036, 0);
  santa.add(belt);
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.018, 0.012), goldMat);
  buckle.position.set(0, 0.036, 0.038);
  santa.add(buckle);

  // Shoulders & arms reaching forward for the reins
  const shoulders = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), coatMat);
  shoulders.scale.set(1.25, 0.72, 0.85);
  shoulders.position.set(0, 0.078, 0);
  santa.add(shoulders);

  const makeArm = (side: number) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.055, 6, 8), coatMat);
    arm.position.set(side * 0.042, 0.068, 0.035);
    arm.rotation.x = Math.PI / 2.4;
    arm.rotation.z = side * -0.18;
    santa.add(arm);

    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.014, 10), furMat);
    cuff.position.set(side * 0.046, 0.062, 0.062);
    cuff.rotation.x = Math.PI / 2.4;
    santa.add(cuff);
  };
  makeArm(-1);
  makeArm(1);

  // Fur collar
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.01, 8, 16), furMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.095, 0.005);
  santa.add(collar);

  // Head, rosy nose & flowing beard
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.031, 14, 12), skinMat);
  head.position.set(0, 0.122, 0.006);
  santa.add(head);

  const beard = new THREE.Mesh(new THREE.SphereGeometry(0.029, 12, 10), furMat);
  beard.scale.set(1.05, 1.0, 0.78);
  beard.position.set(0, 0.105, 0.024);
  santa.add(beard);

  const nose = new THREE.Mesh(
    new THREE.SphereGeometry(0.007, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0xe08e79, roughness: 0.6 })
  );
  nose.position.set(0, 0.121, 0.036);
  santa.add(nose);

  // Classic curved velvet Santa hat with fur brim
  const brim = new THREE.Mesh(new THREE.TorusGeometry(0.029, 0.009, 8, 16), furMat);
  brim.rotation.x = Math.PI / 2 - 0.18;
  brim.position.set(0, 0.145, 0.002);
  santa.add(brim);

  const hatCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.145, 0.002),
    new THREE.Vector3(0, 0.175, -0.012),
    new THREE.Vector3(0, 0.188, -0.042),
  ]);
  const hatGeo = new THREE.TubeGeometry(hatCurve, 12, 0.018, 10, false);
  const hat = new THREE.Mesh(hatGeo, coatMat);
  santa.add(hat);

  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 10), furMat);
  pom.position.set(0, 0.188, -0.048);
  santa.add(pom);

  sleighGroup.add(santa);

  // Warm brass bow lantern
  const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 10), goldMat);
  lantern.position.set(0, 0.125, 0.155);
  sleighGroup.add(lantern);

  const lanternGlow = new THREE.PointLight(0xf5c76b, 1.4, 1.7);
  lanternGlow.position.set(0, 0.14, 0.18);
  sleighGroup.add(lanternGlow);

  // Sculpted galloping reindeer helper
  const makeReindeer = (xOffset: number, zOffset: number, isLead: boolean, stridePhase: number) => {
    const deer = new THREE.Group();

    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.072, 8, 12), deerCoatMat);
    torso.rotation.x = Math.PI / 2;
    torso.position.set(0, 0.045, 0);
    deer.add(torso);

    const chest = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), deerChestMat);
    chest.position.set(0, 0.046, 0.036);
    deer.add(chest);

    const neck = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.048, 6, 8), deerCoatMat);
    neck.position.set(0, 0.076, 0.048);
    neck.rotation.x = 0.42;
    deer.add(neck);

    const head = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.028, 6, 8), deerCoatMat);
    head.rotation.x = Math.PI / 2.2;
    head.position.set(0, 0.106, 0.072);
    deer.add(head);

    // Nose (subtle warm red glow for Rudolph)
    if (isLead) {
      const rudolphNose = new THREE.Mesh(
        new THREE.SphereGeometry(0.008, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xff4545 })
      );
      rudolphNose.position.set(0, 0.103, 0.095);
      deer.add(rudolphNose);
    }

    // Ears
    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.006, 0.02, 6), deerCoatMat);
      ear.position.set(side * 0.014, 0.118, 0.056);
      ear.rotation.z = side * -0.7;
      ear.rotation.x = -0.3;
      deer.add(ear);
    }

    // Branching antlers
    for (const side of [-1, 1]) {
      const mainBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0032, 0.052, 5), antlerMat);
      mainBeam.position.set(side * 0.016, 0.135, 0.058);
      mainBeam.rotation.z = side * -0.5;
      mainBeam.rotation.x = -0.25;
      deer.add(mainBeam);

      const tine = new THREE.Mesh(new THREE.CylinderGeometry(0.0018, 0.0022, 0.025, 5), antlerMat);
      tine.position.set(side * 0.026, 0.142, 0.068);
      tine.rotation.x = 0.55;
      deer.add(tine);
    }

    // Galloping legs
    const legGeo = new THREE.CapsuleGeometry(0.0055, 0.044, 4, 6);
    const fl = new THREE.Mesh(legGeo, deerCoatMat);
    fl.position.set(-0.014, 0.016, 0.044);
    fl.rotation.x = -0.65 * stridePhase;
    const fr = new THREE.Mesh(legGeo, deerCoatMat);
    fr.position.set(0.014, 0.016, 0.044);
    fr.rotation.x = -0.45 * stridePhase;
    const bl = new THREE.Mesh(legGeo, deerCoatMat);
    bl.position.set(-0.014, 0.016, -0.044);
    bl.rotation.x = 0.65 * stridePhase;
    const br = new THREE.Mesh(legGeo, deerCoatMat);
    br.position.set(0.014, 0.016, -0.044);
    br.rotation.x = 0.45 * stridePhase;
    deer.add(fl, fr, bl, br);

    // Tail
    const tail = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 6), furMat);
    tail.position.set(0, 0.055, -0.055);
    deer.add(tail);

    deer.position.set(xOffset, 0.02, zOffset);
    return deer;
  };

  // Two pairs of reindeer in graceful formation
  sleighGroup.add(makeReindeer(-0.068, 0.32, false, 1));
  sleighGroup.add(makeReindeer(0.068, 0.32, false, -0.9));
  sleighGroup.add(makeReindeer(-0.062, 0.52, false, -0.9));
  sleighGroup.add(makeReindeer(0.062, 0.52, true, 1));

  // Fine taut golden reins linking sleigh to both pairs
  const reinMat = new THREE.MeshBasicMaterial({
    color: 0xf5c76b,
    transparent: true,
    opacity: 0.72,
  });
  for (const side of [-1, 1]) {
    const reinCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.042, 0.145, 0.1),
      new THREE.Vector3(side * 0.068, 0.105, 0.32),
      new THREE.Vector3(side * 0.062, 0.115, 0.52),
    ]);
    const rein = new THREE.Mesh(new THREE.TubeGeometry(reinCurve, 16, 0.0022, 5, false), reinMat);
    sleighGroup.add(rein);
  }

  sleighGroup.scale.setScalar(1.6);
  return sleighGroup;
}

/** Draws a shiny ornament with a gold cap and the country's flag inside. */
function makeBaubleTexture(country: CountryTradition): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const draw = (flag?: HTMLImageElement) => {
    ctx.clearRect(0, 0, 128, 128);
    ctx.fillStyle = '#f0b429';
    ctx.fillRect(52, 6, 24, 18);
    ctx.save();
    ctx.beginPath();
    ctx.arc(64, 72, 50, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#c0262f';
    ctx.fillRect(14, 22, 100, 100);
    if (flag) ctx.drawImage(flag, -3, 22, 134, 100);
    ctx.restore();
    ctx.lineWidth = 7;
    ctx.strokeStyle = '#fff6e3';
    ctx.beginPath();
    ctx.arc(64, 72, 50, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath();
    ctx.ellipse(45, 50, 14, 9, -0.7, 0, Math.PI * 2);
    ctx.fill();
    texture.needsUpdate = true;
  };

  draw();
  const src = flagSrc(country);
  if (src) {
    const image = new Image();
    image.onload = () => draw(image);
    image.src = src;
  }
  return texture;
}

export const EarthGlobe: React.FC<EarthGlobeProps> = ({
  countries,
  selectedCountry,
  onSelectCountry,
  resetTrigger,
}) => {
  const [hoHo, setHoHo] = useState(0);
  const mountRef = useRef<HTMLDivElement>(null);
  const [hoveredCountry, setHoveredCountry] = useState<{
    country: CountryTradition;
    x: number;
    y: number;
  } | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Refs to share React props safely with the Three.js animation loop
  const selectedRef = useRef<CountryTradition | null>(selectedCountry);
  const onSelectRef = useRef(onSelectCountry);
  const targetCameraPosRef = useRef<THREE.Vector3 | null>(null);
  const targetLookAtRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));
  const pinMeshesRef = useRef<Map<string, THREE.Group>>(new Map());

  useEffect(() => {
    selectedRef.current = selectedCountry;
    if (selectedCountry) {
      const surfacePoint = latLngToVector3(
        selectedCountry.coordinates.lat,
        selectedCountry.coordinates.lng,
        EARTH_RADIUS
      );
      const direction = surfacePoint.clone().normalize();
      targetCameraPosRef.current = direction.multiplyScalar(5.0);
    }
  }, [selectedCountry]);

  useEffect(() => {
    onSelectRef.current = onSelectCountry;
  }, [onSelectCountry]);

  useEffect(() => {
    if (resetTrigger > 0) {
      targetCameraPosRef.current = DEFAULT_CAMERA_POS.clone();
      targetLookAtRef.current.set(0, 0, 0);
    }
  }, [resetTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.copy(DEFAULT_CAMERA_POS);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 10.5;
    controls.rotateSpeed = 0.55;
    controls.zoomSpeed = 0.75;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.28;

    // Cancel camera tween when the user manually interacts
    const cancelTween = () => {
      targetCameraPosRef.current = null;
    };
    controls.addEventListener('start', cancelTween);

    // Lighting — cinematic sunlight + cool space rim light
    const ambientLight = new THREE.AmbientLight(0x8bb8e8, 0.62);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff4df, 2.15);
    sunLight.position.set(8, 3.5, 6);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.9);
    rimLight.position.set(-7, -2, -6);
    scene.add(rimLight);

    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x071426, 0.45);
    scene.add(hemiLight);

    // Earth Group
    const earthGroup = new THREE.Group();
    scene.add(earthGroup);

    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin('anonymous');

    const fallbackMap = createFallbackEarthTexture();
    const earthMaterial = new THREE.MeshPhongMaterial({
      map: fallbackMap,
      specular: new THREE.Color(0x284e78),
      shininess: 18,
      bumpScale: 0.035,
    });

    const earthMesh = new THREE.Mesh(
      new THREE.SphereGeometry(EARTH_RADIUS, 64, 64),
      earthMaterial
    );
    earthGroup.add(earthMesh);

    // Load high-resolution real Earth textures from unpkg three-globe
    textureLoader.load(
      '/textures/earth-blue-marble.jpg',
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        earthMaterial.map = tex;
        earthMaterial.needsUpdate = true;
        setIsLoaded(true);
      },
      undefined,
      () => {
        setIsLoaded(true);
      }
    );

    textureLoader.load(
      '/textures/earth-topology.png',
      (tex) => {
        earthMaterial.bumpMap = tex;
        earthMaterial.needsUpdate = true;
      }
    );

    // Subtle Cloud Layer
    const cloudMat = new THREE.MeshPhongMaterial({
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      color: 0xf8f6f0,
    });
    const cloudsMesh = new THREE.Mesh(
      new THREE.SphereGeometry(EARTH_RADIUS * 1.012, 48, 48),
      cloudMat
    );
    earthGroup.add(cloudsMesh);

    const cloudTexture = createCloudTexture();
    cloudMat.map = cloudTexture;
    cloudMat.opacity = 0.5;

    // Atmospheric Fresnel Glow
    const atmosphereMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
          gl_FragColor = vec4(0.45, 0.72, 1.0, 1.0) * intensity * 0.92;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    const atmosphereMesh = new THREE.Mesh(
      new THREE.SphereGeometry(EARTH_RADIUS * 1.14, 48, 48),
      atmosphereMat
    );
    scene.add(atmosphereMesh);

    // Distant Starfield
    const starCount = 1100;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 18 + Math.random() * 28;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xf8f6f0,
      size: 0.075,
      transparent: true,
      opacity: 0.78,
      sizeAttenuation: true,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // Gentle Drifting Snow Particles in Space
    const snowCount = 140;
    const snowPositions = new Float32Array(snowCount * 3);
    for (let i = 0; i < snowCount; i++) {
      snowPositions[i * 3] = (Math.random() - 0.5) * 18;
      snowPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
    const snowMat = new THREE.PointsMaterial({
      color: 0xf8f6f0,
      size: 0.045,
      transparent: true,
      opacity: 0.42,
      map: createGlowSpriteTexture(),
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const snowParticles = new THREE.Points(snowGeo, snowMat);
    scene.add(snowParticles);

    // Interactive Country Pins
    const glowTexture = createGlowSpriteTexture();
    const hitTargets: THREE.Mesh[] = [];
    const pinMap = new Map<string, THREE.Group>();

    countries.forEach((country) => {
      const pos = latLngToVector3(
        country.coordinates.lat,
        country.coordinates.lng,
        EARTH_RADIUS + 0.015
      );
      const normal = pos.clone().normalize();

      const pinGroup = new THREE.Group();
      pinGroup.position.copy(pos);
      pinGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

      // Base ring
      const ringGeo = new THREE.RingGeometry(0.028, 0.045, 24);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xf5c76b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.name = 'pinRing';
      pinGroup.add(ring);

      // Vertical glowing pin stem
      const stemGeo = new THREE.CylinderGeometry(0.006, 0.002, 0.09, 8);
      const stemMat = new THREE.MeshBasicMaterial({
        color: 0xf5c76b,
        transparent: true,
        opacity: 0.85,
      });
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.position.y = 0.045;
      stem.name = 'pinStem';
      pinGroup.add(stem);

      // A bauble carrying the country's flag
      const bauble = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: makeBaubleTexture(country), transparent: true, depthWrite: false })
      );
      bauble.position.y = 0.15;
      bauble.name = 'pinHead';
      pinGroup.add(bauble);

      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTexture,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      glow.position.y = 0.14;
      glow.visible = false;
      glow.name = 'pinGlow';
      pinGroup.add(glow);

      // Generous invisible hit sphere for easy clicking on desktop & mobile
      const hitGeo = new THREE.SphereGeometry(0.11, 10, 10);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.position.y = 0.05;
      hitMesh.userData = { country };
      pinGroup.add(hitMesh);

      hitTargets.push(hitMesh);
      pinMap.set(country.id, pinGroup);
      earthGroup.add(pinGroup);
    });
    pinMeshesRef.current = pinMap;

    const getSantaPos = (t: number) => {
      const orbitRadius = EARTH_RADIUS + 0.56;
      const inclination = 0.42;
      const x = Math.cos(t) * orbitRadius;
      const z = Math.sin(t) * orbitRadius;
      const y = Math.sin(t * 1.0 + 0.4) * Math.sin(inclination) * orbitRadius * 0.65;
      return new THREE.Vector3(x, y, z);
    };

    // Santa Claus & Sleigh on Orbital Path
    const santaGroup = buildSantaSleighGroup();
    scene.add(santaGroup);

    // Dotted golden path that Santa follows
    const orbitPoints = Array.from({ length: 241 }, (_, i) => getSantaPos((i / 240) * Math.PI * 2));
    const orbit = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(orbitPoints),
      new THREE.LineDashedMaterial({
        color: 0xffd166,
        dashSize: 0.05,
        gapSize: 0.07,
        transparent: true,
        opacity: 0.45,
      })
    );
    orbit.computeLineDistances();
    scene.add(orbit);

    // Tiny stars that burst from a newly selected country
    const BURST = 36;
    const burstPositions = new Float32Array(BURST * 3);
    const burstDirections = Array.from({ length: BURST }, () =>
      new THREE.Vector3().randomDirection().multiplyScalar(0.2 + Math.random() * 0.35)
    );
    const burstGeo = new THREE.BufferGeometry();
    burstGeo.setAttribute('position', new THREE.BufferAttribute(burstPositions, 3));
    const burstMat = new THREE.PointsMaterial({
      size: 0.13,
      map: glowTexture,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const burst = new THREE.Points(burstGeo, burstMat);
    burst.frustumCulled = false;
    scene.add(burst);
    let burstId: string | undefined;
    let burstStart = 0;

    // Santa Stardust Sparkle Trail
    const trailLength = 52;
    const trailPositions = new Float32Array(trailLength * 3);
    const trailGeo = new THREE.BufferGeometry();
    trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
    const trailMat = new THREE.PointsMaterial({
      color: 0xf5c76b,
      size: 0.14,
      transparent: true,
      opacity: 0.8,
      map: createGlowSpriteTexture(),
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const trailPoints = new THREE.Points(trailGeo, trailMat);
    scene.add(trailPoints);

    // Raycasting for hover & click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    let hoveredId: string | undefined;
    let trickStart = -10;
    const hitsSanta = () => raycaster.intersectObject(santaGroup, true).length > 0;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);

      if (hits.length > 0) {
        const hitCountry = hits[0].object.userData.country as CountryTradition;
        renderer.domElement.style.cursor = 'pointer';
        hoveredId = hitCountry.id;
        const rect = renderer.domElement.getBoundingClientRect();
        setHoveredCountry({
          country: hitCountry,
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      } else {
        hoveredId = undefined;
        renderer.domElement.style.cursor = hitsSanta() ? 'pointer' : 'grab';
        setHoveredCountry(null);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return; // Ignore drags

      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        const hitCountry = hits[0].object.userData.country as CountryTradition;
        onSelectRef.current(hitCountry);
      } else if (hitsSanta()) {
        trickStart = clock.getElapsedTime();
        setHoHo((n) => n + 1);
      }
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    const clock = new THREE.Clock();
    let frameId = 0;

    let onScreen = true;
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
    });
    visibility.observe(container);

    let shiftX = 0;
    let shiftY = 0;
    const frameGlobe = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      const wide = w >= 900;
      // positive view offset moves the picture left / up
      const panel = Math.min(760, window.innerWidth * 0.64);
      const targetX = wide ? (selectedRef.current ? panel / 2 : -w * 0.17) : 0;
      const targetY = wide ? (selectedRef.current ? 0 : -h * 0.04) : -h * 0.22;
      shiftX += (targetX - shiftX) * 0.07;
      shiftY += (targetY - shiftY) * 0.07;
      camera.zoom = wide ? (selectedRef.current ? 0.8 : 0.94) : 0.66;
      camera.setViewOffset(w, h, shiftX, shiftY, w, h);
    };

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!onScreen) return;
      frameGlobe();
      const elapsed = clock.getElapsedTime();

      // Rotate clouds slowly
      cloudsMesh.rotation.y += 0.00035;

      // Animate snow drift
      const sPos = snowGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < snowCount; i++) {
        sPos[i * 3 + 1] -= 0.0038;
        if (sPos[i * 3 + 1] < -6) {
          sPos[i * 3 + 1] = 6;
        }
      }
      snowGeo.attributes.position.needsUpdate = true;

      // Animate Santa & sleigh along curved orbital path
      // Santa speeds up and slows down as he goes
      const santaAngle = elapsed * 0.24 + Math.sin(elapsed * 0.6) * 0.14;
      const currentPos = getSantaPos(santaAngle);
      const nextPos = getSantaPos(santaAngle + 0.02);
      santaGroup.position.copy(currentPos);
      santaGroup.lookAt(nextPos);
      // Slight gentle bobbing
      santaGroup.position.y += Math.sin(elapsed * 2.5) * 0.025;
      santaGroup.rotateZ(Math.sin(elapsed * 1.3) * 0.12);
      // tap him for a loop-the-loop
      const trick = (elapsed - trickStart) / 1.4;
      if (trick >= 0 && trick < 1) {
        santaGroup.rotateZ((1 - Math.pow(1 - trick, 3)) * Math.PI * 2);
        santaGroup.scale.setScalar(1 + Math.sin(trick * Math.PI) * 0.5);
      } else {
        santaGroup.scale.setScalar(1);
      }

      // Update Santa sparkle trail
      const tPos = trailGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < trailLength; i++) {
        const backAngle = santaAngle - i * 0.022;
        const p = getSantaPos(backAngle);
        tPos[i * 3] = p.x + Math.sin(elapsed * 4 + i) * 0.018;
        tPos[i * 3 + 1] = p.y + Math.cos(elapsed * 3.5 + i) * 0.018;
        tPos[i * 3 + 2] = p.z + Math.sin(elapsed * 3 + i * 1.4) * 0.018;
      }
      trailGeo.attributes.position.needsUpdate = true;

      // Animate pins — pulse selected pin
      const activeId = selectedRef.current?.id;
      if (activeId !== burstId) {
        burstId = activeId;
        burstStart = elapsed;
      }
      const age = elapsed - burstStart;
      const origin = activeId ? pinMeshesRef.current.get(activeId)?.position : undefined;
      burstMat.opacity = origin ? Math.max(0, 1 - age / 1.8) : 0;
      if (origin && age < 1.8) {
        const spread = 1 - Math.pow(1 - age / 1.8, 3);
        burstDirections.forEach((d, i) => {
          burstPositions[i * 3] = origin.x * 1.08 + d.x * spread;
          burstPositions[i * 3 + 1] = origin.y * 1.08 + d.y * spread;
          burstPositions[i * 3 + 2] = origin.z * 1.08 + d.z * spread;
        });
        burstGeo.attributes.position.needsUpdate = true;
      }
      pinMeshesRef.current.forEach((group, id) => {
        const isSelected = id === activeId;
        const ring = group.getObjectByName('pinRing') as THREE.Mesh | undefined;
        const head = group.getObjectByName('pinHead');
        if (ring) {
          const pulse = isSelected
            ? 1.55 + Math.sin(elapsed * 4.5) * 0.35
            : 1.0 + Math.sin(elapsed * 2.2 + id.length) * 0.14;
          ring.scale.setScalar(pulse);
          (ring.material as THREE.MeshBasicMaterial).color.setHex(
            isSelected ? 0xff4d4d : 0xf5c76b
          );
          (ring.material as THREE.MeshBasicMaterial).opacity = isSelected ? 0.95 : 0.72;
        }
        const glow = group.getObjectByName('pinGlow');
        glow?.scale.setScalar(
          (isSelected ? 0.55 : 0.2) + Math.sin(elapsed * 2.4 + id.length) * 0.035
        );
        if (glow) glow.visible = isSelected;
        if (head) {
          const size = isSelected ? 0.3 : id === hoveredId ? 0.26 : 0.16;
          const eased = head.scale.x + (size - head.scale.x) * 0.18;
          head.scale.set(eased, eased, 1);
          head.position.y = 0.15 + Math.sin(elapsed * 2 + id.length) * 0.012;
        }
      });

      // Smooth camera transition to selected country or reset view
      if (targetCameraPosRef.current) {
        controls.autoRotate = false;
        camera.position.lerp(targetCameraPosRef.current, 0.065);
        controls.target.lerp(targetLookAtRef.current, 0.08);
        if (camera.position.distanceTo(targetCameraPosRef.current) < 0.04) {
          targetCameraPosRef.current = null;
        }
      } else {
        controls.autoRotate = !selectedRef.current;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      visibility.disconnect();
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', cancelTween);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [countries]);

  return (
    <div className="relative h-full w-full select-none">
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      {/* Subtle loading veil while textures hydrate */}
      {!isLoaded && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#071426]/60 backdrop-blur-[2px] transition-opacity duration-700">
          <div className="text-center">
            <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-[#F5C76B]/30 border-t-[#F5C76B]" />
            <p className="text-xs tracking-[0.22em] text-[#F8F6F0]/70 uppercase">
              Waking up the globe…
            </p>
          </div>
        </div>
      )}

      {hoveredCountry && (
        <div
          className="hover-card"
          style={{ left: hoveredCountry.x, top: hoveredCountry.y - 22 }}
        >
          <img src={photoUrl(PHOTOS[hoveredCountry.country.id][0].id, true)} alt="" />
          <span>
            <Flag country={hoveredCountry.country} className="w-5" />
            {hoveredCountry.country.countryName}
          </span>
        </div>
      )}

      {hoHo > 0 && (
        <p key={hoHo} className="hoho" role="status">
          Ho ho ho! 🎁🎁🎁
        </p>
      )}
    </div>
  );
};

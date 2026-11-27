import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D WebGL Telematics Globe + Orbiting GPS Beacons + Route Arcs.
 * Uses Three.js directly for minimal bundle overhead and silky 60fps performance.
 */
export function Hero3DScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 6.2);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Core dark glass sphere
    const coreGeo = new THREE.SphereGeometry(1.62, 40, 40);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x091124,
      transparent: true,
      opacity: 0.92,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // Geodesic wireframe network
    const wireGeo = new THREE.IcosahedronGeometry(1.65, 3);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x1e63ff,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // Glowing surface point cloud (city / stop telemetry nodes)
    const dotCount = 320;
    const dotPositions = new Float32Array(dotCount * 3);
    for (let i = 0; i < dotCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / dotCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.67;
      dotPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dotPositions[i * 3 + 1] = r * Math.cos(phi);
      dotPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPositions, 3));
    const dotMat = new THREE.PointsMaterial({
      color: 0x60a5fa,
      size: 0.036,
      transparent: true,
      opacity: 0.85,
    });
    const dotCloud = new THREE.Points(dotGeo, dotMat);
    rootGroup.add(dotCloud);

    // Orbital GPS rings
    const createOrbitRing = (radius: number, color: number, opacity: number, rx: number, ry: number) => {
      const ringGeo = new THREE.TorusGeometry(radius, 0.011, 12, 120);
      const ringMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.set(rx, ry, 0);
      rootGroup.add(ring);
      return ring;
    };

    const ring1 = createOrbitRing(2.15, 0x1e63ff, 0.55, 1.18, 0.35);
    const ring2 = createOrbitRing(2.42, 0x10b981, 0.42, -0.75, 0.85);
    const ring3 = createOrbitRing(2.68, 0x38bdf8, 0.22, 0.35, -0.45);

    // Moving 3D GPS Bus/Satellite Beacons along the orbital rings
    interface Beacon {
      mesh: THREE.Mesh;
      halo: THREE.Mesh;
      radius: number;
      speed: number;
      offset: number;
      tiltX: number;
      tiltY: number;
    }

    const beacons: Beacon[] = [];
    const beaconConfigs = [
      { radius: 2.15, speed: 0.9, offset: 0, color: 0x10b981, tiltX: 1.18, tiltY: 0.35 },
      { radius: 2.15, speed: 0.9, offset: Math.PI, color: 0x38bdf8, tiltX: 1.18, tiltY: 0.35 },
      { radius: 2.42, speed: -0.68, offset: 1.2, color: 0x10b981, tiltX: -0.75, tiltY: 0.85 },
      { radius: 2.68, speed: 0.48, offset: 2.4, color: 0x1e63ff, tiltX: 0.35, tiltY: -0.45 },
    ];

    beaconConfigs.forEach((cfg) => {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.068, 16, 16),
        new THREE.MeshBasicMaterial({ color: cfg.color })
      );
      const halo = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 16, 16),
        new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.26 })
      );
      rootGroup.add(mesh);
      rootGroup.add(halo);
      beacons.push({ ...cfg, mesh, halo });
    });

    // Ambient outer particles
    const starCount = 180;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 9;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 7;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 0.025,
      transparent: true,
      opacity: 0.5,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Mouse parallax state
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetMouseX = Math.max(-1, Math.min(1, nx));
      targetMouseY = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    const euler = new THREE.Euler();
    const vec = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      rootGroup.rotation.y = t * 0.16 + currentMouseX * 0.45;
      rootGroup.rotation.x = 0.14 + currentMouseY * 0.25;

      ring1.rotation.z = t * 0.12;
      ring2.rotation.z = -t * 0.09;
      ring3.rotation.z = t * 0.06;

      // Update beacon positions along tilted orbital paths
      for (const b of beacons) {
        const angle = t * b.speed + b.offset;
        vec.set(Math.cos(angle) * b.radius, Math.sin(angle) * b.radius, 0);
        euler.set(b.tiltX, b.tiltY, 0);
        vec.applyEuler(euler);
        b.mesh.position.copy(vec);
        b.halo.position.copy(vec);
        const pulse = 1 + Math.sin(t * 4 + b.offset) * 0.22;
        b.halo.scale.setScalar(pulse);
      }

      stars.rotation.y = -t * 0.03;
      renderer?.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      dotGeo.dispose();
      dotMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[380px] w-full sm:h-[460px] lg:h-[520px]"
      aria-hidden="true"
    />
  );
}

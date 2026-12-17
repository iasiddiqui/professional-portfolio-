'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

import { cn } from '@/lib/utils';

interface HeroSystemCanvasProps {
  className?: string;
}

interface Palette {
  core: number;
  wireframe: number;
  ring: number;
  nodePrimary: number;
  nodeAccent: number;
  link: number;
  particle: number;
  rimLight: number;
}

function getThemePalette(isDark: boolean): Palette {
  if (isDark) {
    return {
      core: 0x111111,
      wireframe: 0xef4444,
      ring: 0x404040,
      nodePrimary: 0xffffff,
      nodeAccent: 0xef4444,
      link: 0x525252,
      particle: 0xd4d4d4,
      rimLight: 0xef4444,
    };
  }

  return {
    core: 0xf5f5f5,
    wireframe: 0xdc2626,
    ring: 0xa3a3a3,
    nodePrimary: 0x0a0a0a,
    nodeAccent: 0xdc2626,
    link: 0xa3a3a3,
    particle: 0x525252,
    rimLight: 0xdc2626,
  };
}

const NODE_SPECS = [
  { radius: 2.35, speed: 0.34, phase: 0.2, yAmp: 0.42, accent: true },
  { radius: 2.68, speed: -0.26, phase: 1.5, yAmp: 0.52, accent: false },
  { radius: 2.18, speed: 0.41, phase: 2.7, yAmp: 0.34, accent: false },
  { radius: 2.78, speed: 0.22, phase: 3.9, yAmp: 0.58, accent: true },
  { radius: 2.45, speed: -0.32, phase: 5.0, yAmp: 0.45, accent: false },
  { radius: 2.08, speed: 0.29, phase: 5.9, yAmp: 0.36, accent: false },
];

export function HeroSystemCanvas({ className }: HeroSystemCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const width = Math.max(container.clientWidth, 260);
    const height = Math.max(container.clientHeight, 260);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 7.6);

    const isDarkInitially = document.documentElement.classList.contains('dark');
    let palette = getThemePalette(isDarkInitially);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(4, 5, 6);
    const rimLight = new THREE.DirectionalLight(palette.rimLight, 1.15);
    rimLight.position.set(-5, -3, -4);
    scene.add(ambientLight, keyLight, rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Translucent glass-like faceted core
    const coreGeom = new THREE.IcosahedronGeometry(1.04, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: palette.core,
      roughness: 0.18,
      metalness: 0.15,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      flatShading: true,
      transparent: true,
      opacity: 0.82,
    });
    const coreMesh = new THREE.Mesh(coreGeom, coreMat);
    rootGroup.add(coreMesh);

    const cageGeom = new THREE.IcosahedronGeometry(1.28, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeom);
    const cageMat = new THREE.LineBasicMaterial({
      color: palette.wireframe,
      transparent: true,
      opacity: 0.5,
    });
    const cageLine = new THREE.LineSegments(cageEdges, cageMat);
    rootGroup.add(cageLine);

    // Orbital glass rings
    const ringGeom1 = new THREE.TorusGeometry(2.35, 0.012, 8, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: palette.ring,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ringGeom1, ringMat1);
    ring1.rotation.set(Math.PI * 0.38, Math.PI * 0.14, 0);
    rootGroup.add(ring1);

    const ringGeom2 = new THREE.TorusGeometry(2.74, 0.01, 8, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: palette.ring,
      transparent: true,
      opacity: 0.28,
    });
    const ring2 = new THREE.Mesh(ringGeom2, ringMat2);
    ring2.rotation.set(-Math.PI * 0.32, Math.PI * 0.28, 0.2);
    rootGroup.add(ring2);

    const nodePrimaryGeom = new THREE.OctahedronGeometry(0.14, 0);
    const nodeAccentGeom = new THREE.OctahedronGeometry(0.18, 0);
    const nodePrimaryMat = new THREE.MeshPhysicalMaterial({
      color: palette.nodePrimary,
      roughness: 0.2,
      metalness: 0.4,
      clearcoat: 0.8,
      flatShading: true,
    });
    const nodeAccentMat = new THREE.MeshPhysicalMaterial({
      color: palette.nodeAccent,
      roughness: 0.15,
      metalness: 0.2,
      clearcoat: 1,
      flatShading: true,
    });

    const linkMat = new THREE.LineBasicMaterial({
      color: palette.link,
      transparent: true,
      opacity: 0.38,
    });

    const nodes: { mesh: THREE.Mesh; line: THREE.Line; spec: (typeof NODE_SPECS)[number] }[] = [];

    for (const spec of NODE_SPECS) {
      const mesh = new THREE.Mesh(
        spec.accent ? nodeAccentGeom : nodePrimaryGeom,
        spec.accent ? nodeAccentMat : nodePrimaryMat
      );
      const lineGeom = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(spec.radius, 0, 0),
      ]);
      const line = new THREE.Line(lineGeom, linkMat);
      rootGroup.add(mesh, line);
      nodes.push({ mesh, line, spec });
    }

    const particleCount = 60;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const dist = 3.1 + (i % 5) * 0.4;
      particlePositions[i * 3] = Math.cos(angle) * dist;
      particlePositions[i * 3 + 1] = ((i % 7) - 3) * 0.45;
      particlePositions[i * 3 + 2] = Math.sin(angle) * dist;
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: palette.particle,
      size: 0.045,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    rootGroup.add(particles);

    const applyPalette = (dark: boolean) => {
      palette = getThemePalette(dark);
      coreMat.color.setHex(palette.core);
      cageMat.color.setHex(palette.wireframe);
      ringMat1.color.setHex(palette.ring);
      ringMat2.color.setHex(palette.ring);
      nodePrimaryMat.color.setHex(palette.nodePrimary);
      nodeAccentMat.color.setHex(palette.nodeAccent);
      linkMat.color.setHex(palette.link);
      particleMat.color.setHex(palette.particle);
      rimLight.color.setHex(palette.rimLight);
    };

    const themeObserver = new MutationObserver(() => {
      applyPalette(document.documentElement.classList.contains('dark'));
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    };
    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };
    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 240);
      const h = Math.max(entry.contentRect.height, 240);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const updatePositions = (t: number) => {
      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      rootGroup.rotation.y = t * 0.14 + pointer.x * 0.42;
      rootGroup.rotation.x = 0.18 + pointer.y * 0.25;

      coreMesh.rotation.y = -t * 0.22;
      coreMesh.rotation.x = t * 0.14;
      cageLine.rotation.y = t * 0.18;
      cageLine.rotation.z = -t * 0.1;

      ring1.rotation.z = t * 0.12;
      ring2.rotation.z = -t * 0.09;
      particles.rotation.y = -t * 0.05;

      for (const item of nodes) {
        const angle = t * item.spec.speed + item.spec.phase;
        const nx = Math.cos(angle) * item.spec.radius;
        const nz = Math.sin(angle) * item.spec.radius;
        const ny = Math.sin(angle * 1.4) * item.spec.yAmp;

        item.mesh.position.set(nx, ny, nz);
        item.mesh.rotation.x = t * 0.8 + item.spec.phase;
        item.mesh.rotation.y = t * 0.6;

        const posAttr = item.line.geometry.getAttribute('position') as THREE.BufferAttribute;
        posAttr.setXYZ(1, nx, ny, nz);
        posAttr.needsUpdate = true;
      }
    };

    if (prefersReducedMotion) {
      updatePositions(1.2);
      renderer.render(scene, camera);
    } else {
      const tick = () => {
        rafId = requestAnimationFrame(tick);
        if (!isVisible) return;
        const elapsed = clock.getElapsedTime();
        updatePositions(elapsed);
        renderer.render(scene, camera);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);

      coreGeom.dispose();
      coreMat.dispose();
      cageGeom.dispose();
      cageEdges.dispose();
      cageMat.dispose();
      ringGeom1.dispose();
      ringMat1.dispose();
      ringGeom2.dispose();
      ringMat2.dispose();
      nodePrimaryGeom.dispose();
      nodeAccentGeom.dispose();
      nodePrimaryMat.dispose();
      nodeAccentMat.dispose();
      linkMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      nodes.forEach((n) => n.line.geometry.dispose());

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglReady) {
    return (
      <div
        className={cn(
          'glass-panel flex h-full min-h-[280px] items-center justify-center rounded-2xl p-6',
          className
        )}
      >
        <p className="font-mono text-xs text-muted-foreground">
          Next.js · FastAPI · PostgreSQL · AI
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D glassmorphic architecture mesh"
      className={cn('relative h-full w-full cursor-grab active:cursor-grabbing', className)}
    />
  );
}

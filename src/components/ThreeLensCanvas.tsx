import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { UiMode } from '../context/ThemeContext';

interface ThreeLensCanvasProps {
  uiMode: UiMode;
}

export default function ThreeLensCanvas({ uiMode }: ThreeLensCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Respect reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const isPrism = uiMode === 'prism';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 8.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(isPrism ? 0x6366f1 : 0xe08a2b, 3.2, 25);
    keyLight.position.set(4, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(isPrism ? 0xf43f5e : 0xc93b2b, 2.6, 25);
    rimLight.position.set(-4, -3, 4);
    scene.add(rimLight);

    // 3D Camera Lens & Aperture Assembly
    const lensGroup = new THREE.Group();
    lensGroup.position.set(2.4, 0.2, -1.5);
    scene.add(lensGroup);

    const ringMat = new THREE.MeshStandardMaterial({
      color: isPrism ? 0x1e1b4b : 0x1c1b18,
      metalness: 0.85,
      roughness: 0.22,
      wireframe: false,
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: isPrism ? 0x818cf8 : 0xe08a2b,
      metalness: 0.9,
      roughness: 0.18,
      emissive: isPrism ? 0x312e81 : 0x5c3308,
      emissiveIntensity: 0.45,
    });

    // Outer barrel ring
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.08, 16, 64),
      ringMat
    );
    lensGroup.add(outerRing);

    // Inner focus ring
    const focusRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.38, 0.045, 14, 64),
      accentMat
    );
    focusRing.position.z = 0.18;
    lensGroup.add(focusRing);

    // Glass optic element
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: isPrism ? 0xa5b4fc : 0xfde68a,
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.72,
      transparent: true,
      opacity: 0.35,
    });
    const glassDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.28, 1.28, 0.08, 48),
      glassMat
    );
    glassDisc.rotation.x = Math.PI / 2;
    lensGroup.add(glassDisc);

    // 8 Aperture Iris Blades
    const blades: THREE.Mesh[] = [];
    const bladeGeo = new THREE.BoxGeometry(0.95, 0.22, 0.02);
    for (let i = 0; i < 8; i++) {
      const blade = new THREE.Mesh(bladeGeo, ringMat);
      const angle = (i / 8) * Math.PI * 2;
      blade.position.set(Math.cos(angle) * 0.85, Math.sin(angle) * 0.85, 0.28);
      blade.rotation.z = angle + 0.55;
      lensGroup.add(blade);
      blades.push(blade);
    }

    // Floating 3D Bokeh Particles
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: isPrism ? 0x818cf8 : 0xe08a2b,
      size: 0.065,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Interactive Mouse & Scroll tracking
    let targetX = 0;
    let targetY = 0;
    let scrollNorm = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 1.2;
      targetY = -(e.clientY / window.innerHeight - 0.5) * 0.9;
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollNorm = window.scrollY / maxScroll;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      // Smoothly follow cursor + scroll
      lensGroup.rotation.y += (targetX * 0.55 + scrollNorm * Math.PI * 1.5 - lensGroup.rotation.y) * 0.05;
      lensGroup.rotation.x += (targetY * 0.45 + Math.sin(t * 0.5) * 0.12 - lensGroup.rotation.x) * 0.05;
      lensGroup.position.y = 0.2 + Math.sin(t * 0.8) * 0.18 - scrollNorm * 0.8;

      focusRing.rotation.z = t * 0.25 + scrollNorm * 3;

      // Iris blades breathe with scroll
      const irisScale = 0.78 + Math.sin(scrollNorm * Math.PI * 2 + t * 0.6) * 0.16;
      blades.forEach((b, idx) => {
        const angle = (idx / 8) * Math.PI * 2;
        b.position.x = Math.cos(angle) * irisScale;
        b.position.y = Math.sin(angle) * irisScale;
      });

      particles.rotation.y = t * 0.03 + targetX * 0.15;
      particles.rotation.x = t * 0.015 + scrollNorm * 0.3;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [uiMode]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none opacity-65"
    />
  );
}

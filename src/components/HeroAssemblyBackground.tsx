import { useEffect, useRef, useState } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

interface HeroAssemblyBackgroundProps {
  variant: 'darkroom' | 'prism';
  evBrightness?: number;
}

export default function HeroAssemblyBackground({
  variant,
  evBrightness = 1,
}: HeroAssemblyBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Pointer-tracked spotlight over the background video
  const ptrX = useMotionValue(50);
  const ptrY = useMotionValue(50);
  const smoothX = useSpring(ptrX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(ptrY, { stiffness: 120, damping: 24 });
  const [spotPos, setSpotPos] = useState({ x: 50, y: 50 });

  const isPrism = variant === 'prism';

  useEffect(() => {
    const unsubX = smoothX.on('change', (x) =>
      setSpotPos((prev) => ({ ...prev, x }))
    );
    const unsubY = smoothY.on('change', (y) =>
      setSpotPos((prev) => ({ ...prev, y }))
    );
    return () => {
      unsubX();
      unsubY();
    };
  }, [smoothX, smoothY]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      ptrX.set((e.clientX / window.innerWidth) * 100);
      ptrY.set((e.clientY / window.innerHeight) * 100);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [ptrX, ptrY]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.play().catch(() => {});
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-black">
      <video
        ref={videoRef}
        src="/media/hero-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        style={{
          filter: isPrism
            ? `brightness(${evBrightness}) contrast(1.04)`
            : `brightness(${0.52 * evBrightness}) contrast(1.08)`,
        }}
        className="w-full h-full object-cover object-top transition-[filter] duration-200"
      />

      {/* Pointer-tracked Spotlight */}
      <div
        aria-hidden="true"
        style={{
          background: isPrism
            ? `radial-gradient(620px circle at ${spotPos.x}% ${spotPos.y}%, rgba(99, 102, 241, 0.14), transparent 65%)`
            : `radial-gradient(650px circle at ${spotPos.x}% ${spotPos.y}%, rgba(224, 138, 43, 0.16), rgba(13, 13, 12, 0.70) 55%, rgba(13, 13, 12, 0.92) 100%)`,
        }}
        className="absolute inset-0 pointer-events-none"
      />

      {!isPrism && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0d0d0c]/30 via-transparent to-[#0d0d0c]"
        />
      )}
    </div>
  );
}

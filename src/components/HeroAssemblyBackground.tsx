import { useEffect, useRef, useState } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

const CLIP_START = 21.0;
const CLIP_END_DEFAULT = 29.8;

interface HeroAssemblyBackgroundProps {
  variant: 'darkroom' | 'prism';
  evBrightness?: number;
}

export default function HeroAssemblyBackground({
  variant,
  evBrightness = 1,
}: HeroAssemblyBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Pointer-tracked spotlight over the flying camera rig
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

  // Continuous, non-stop seamless loop strictly between 21s and 30s
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    let rafId = 0;

    const ensurePlayingLoop = () => {
      const end = Math.min(30, vid.duration || CLIP_END_DEFAULT);
      if (vid.readyState >= 1) {
        if (vid.currentTime < CLIP_START || vid.currentTime >= end - 0.12) {
          vid.currentTime = CLIP_START;
        }
        if (vid.paused) {
          vid.play().catch(() => {});
        }
      }
      rafId = requestAnimationFrame(ensurePlayingLoop);
    };

    const handleLoaded = () => {
      vid.currentTime = CLIP_START;
      vid.play().catch(() => {});
    };

    vid.addEventListener('loadedmetadata', handleLoaded);
    if (vid.readyState >= 1) {
      handleLoaded();
    }
    rafId = requestAnimationFrame(ensurePlayingLoop);

    return () => {
      vid.removeEventListener('loadedmetadata', handleLoaded);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-black">
      {/* Cropped slightly from top-left so bottom-right corner watermark is outside frame */}
      <video
        ref={videoRef}
        src="/media/pixela-gear-assemble.mp4#t=21,30"
        autoPlay
        muted
        playsInline
        preload="auto"
        style={{
          filter: isPrism
            ? `brightness(${evBrightness}) contrast(1.04)`
            : `brightness(${0.52 * evBrightness}) contrast(1.08)`,
        }}
        className="w-full h-full object-cover object-center scale-[1.16] origin-[24%_24%] transition-[filter] duration-200"
      />

      {/* Pointer-tracked Spotlight (transparent tint in Prism so video stays 100% visible) */}
      <div
        aria-hidden="true"
        style={{
          background: isPrism
            ? `radial-gradient(620px circle at ${spotPos.x}% ${spotPos.y}%, rgba(99, 102, 241, 0.14), transparent 65%)`
            : `radial-gradient(650px circle at ${spotPos.x}% ${spotPos.y}%, rgba(224, 138, 43, 0.16), rgba(13, 13, 12, 0.70) 55%, rgba(13, 13, 12, 0.92) 100%)`,
        }}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Bottom Contrast Vignette (Darkroom only) */}
      {!isPrism && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0d0d0c] via-transparent to-[#0d0d0c]/80"
        />
      )}
    </div>
  );
}

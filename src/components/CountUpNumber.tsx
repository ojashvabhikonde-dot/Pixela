import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface CountUpNumberProps {
  value: string;
  className?: string;
}

export default function CountUpNumber({ value, className = '' }: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState(match ? `0${suffix}` : value);

  useEffect(() => {
    if (!inView || !match) return;
    let raf = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3);
      const current = Math.round(eased * target);
      setDisplay(`${current}${suffix}`);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, suffix]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

import { useRef } from 'react';
import { useAnimationFrame } from 'motion/react';

/**
 * Renders an infinitely scrolling horizontal marquee strip using two equal halves
 * driven by GPU-accelerated translate3d and supporting reverse direction & hover pause.
 */
export default function MarqueeTrack({
  children,
  duplicateContent,
  durationSeconds = 32,
  reverse = false,
  pauseOnHover = true,
  className = '',
  gap = '0px',
}) {
  const trackRef = useRef(null);
  const isPausedRef = useRef(false);
  const progressRef = useRef(reverse ? -50 : 0);

  useAnimationFrame((_, delta) => {
    const el = trackRef.current;
    if (!el || isPausedRef.current) return;

    // Respect user reduced-motion preference gently by slowing down
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const effectiveDuration = reduced ? durationSeconds * 3 : durationSeconds;

    // Clamp delta (e.g. tab switch) to keep animation continuous without jumps
    const safeDelta = Math.min(delta, 100);
    const step = (safeDelta / 1000 / effectiveDuration) * 50;

    if (reverse) {
      progressRef.current += step;
      if (progressRef.current >= 0) {
        progressRef.current -= 50;
      }
    } else {
      progressRef.current -= step;
      if (progressRef.current <= -50) {
        progressRef.current += 50;
      }
    }

    el.style.transform = `translate3d(${progressRef.current}%, 0, 0)`;
  });

  return (
    <div
      className={`overflow-hidden ${className}`}
      onMouseEnter={() => {
        if (pauseOnHover) isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        if (pauseOnHover) isPausedRef.current = false;
      }}
    >
      <div
        ref={trackRef}
        className="flex flex-row shrink-0"
        style={{
          width: 'max-content',
          willChange: 'transform',
          transform: `translate3d(${reverse ? -50 : 0}%, 0, 0)`,
        }}
      >
        <div
          className="flex flex-row shrink-0 items-center"
          style={{ gap, paddingRight: gap }}
        >
          {children}
        </div>
        <div
          className="flex flex-row shrink-0 items-center"
          aria-hidden="true"
          style={{ gap, paddingRight: gap }}
        >
          {duplicateContent ?? children}
        </div>
      </div>
    </div>
  );
}

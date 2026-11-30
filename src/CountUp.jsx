import { animate, useInView } from 'motion/react';
import { useEffect, useRef } from 'react';

const inertialEase = (progress) => {
  if (progress >= 1) return 1;
  return 1 - Math.exp(-8 * progress) * (Math.cos(8 * progress) + Math.sin(8 * progress));
};

function CountUp({ from = 0, to, duration = 1.4, delay = 0, className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    const node = ref.current;
    if (!node || !isInView) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.textContent = String(to);
      return undefined;
    }

    const controls = animate(from, to, {
      duration,
      delay,
      ease: inertialEase,
      onUpdate: (value) => {
        node.textContent = String(Math.round(value));
      },
      onComplete: () => {
        node.textContent = String(to);
      },
    });

    return () => controls.stop();
  }, [delay, duration, from, isInView, to]);

  return (
    <span ref={ref} className={className} aria-hidden="true">
      {from}
    </span>
  );
}

export default CountUp;

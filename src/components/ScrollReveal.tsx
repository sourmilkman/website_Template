import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  exitDelay?: number;
  distance?: number;
  duration?: number;
  triggerPoint?: number;
};

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  exitDelay = 0,
  distance = 44,
  duration = 1.45,
  triggerPoint = 0.86
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const threshold = window.innerHeight * triggerPoint;
      setIsVisible(rect.top <= threshold);
    };

    const requestUpdate = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, [triggerPoint]);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      variants={{
        hidden: { opacity: 0, y: distance, filter: 'blur(12px)' },
        visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
      }}
      transition={{ duration, delay: isVisible ? delay : exitDelay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

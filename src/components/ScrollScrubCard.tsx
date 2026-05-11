import { motion, useScroll, useTransform } from 'framer-motion';
import type { ReactNode } from 'react';
import { useRef } from 'react';

type Props = {
  children: ReactNode;
  column: number;
  columns: number;
};

export default function ScrollScrubCard({ children, column, columns }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 1.5', 'start 0.45']
  });

  const safeColumns = Math.max(columns, 1);
  const columnStep = safeColumns > 1 ? 0.18 : 0;
  const start = Math.min(column * columnStep, 0.58);
  const end = Math.min(start + 0.48, 1);
  const rightBias = safeColumns > 1 ? column / (safeColumns - 1) : 0;

  const y = useTransform(scrollYProgress, [start, end], [300 + rightBias * 170, 0]);
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
  const blur = useTransform(scrollYProgress, [start, end], [18, 0]);
  const scale = useTransform(scrollYProgress, [start, end], [0.965, 1]);
  const filter = useTransform(blur, value => `blur(${value}px)`);

  return (
    <motion.div ref={ref} style={{ y, opacity, filter, scale }}>
      {children}
    </motion.div>
  );
}

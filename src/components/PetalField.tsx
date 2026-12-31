import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type Props = { burst: number };

export default function PetalField({ burst }: Props) {
  const reduce = useReducedMotion();
  const petals = useMemo(() => Array.from({ length: 18 }, (_, index) => ({
    id: index,
    left: (index * 37 + 9) % 100,
    delay: (index % 7) * -1.8,
    duration: 13 + (index % 6) * 2.2,
    size: 8 + (index % 5) * 3,
    rotate: index * 31,
  })), []);

  return (
    <div className="petal-field" aria-hidden="true">
      {!reduce && petals.map((petal) => (
        <motion.span key={petal.id} className="floating-petal" style={{ left: `${petal.left}%`, width: petal.size, height: petal.size * 1.45, rotate: petal.rotate }} animate={{ y: ['-12vh', '110vh'], x: [0, 22, -16, 10], rotate: [petal.rotate, petal.rotate + 160] }} transition={{ duration: petal.duration, delay: petal.delay, repeat: Infinity, ease: 'linear' }} />
      ))}
      <div className="burst-layer" key={burst}>
        {burst > 0 && !reduce && Array.from({ length: 22 }, (_, index) => (
          <motion.span key={index} className="burst-petal" initial={{ opacity: 0, x: 0, y: 0, scale: 0.4, rotate: 0 }} animate={{ opacity: [0, 1, 0], x: Math.cos(index * 0.285) * (85 + (index % 4) * 25), y: Math.sin(index * 0.285) * (75 + (index % 3) * 28), scale: [0.5, 1, 0.7], rotate: index * 47 }} transition={{ duration: 1.4, ease: 'easeOut' }} />
        ))}
      </div>
    </div>
  );
}
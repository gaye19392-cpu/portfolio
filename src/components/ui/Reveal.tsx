import { motion, type HTMLMotionProps } from 'framer-motion';

interface RevealProps extends HTMLMotionProps<'div'> {
  /** Délai avant l'apparition, en secondes. */
  delay?: number;
  /** Décalage vertical de départ, en pixels. */
  y?: number;
}

/**
 * Apparition douce au scroll (fade + slide), jouée une seule fois.
 * Le respect de prefers-reduced-motion est géré globalement par <MotionConfig reducedMotion="user">.
 */
export function Reveal({ delay = 0, y = 28, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

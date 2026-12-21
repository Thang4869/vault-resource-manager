import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export default function MotionResourceCard({
  depthEnabled = false, cascadeEnabled = false, cascadeIndex = 0, inline = false, children,
}) {
  const prefersReducedMotion = useReducedMotion();
  const shouldCascade = cascadeEnabled && !prefersReducedMotion;

  return (
    <motion.div
      className={[
        'vault-motion-card-shell',
        depthEnabled ? 'vault-depth-layer' : '',
        shouldCascade ? 'vault-cascade-item' : '',
        inline ? 'vault-motion-card-inline' : '',
      ].filter(Boolean).join(' ')}
      initial={shouldCascade ? { opacity: 0, y: 12, scale: 0.985 } : false}
      animate={shouldCascade ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={shouldCascade ? {
        duration: 0.38,
        ease: [0.22, 1, 0.36, 1],
        delay: Math.min(Math.floor(cascadeIndex / 3) * 0.1, 1.2),
      } : undefined}
    >
      <div className="vault-motion-card-content">{children}</div>
    </motion.div>
  );
}

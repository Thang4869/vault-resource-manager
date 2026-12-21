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
        shouldCascade ? 'vault-cascade-item' : '',
        inline ? 'vault-motion-card-inline' : '',
      ].filter(Boolean).join(' ')}
      initial={shouldCascade ? { opacity: 0, y: 22, scale: 0.94, rotate: -0.6 } : false}
      animate={shouldCascade ? { opacity: 1, y: 0, scale: 1, rotate: 0 } : undefined}
      transition={shouldCascade ? {
        duration: 0.48,
        ease: [0.22, 1, 0.36, 1],
        delay: Math.min(cascadeIndex * 0.085, 1.7),
      } : undefined}
    >
      <div className={depthEnabled ? 'vault-depth-layer' : undefined}>
        <div className="vault-motion-card-content">{children}</div>
      </div>
    </motion.div>
  );
}

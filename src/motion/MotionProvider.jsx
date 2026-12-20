import React from 'react';
import { LayoutGroup, MotionConfig } from 'motion/react';

const MOTION_TRANSITION = Object.freeze({
  type: 'spring',
  stiffness: 360,
  damping: 34,
  mass: 0.85,
});

export default function MotionProvider({ children, enabled = true }) {
  return (
    <MotionConfig reducedMotion={enabled ? 'user' : 'always'} transition={MOTION_TRANSITION}>
      <LayoutGroup id="vault-motion">{children}</LayoutGroup>
    </MotionConfig>
  );
}

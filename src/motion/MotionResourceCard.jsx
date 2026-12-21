import React from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';

export default function MotionResourceCard({
  item, children, flipped = false, onFlip, flipEnabled = false, depthEnabled = false,
  cascadeEnabled = false, cascadeEpoch = 0, cascadeIndex = 0, inline = false,
}) {
  const isFlipped = Boolean(flipEnabled && flipped);
  const typeLabel = item.type === 'link' ? 'LINK' : item.type === 'color' ? 'MÀU SẮC' : 'GHI CHÚ';

  return (
    <div
      className={[
        'vault-motion-card-shell',
        depthEnabled ? 'vault-depth-layer' : '',
        cascadeEnabled ? 'vault-cascade-item' : '',
        inline ? 'vault-motion-card-inline' : '',
      ].filter(Boolean).join(' ')}
      data-flipped={isFlipped}
      style={cascadeEnabled ? {
        animationName: cascadeEpoch % 2 ? 'vault-cascade-enter-a' : 'vault-cascade-enter-b',
        animationDelay: `${Math.min(cascadeIndex * 24, 280)}ms`,
      } : undefined}
    >
      <motion.div
        className="vault-card-flip-inner"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 230, damping: 25, mass: 0.9 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="vault-card-face vault-card-face-front" aria-hidden={isFlipped} inert={isFlipped}>
          {children}
        </div>
        <div className="vault-card-face vault-card-face-back" aria-hidden={!isFlipped} inert={!isFlipped}>
          <span className="text-[9px] font-bold tracking-[0.16em] opacity-55">{typeLabel}</span>
          <h3 className="mt-1 text-xs font-bold leading-snug">{item.title || 'Không có tiêu đề'}</h3>
          <div className="mt-2 min-h-0 flex-1 overflow-auto whitespace-pre-wrap break-words text-[11px] leading-relaxed opacity-80">
            {item.value || 'Chưa có nội dung chi tiết.'}
          </div>
          {item.note && <p className="mt-2 border-t pt-2 text-[10px] leading-relaxed opacity-65" style={{ borderColor: 'var(--border)' }}>{item.note}</p>}
        </div>
      </motion.div>
      {flipEnabled && (
        <button
          type="button"
          className="vault-card-flip-control"
          onClick={(event) => { event.stopPropagation(); onFlip?.(); }}
          aria-label={isFlipped ? `Lật lại thẻ ${item.title}` : `Xem mặt sau thẻ ${item.title}`}
          aria-pressed={isFlipped}
          title={isFlipped ? 'Lật lại mặt trước' : 'Xem chi tiết mặt sau'}
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

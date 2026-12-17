import { useCallback, useEffect, useRef, useState } from 'react';

const MODAL_EXIT_DURATION_MS = 160;

export function useModalCloseTransition(onClose: () => void) {
  const [isClosing, setIsClosing] = useState(false);
  const onCloseRef = useRef(onClose);
  const closeTimeoutRef = useRef<number | null>(null);
  const closingRef = useRef(false);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false) {
      onCloseRef.current();
      return;
    }

    setIsClosing(true);
    closeTimeoutRef.current = window.setTimeout(() => {
      closeTimeoutRef.current = null;
      onCloseRef.current();
    }, MODAL_EXIT_DURATION_MS);
  }, []);

  useEffect(() => () => {
    if (closeTimeoutRef.current !== null) window.clearTimeout(closeTimeoutRef.current);
  }, []);

  return { isClosing, requestClose };
}

import React, { useEffect, useRef } from 'react';

interface ModalShellProps {
  open: boolean;
  closing?: boolean;
  onClose: () => void;
  children: React.ReactNode;
  panelClassName: string;
  titleId: string;
  descriptionId?: string;
  closeOnBackdrop?: boolean;
}

export function ModalShell({
  open,
  closing = false,
  onClose,
  children,
  panelClassName,
  titleId,
  descriptionId,
  closeOnBackdrop = true
}: ModalShellProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const overlay = overlayRef.current;
    const visualViewport = window.visualViewport;
    const scrollY = window.scrollY;
    const body = document.body;
    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow
    };

    const syncVisualViewport = () => {
      if (!overlay) return;

      // Use the document's current layout viewport as the hard limit. During
      // mobile keyboard/viewport transitions, visualViewport and innerHeight can
      // temporarily retain the previous size after the CSS viewport has resized.
      const offsetTop = Math.max(0, visualViewport?.offsetTop ?? 0);
      const layoutHeight = Math.max(0, document.documentElement.clientHeight - offsetTop);
      const visualHeight = Math.max(0, visualViewport?.height ?? layoutHeight);
      const availableHeight = Math.min(visualHeight, layoutHeight);

      overlay.style.setProperty('--vault-visual-height', `${availableHeight}px`);
      overlay.style.setProperty('--vault-visual-offset-top', `${offsetTop}px`);
    };

    syncVisualViewport();
    visualViewport?.addEventListener('resize', syncVisualViewport);
    visualViewport?.addEventListener('scroll', syncVisualViewport);
    window.addEventListener('resize', syncVisualViewport);

    // Lock the document behind the dialog without losing its scroll position on iOS Safari.
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
    body.style.overflow = 'hidden';

    const focusPanel = window.requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel) return;

      // Do not summon the software keyboard just because a sheet opened on a touch device.
      if (window.matchMedia('(pointer: coarse)').matches) {
        panel.focus({ preventScroll: true });
        return;
      }

      const initial = panel.querySelector<HTMLElement>('[data-autofocus]') ??
        panel.querySelector<HTMLElement>(
          'input:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
      (initial ?? panel).focus({ preventScroll: true });
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], area[href], input:not([disabled]):not([type="hidden"]), button:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )).filter((element) =>
        !element.hasAttribute('hidden') &&
        !element.closest('[inert], [aria-hidden="true"]') &&
        element.getClientRects().length > 0
      );

      if (focusable.length === 0) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeIndex = focusable.indexOf(document.activeElement as HTMLElement);

      if (activeIndex === -1) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && activeIndex === 0) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeIndex === focusable.length - 1) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusPanel);
      document.removeEventListener('keydown', handleKeyDown);
      visualViewport?.removeEventListener('resize', syncVisualViewport);
      visualViewport?.removeEventListener('scroll', syncVisualViewport);
      window.removeEventListener('resize', syncVisualViewport);

      body.style.position = previousBodyStyles.position;
      body.style.top = previousBodyStyles.top;
      body.style.left = previousBodyStyles.left;
      body.style.right = previousBodyStyles.right;
      body.style.width = previousBodyStyles.width;
      body.style.overflow = previousBodyStyles.overflow;
      window.scrollTo(0, scrollY);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className={`vault-modal-overlay fixed inset-0 z-50 flex items-end justify-center bg-[#302b24]/35 p-0 backdrop-blur-[3px] md:items-center md:p-4 ${closing ? "vault-modal-overlay--exiting" : ""}`}
      onMouseDown={(event) => {
        if (!closing && closeOnBackdrop && event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        className={`vault-modal-panel ${closing ? "vault-modal-panel--exiting" : ""} ${panelClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

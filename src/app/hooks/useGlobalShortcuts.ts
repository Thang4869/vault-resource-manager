import { useEffect } from 'react';

interface UseGlobalShortcutsOptions {
  onOpenCommandPalette: () => void;
  onToggleSidebar: () => void;
}

export function useGlobalShortcuts({
  onOpenCommandPalette,
  onToggleSidebar
}: UseGlobalShortcutsOptions): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenCommandPalette();
      } else if ((event.ctrlKey || event.metaKey) && event.key === '\\') {
        event.preventDefault();
        onToggleSidebar();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenCommandPalette, onToggleSidebar]);
}

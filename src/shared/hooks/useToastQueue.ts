import { useCallback, useState } from 'react';
import { ToastMessage } from '../types/toast';

export function useToastQueue() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback((
    type: ToastMessage['type'],
    message: string,
    action?: { label: string; onAction: () => void | Promise<void> }
  ) => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((current) => [...current, {
      id,
      type,
      message,
      actionLabel: action?.label,
      onAction: action?.onAction
    }]);

    window.setTimeout(() => {
      setToasts((current) => current.map((toast) =>
        toast.id === id ? { ...toast, isExiting: true } : toast
      ));
      window.setTimeout(() => {
        setToasts((current) => current.filter((toast) => toast.id !== id));
      }, 160);
    }, action ? 5000 : 3500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((current) => current.map((toast) =>
      toast.id === id ? { ...toast, isExiting: true } : toast
    ));
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 160);
  }, []);

  return { toasts, pushToast, dismissToast };
}

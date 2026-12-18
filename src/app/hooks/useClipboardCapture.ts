import { useEffect } from 'react';
import { CreateResourceInput } from '../../domain/types';
import { ToastMessage } from '../../shared/types/toast';
import { ClipboardSmartParser } from '../../services/ClipboardSmartParser';

interface UseClipboardCaptureOptions {
  createResource: (input: CreateResourceInput) => Promise<unknown>;
  pushToast: (
    type: ToastMessage['type'],
    message: string
  ) => void;
}

export function useClipboardCapture({ createResource, pushToast }: UseClipboardCaptureOptions): void {
  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      const target = event.target;
      const isQuickCapture = target instanceof HTMLElement &&
        target.hasAttribute('data-quick-capture-input');
      const isTextEntry = target instanceof HTMLElement && (
        target.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
      );

      const clipboardData = event.clipboardData;
      const image = Array.from(clipboardData?.files ?? []).find((file) => file.type.startsWith('image/')) ??
        Array.from(clipboardData?.items ?? [])
          .map((item) => item.type.startsWith('image/') ? item.getAsFile() : null)
          .find((file): file is File => file !== null);

      if (image && (!isTextEntry || isQuickCapture)) {
        event.preventDefault();
        void ClipboardSmartParser.parseImageBlob(image)
          .then((input) => createResource(input))
          .catch((error: unknown) => pushToast(
            'error',
            error instanceof Error ? error.message : 'Không thể lưu ảnh clipboard.'
          ));
        return;
      }

      if (isTextEntry) return;
      const input = ClipboardSmartParser.parse(clipboardData?.getData('text/plain') ?? '');
      if (!input) return;
      event.preventDefault();
      void createResource(input).catch((error: unknown) => pushToast(
        'error',
        error instanceof Error ? error.message : 'Không thể lưu nội dung clipboard.'
      ));
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [createResource, pushToast]);
}

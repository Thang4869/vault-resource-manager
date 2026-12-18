import { useEffect } from 'react';
import { CreateResourceInput } from '../../domain/types';
import { ToastMessage } from '../../components/common/ToastContainer';
import { ClipboardSmartParser } from '../../utils/ClipboardSmartParser';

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
      if (target instanceof HTMLElement && (
        target.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
      )) return;

      const clipboardData = event.clipboardData;
      const image = Array.from(clipboardData?.files ?? []).find((file) => file.type.startsWith('image/')) ??
        Array.from(clipboardData?.items ?? [])
          .map((item) => item.type.startsWith('image/') ? item.getAsFile() : null)
          .find((file): file is File => file !== null);

      if (image) {
        event.preventDefault();
        if (image.size > 5 * 1024 * 1024) {
          pushToast('error', 'Ảnh tối đa 5 MB.');
          return;
        }

        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result !== 'string') return;
          void createResource({
            type: 'image',
            title: image.name.replace(/\.[^.]+$/, '') || 'Ảnh từ clipboard',
            dataUrl: reader.result,
            mimeType: image.type,
            sizeBytes: image.size
          }).catch((error: unknown) => pushToast(
            'error',
            error instanceof Error ? error.message : 'Không thể lưu ảnh clipboard.'
          ));
        };
        reader.onerror = () => pushToast('error', 'Không thể đọc ảnh clipboard.');
        reader.readAsDataURL(image);
        return;
      }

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

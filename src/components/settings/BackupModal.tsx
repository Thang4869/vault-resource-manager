import { useState } from 'react';
import { Download, FileCode2, ShieldCheck, Upload, X } from 'lucide-react';
import { RestoreMode, RestoreReport } from '../../domain/types';
import { vaultServices } from '../../services/ServiceContainer';
import { ModalShell } from '../common/ModalShell';
import { useModalCloseTransition } from '../../hooks/useModalCloseTransition';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
  onRestore: (rawJson: string, mode: RestoreMode) => Promise<RestoreReport>;
  onNotify: (type: 'success' | 'error' | 'info', msg: string) => void;
}

export function BackupModal({ open, onClose, onRestore, onNotify }: BackupModalProps) {
  const { isClosing, requestClose } = useModalCloseTransition(onClose);
  const [mode, setMode] = useState<RestoreMode>('merge');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const triggerDownload = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    // Delay revocation so Safari has time to begin the download.
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleExportJson = async () => {
    setBusy(true);
    try {
      const payload = await vaultServices.backupService.exportBackup();
      const dateStr = new Date().toISOString().slice(0, 10);
      triggerDownload(JSON.stringify(payload, null, 2), `vault-backup-${dateStr}.json`, 'application/json');
      onNotify('success', 'Đã xuất tệp sao lưu JSON kèm mã kiểm tra toàn vẹn.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Lỗi khi xuất sao lưu.');
    } finally {
      setBusy(false);
    }
  };

  const handleExportCss = async () => {
    setBusy(true);
    try {
      const css = await vaultServices.backupService.exportColorsAsCss();
      triggerDownload(css, 'vault-colors.css', 'text/css');
      onNotify('success', 'Đã xuất bảng màu sang CSS Variables.');
    } catch {
      onNotify('error', 'Không thể xuất CSS.');
    } finally {
      setBusy(false);
    }
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    setBusy(true);
    try {
      await onRestore(await file.text(), mode);
      requestClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Tệp sao lưu không hợp lệ.');
    } finally {
      setBusy(false);
    }
  };

  const buttonClass = 'paper-button inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-medium disabled:cursor-wait disabled:opacity-50';

  return (
    <ModalShell
      open={open}
      onClose={busy ? () => undefined : requestClose}
      closing={isClosing}
      closeOnBackdrop={!busy}
      titleId="backup-modal-title"
      panelClassName="vault-modal-panel--sheet max-h-[94dvh] w-full max-w-lg overflow-y-auto rounded-t-[28px] border border-[var(--vault-glass-border)] bg-[var(--vault-glass-strong)] p-5 text-[var(--vault-ink)] shadow-2xl safe-pb md:rounded-[28px] md:p-7"
    >
      <section>
        <header className="flex items-center justify-between border-b border-[var(--vault-line)] pb-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--vault-muted)]">Giữ an toàn những điều đã lưu</p>
            <h2 id="backup-modal-title" className="mt-1 flex items-center gap-2 font-serif text-xl font-semibold text-[var(--vault-ink)]">
              <ShieldCheck className="h-5 w-5 text-[var(--vault-accent)]" /> Sao lưu & khôi phục
            </h2>
          </div>
          <button type="button" onClick={requestClose} disabled={busy} aria-label="Đóng cửa sổ sao lưu"
            className="paper-button rounded-xl p-2 text-[var(--vault-muted)] hover:bg-[var(--vault-accent-soft)] disabled:opacity-40"><X className="h-5 w-5" /></button>
        </header>

        <div className="mt-5 space-y-4">
          <section className="rounded-2xl border border-[var(--vault-glass-border)] bg-[var(--vault-glass)] p-4">
            <h3 className="font-serif text-base font-semibold text-[var(--vault-ink)]">Xuất dữ liệu</h3>
            <p className="mt-1.5 text-xs leading-5 text-[var(--vault-secondary)]">
              Dữ liệu được lưu trên thiết bị (IndexedDB). Tạo bản sao lưu JSON định kỳ để chuyển dữ liệu giữa iPhone và máy tính.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button type="button" disabled={busy} onClick={handleExportJson}
                className={`${buttonClass} bg-[var(--vault-accent)] text-white`}>
                <Download className="h-4 w-4" /> Tải bản sao lưu JSON
              </button>
              <button type="button" disabled={busy} onClick={handleExportCss}
                className={`${buttonClass} border border-[var(--vault-glass-border)] bg-[var(--vault-glass-strong)] text-[var(--vault-secondary)]`}>
                <FileCode2 className="h-4 w-4" /> Xuất bảng màu CSS
              </button>
            </div>
          </section>

          <section className="rounded-2xl border border-[var(--vault-glass-border)] bg-[var(--vault-glass)] p-4">
            <h3 className="font-serif text-base font-semibold text-[var(--vault-ink)]">Khôi phục dữ liệu</h3>
            <p className="mt-1.5 text-xs leading-5 text-[var(--vault-secondary)]">Chọn cách xử lý dữ liệu hiện có trước khi nhập bản sao lưu.</p>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button type="button" disabled={busy} onClick={() => setMode('merge')} aria-pressed={mode === 'merge'}
                className={`paper-button rounded-xl border px-3 py-3 text-left transition ${mode === 'merge' ? 'border-[var(--vault-accent)] bg-[var(--vault-accent-soft)] text-[var(--vault-ink)] ring-2 ring-[var(--vault-accent-soft)]' : 'border-[var(--vault-glass-border)] bg-[var(--vault-glass-strong)] text-[var(--vault-secondary)] hover:bg-[var(--vault-glass)]'}`}>
                <span className="block text-xs font-semibold">Gộp dữ liệu</span>
                <span className="mt-1 block text-[11px] leading-4 opacity-75">Giữ ghi chú hiện tại, chỉ thêm mục mới.</span>
              </button>
              <button type="button" disabled={busy} onClick={() => setMode('replace')} aria-pressed={mode === 'replace'}
                className={`paper-button rounded-xl border px-3 py-3 text-left transition ${mode === 'replace' ? 'border-[var(--vault-accent)] bg-[var(--vault-accent-soft)] text-[var(--vault-ink)] ring-2 ring-[var(--vault-accent-soft)]' : 'border-[var(--vault-glass-border)] bg-[var(--vault-glass-strong)] text-[var(--vault-secondary)] hover:bg-[var(--vault-glass)]'}`}>
                <span className="block text-xs font-semibold">Thay thế toàn bộ</span>
                <span className="mt-1 block text-[11px] leading-4 opacity-75">Thay dữ liệu hiện tại bằng bản sao lưu.</span>
              </button>
            </div>
            {mode === 'replace' && <p className="mt-3 rounded-xl bg-[var(--vault-accent-soft)] px-3 py-2 text-[11px] leading-5 text-[var(--vault-secondary)]">Lưu ý: dữ liệu hiện tại sẽ bị thay thế. VAULT sẽ tạo snapshot an toàn trước khi khôi phục.</p>}
            <label className={`paper-button mt-4 flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--vault-glass-border)] bg-[var(--vault-glass-strong)] px-4 py-4 text-xs font-medium text-[var(--vault-secondary)] hover:border-[var(--vault-accent)] ${busy ? 'pointer-events-none opacity-50' : ''}`}>
              <Upload className="h-4 w-4" />
              <span>{busy ? 'Đang xử lý...' : 'Chọn tệp vault-backup-*.json'}</span>
              <input type="file" accept=".json,application/json" disabled={busy} className="sr-only"
                onChange={(event) => { void handleImportFile(event.target.files?.[0]); event.currentTarget.value = ''; }} />
            </label>
            {error && <p role="alert" className="mt-3 rounded-xl bg-[#f8e9e5] px-3 py-2 text-xs leading-5 text-[#a34e55]">{error}</p>}
          </section>
        </div>
      </section>
    </ModalShell>
  );
}

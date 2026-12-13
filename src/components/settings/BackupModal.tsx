import { useState } from 'react';
import { Download, FileCode2, ShieldCheck, Upload, X } from 'lucide-react';
import { RestoreMode, RestoreReport } from '../../domain/types';
import { vaultServices } from '../../services/ServiceContainer';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
  onRestore: (rawJson: string, mode: RestoreMode) => Promise<RestoreReport>;
  onNotify: (type: 'success' | 'error' | 'info', msg: string) => void;
}

export function BackupModal({ open, onClose, onRestore, onNotify }: BackupModalProps) {
  const [mode, setMode] = useState<RestoreMode>('merge');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const triggerDownload = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportJson = async () => {
    setBusy(true);
    try {
      const payload = await vaultServices.backupService.exportBackup();
      const dateStr = new Date().toISOString().slice(0, 10);
      triggerDownload(
        JSON.stringify(payload, null, 2),
        `vault-backup-${dateStr}.json`,
        'application/json'
      );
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
      const text = await file.text();
      await onRestore(text, mode);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Tệp sao lưu không hợp lệ.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/70 backdrop-blur-sm p-0 md:p-4">
      <div className="w-full max-w-lg rounded-t-3xl md:rounded-2xl border border-slate-800 bg-[#111827] p-5 md:p-6 shadow-2xl safe-pb">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <h2 className="text-base font-semibold text-white">Backup, Export & Restore</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-5">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
            <h3 className="text-sm font-medium text-white">Xuất dữ liệu (Export / Backup)</h3>
            <p className="text-xs text-slate-400">
              Dữ liệu được lưu hoàn toàn trên thiết bị của bạn (IndexedDB). Hãy sao lưu định kỳ để chuyển giữa iPhone và Windows.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                disabled={busy}
                onClick={handleExportJson}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-500 transition"
              >
                <Download className="h-4 w-4" />
                Tải Backup JSON
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={handleExportCss}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700 transition"
              >
                <FileCode2 className="h-4 w-4 text-cyan-400" />
                Xuất mã màu CSS
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
            <h3 className="text-sm font-medium text-white">Khôi phục dữ liệu (Import / Restore)</h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMode('merge')}
                className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                  mode === 'merge'
                    ? 'border-indigo-500 bg-indigo-500/15 text-indigo-200'
                    : 'border-slate-700 text-slate-400 hover:text-white'
                }`}
              >
                <p className="font-semibold">Gộp dữ liệu (Merge)</p>
                <p className="text-[11px] opacity-80 mt-0.5">Giữ dữ liệu cũ, thêm mục mới</p>
              </button>
              <button
                type="button"
                onClick={() => setMode('replace')}
                className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                  mode === 'replace'
                    ? 'border-rose-500 bg-rose-500/15 text-rose-200'
                    : 'border-slate-700 text-slate-400 hover:text-white'
                }`}
              >
                <p className="font-semibold">Thay thế (Replace)</p>
                <p className="text-[11px] opacity-80 mt-0.5">Ghi đè toàn bộ từ bản sao lưu</p>
              </button>
            </div>

            <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-700 bg-slate-950/60 px-4 py-4 text-xs text-slate-300 cursor-pointer hover:border-indigo-500 transition">
              <Upload className="h-4 w-4 text-indigo-400" />
              <span>Chọn tệp vault-backup-*.json để khôi phục</span>
              <input
                type="file"
                accept=".json,application/json"
                className="hidden"
                onChange={(e) => handleImportFile(e.target.files?.[0])}
              />
            </label>

            {error && <p className="text-xs text-rose-400">{error}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

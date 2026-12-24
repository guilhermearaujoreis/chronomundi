import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileJson,
  Upload,
  X,
} from 'lucide-react';
import { useLocale } from '../../i18n/useLocale';
import { formatNumber } from '../../i18n/messages';
import { useGameStore } from '../../store/useGameStore';

export interface BackupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function readFileAsText(file: File): Promise<string> {
  if (typeof file.text === 'function') {
    return file.text();
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () =>
      reject(reader.error ?? new Error('Falha ao ler arquivo'));
    reader.readAsText(file);
  });
}

export const BackupModal: React.FC<BackupModalProps> = ({ isOpen, onClose }) => {
  const { locale, t } = useLocale();
  const { xp, streak, dailyRecords, knowledgeById, exportBackupJson, importBackupJson } =
    useGameStore();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pasteJson, setPasteJson] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    messagePt: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setFeedback(null);
      setPasteJson('');
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const daysPlayedCount = Object.keys(dailyRecords).length;
  const studiedEntitiesCount = Object.keys(knowledgeById).length;

  const handleDownloadBackup = () => {
    try {
      const jsonContent = exportBackupJson();
      const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const today = new Date().toISOString().slice(0, 10);
      const a = document.createElement('a');
      a.href = url;
      a.download = `chronomundi-backup-${today}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setFeedback({
        type: 'success',
        messagePt: t('backup.exportSuccess', { date: today }),
      });
    } catch {
      setFeedback({
        type: 'error',
        messagePt: t('backup.exportError'),
      });
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const content = await readFileAsText(file);
      const result = importBackupJson(content);
      if (result.success) {
        setFeedback({
          type: 'success',
          messagePt: t('backup.importFileSuccess', { name: file.name }),
        });
        setPasteJson('');
      } else {
        setFeedback({
          type: 'error',
          messagePt: result.errorPt ?? t('backup.importFileDefaultError'),
        });
      }
    } catch {
      setFeedback({
        type: 'error',
        messagePt: t('backup.importReadError'),
      });
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleImportFromText = () => {
    const result = importBackupJson(pasteJson);
    if (result.success) {
      setFeedback({
        type: 'success',
        messagePt: t('backup.importTextSuccess'),
      });
      setPasteJson('');
    } else {
      setFeedback({
        type: 'error',
        messagePt: result.errorPt ?? t('backup.importTextDefaultError'),
      });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="backup-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1120]/80 p-4 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-[#2a3852] bg-[#162032] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#2a3852] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1e3a8a] text-blue-200">
              <FileJson className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="backup-modal-title"
                className="text-lg font-bold text-slate-100"
              >
                {t('backup.title')}
              </h2>
              <p className="text-xs text-slate-400">
                {t('backup.subtitle')}
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label={t('backup.closeAria')}
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-[#1e293b] hover:text-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Resumo atual */}
        <div className="mt-4 grid grid-cols-3 gap-2.5 rounded-xl border border-[#2a3852] bg-[#0f172a] p-3 text-center">
          <div>
            <p className="tabular-nums text-base font-bold text-[#f59e0b]">
              {formatNumber(xp, locale)} {t('common.xp')}
            </p>
            <p className="text-[11px] text-slate-400">{t('backup.totalXp')}</p>
          </div>
          <div>
            <p className="tabular-nums text-base font-bold text-[#22c55e]">
              {daysPlayedCount}
            </p>
            <p className="text-[11px] text-slate-400">{t('backup.daysPlayed')}</p>
          </div>
          <div>
            <p className="tabular-nums text-base font-bold text-[#7c3aed]">
              {studiedEntitiesCount}
            </p>
            <p className="text-[11px] text-slate-400">{t('backup.territoriesOnMap')}</p>
          </div>
        </div>
        <p className="mt-1.5 text-center text-[11px] text-slate-400 tabular-nums">
          {t('backup.streaksSummary', {
            mCur: streak.modern.current,
            mMax: streak.modern.max,
            hCur: streak.historical.current,
            hMax: streak.historical.max,
          })}
        </p>

        {/* Exportar */}
        <div className="mt-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            {t('backup.exportSection')}
          </h3>
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            <Download className="h-4 w-4" />
            {t('backup.exportBtn')}
          </button>
        </div>

        {/* Importar */}
        <div className="mt-5 border-t border-[#2a3852] pt-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            {t('backup.importSection')}
          </h3>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-[#2a3852] bg-[#1e293b] px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-[#2563eb] hover:bg-[#1e3a8a]/50"
          >
            <Upload className="h-4 w-4 text-blue-400" />
            {t('backup.selectFileBtn')}
          </button>

          <details className="mt-3 rounded-xl border border-[#2a3852] bg-[#0f172a] p-2.5">
            <summary className="cursor-pointer text-xs font-medium text-slate-300">
              {t('backup.pasteSummary')}
            </summary>
            <textarea
              rows={4}
              value={pasteJson}
              onChange={(e) => setPasteJson(e.target.value)}
              placeholder='{"app": "ChronoMundi", "schemaVersion": 1, ...}'
              aria-label={t('backup.pasteAria')}
              className="mt-2 w-full rounded-lg border border-[#2a3852] bg-[#162032] p-2 font-mono text-xs text-slate-200 placeholder-slate-500 focus:border-[#2563eb] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleImportFromText}
              disabled={!pasteJson.trim()}
              className="mt-2 w-full rounded-lg bg-[#1e3a8a] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2563eb] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t('backup.restoreBtn')}
            </button>
          </details>
        </div>

        {feedback && (
          <div
            role="status"
            className={`mt-4 flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
              feedback.type === 'success'
                ? 'border-[#22c55e]/40 bg-[#22c55e]/10 text-[#84cc16]'
                : 'border-[#ef4444]/40 bg-[#ef4444]/10 text-red-300'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22c55e]" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ef4444]" />
            )}
            <span>{feedback.messagePt}</span>
          </div>
        )}
      </div>
    </div>
  );
};

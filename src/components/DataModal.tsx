import React, { useRef, useState } from 'react';
import { Download, Trash2, Upload, X } from 'lucide-react';
import { LocalProgressState } from '../types/salescue';
import { UiTranslationPack } from '../i18n/types';
import { exportProgressJson, parseImportedProgressJson } from '../utils/storage';

interface DataModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: LocalProgressState;
  text: UiTranslationPack;
  onImport: (next: LocalProgressState) => void;
  onClearMistakes: () => void;
  onResetAll: () => void;
}

export const DataModal: React.FC<DataModalProps> = ({
  isOpen,
  onClose,
  progress,
  text,
  onImport,
  onClearMistakes,
  onResetAll,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'ok' | 'err';
    msg: string;
  } | null>(null);

  if (!isOpen) return null;

  const accuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;

  const handleExport = () => {
    const json = exportProgressJson(progress);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `salescue-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseImportedProgressJson(content);
      if (parsed) {
        onImport(parsed);
        setStatusMessage({ type: 'ok', msg: text.dataModal.importSuccess });
      } else {
        setStatusMessage({ type: 'err', msg: text.dataModal.importError });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="data-modal-title"
    >
      <div className="w-full max-w-2xl rounded-xl bg-white border border-[#E2E8F0] shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E2E8F0]">
          <h2 id="data-modal-title" className="text-base font-bold text-[#0F172A]">
            {text.dataModal.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={text.dataModal.close}
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {/* Cumulative stats */}
          <div>
            <h3 className="text-xs font-semibold tracking-wide text-[#64748B] mb-3">
              {text.dataModal.statsTitle}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                <div className="text-xs text-[#64748B]">{text.dataModal.roundsPlayed}</div>
                <div className="mt-1 text-lg font-bold text-[#0F172A] font-mono-tabular">
                  {progress.totalRounds}
                </div>
              </div>
              <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                <div className="text-xs text-[#64748B]">{text.dataModal.bestScore}</div>
                <div className="mt-1 text-lg font-bold text-[#1E40AF] font-mono-tabular">
                  {progress.bestScore}
                </div>
              </div>
              <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                <div className="text-xs text-[#64748B]">{text.dataModal.bestStreak}</div>
                <div className="mt-1 text-lg font-bold text-[#D97706] font-mono-tabular">
                  {progress.maxStreak}
                </div>
              </div>
              <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                <div className="text-xs text-[#64748B]">{text.dataModal.overallAccuracy}</div>
                <div className="mt-1 text-lg font-bold text-[#059669] font-mono-tabular">
                  {accuracy}%
                </div>
              </div>
            </div>
          </div>

          {/* Duel History */}
          <div>
            <h3 className="text-xs font-semibold tracking-wide text-[#64748B] mb-3">
              {text.dataModal.duelHistoryTitle}
            </h3>
            {progress.duelHistory.length === 0 ? (
              <p className="text-sm text-[#64748B]">{text.dataModal.noDuelsYet}</p>
            ) : (
              <div className="border border-[#E2E8F0] rounded-lg overflow-x-auto">
                <table className="w-full text-xs text-start border-collapse">
                  <thead>
                    <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
                      <th className="py-2 px-3 text-start">{text.challenge.challengerLabel}</th>
                      <th className="py-2 px-3 text-end">{text.challenge.youLabel}</th>
                      <th className="py-2 px-3 text-end">{text.challenge.challengerLabel}</th>
                      <th className="py-2 px-3 text-end">{text.hud.timeLabel}</th>
                      <th className="py-2 px-3 text-end">{text.challenge.deltaLabel}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9] font-mono-tabular">
                    {progress.duelHistory.slice(0, 8).map((d) => (
                      <tr key={d.id}>
                        <td className="py-2 px-3 font-sans font-medium text-[#0F172A]">
                          {d.challengerName}
                        </td>
                        <td className="py-2 px-3 text-end text-[#1E40AF] font-semibold">
                          {d.yourScore}
                        </td>
                        <td className="py-2 px-3 text-end text-[#475569]">
                          {d.challengerScore}
                        </td>
                        <td className="py-2 px-3 text-end text-[#475569]">
                          {d.yourSeconds}s / {d.challengerSeconds}s
                        </td>
                        <td
                          className={`py-2 px-3 text-end font-semibold ${
                            d.outcome === 'won'
                              ? 'text-[#059669]'
                              : d.outcome === 'tied'
                              ? 'text-[#D97706]'
                              : 'text-[#DC2626]'
                          }`}
                        >
                          {d.outcome === 'won'
                            ? text.challenge.duelOutcomeWon
                            : d.outcome === 'tied'
                            ? text.challenge.duelOutcomeTied
                            : text.challenge.duelOutcomeBehind}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {statusMessage && (
            <div
              className={`rounded-lg px-4 py-2.5 text-xs font-medium ${
                statusMessage.type === 'ok'
                  ? 'bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]'
                  : 'bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA]'
              }`}
            >
              {statusMessage.msg}
            </div>
          )}

          {/* Export / Import / Reset Controls */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#E2E8F0]">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{text.dataModal.exportJson}</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{text.dataModal.importJson}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleFileChange}
              className="hidden"
            />

            {progress.mistakes.length > 0 && (
              <button
                type="button"
                onClick={onClearMistakes}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#334155] border border-[#CBD5E1] hover:bg-[#F8FAFC] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>{text.dataModal.clearMistakes}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#DC2626] border border-[#FECACA] hover:bg-[#FEF2F2] rounded-lg transition-colors ms-auto whitespace-nowrap shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{text.dataModal.resetAll}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

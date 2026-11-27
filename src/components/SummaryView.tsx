import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  Printer,
  RotateCcw,
  Swords,
  Trophy,
  Minus,
} from 'lucide-react';
import {
  AnswerRecord,
  CategoryId,
  ChallengePayload,
  DifficultyId,
  LangCode,
  ResolvedScenario,
} from '../types/salescue';
import { UiTranslationPack } from '../i18n/types';
import { buildChallengeShareUrl, buildWhatsAppShareUrl } from '../utils/challengeCodec';

interface SummaryViewProps {
  text: UiTranslationPack;
  lang: LangCode;
  category: CategoryId;
  difficulty: DifficultyId;
  playerName: string;
  scenarios: ResolvedScenario[];
  answers: AnswerRecord[];
  totalScore: number;
  maxStreak: number;
  elapsedSeconds: number;
  activeChallenge: ChallengePayload | null;
  queuedMistakesCount: number;
  notes: string;
  onUpdateNotes: (notes: string) => void;
  onRestartRound: () => void;
  onPracticeMistakes: () => void;
  onSendRematch: () => void;
}

export const SummaryView: React.FC<SummaryViewProps> = ({
  text,
  lang,
  category,
  difficulty,
  playerName,
  scenarios,
  answers,
  totalScore,
  maxStreak,
  elapsedSeconds,
  activeChallenge,
  queuedMistakesCount,
  notes,
  onUpdateNotes,
  onRestartRound,
  onPracticeMistakes,
  onSendRematch,
}) => {
  const [copied, setCopied] = useState(false);

  const totalCount = scenarios.length;
  const correctCount = answers.filter((a) => a.correct).length;
  const accuracyPct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  const outgoingPayload: ChallengePayload = {
    v: 1,
    s: scenarios.map((s) => s.id),
    cat: category,
    diff: difficulty,
    lang,
    pts: totalScore,
    ok: correctCount,
    n: totalCount,
    str: maxStreak,
    sec: Math.max(1, elapsedSeconds),
    name: playerName.trim() || 'Challenger',
  };

  const shareUrl = buildChallengeShareUrl(outgoingPayload);
  const whatsAppMessage = text.challenge.whatsAppTemplate
    .replace('{cat}', text.categories[category])
    .replace('{diff}', text.difficulties[difficulty])
    .replace('{pts}', String(totalScore))
    .replace('{ok}', String(correctCount))
    .replace('{n}', String(totalCount))
    .replace('{str}', String(maxStreak))
    .replace('{sec}', String(Math.max(1, elapsedSeconds)))
    .replace('{url}', shareUrl);
  const whatsAppHref = buildWhatsAppShareUrl(whatsAppMessage);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback if unavailable
    }
  };

  const duelOutcome: 'won' | 'tied' | 'lost' | null = activeChallenge
    ? totalScore > activeChallenge.pts
      ? 'won'
      : totalScore < activeChallenge.pts
      ? 'lost'
      : elapsedSeconds < activeChallenge.sec
      ? 'won'
      : elapsedSeconds > activeChallenge.sec
      ? 'lost'
      : 'tied'
    : null;

  const missedPairs = answers
    .map((ans, idx) => ({ ans, scenario: scenarios[idx] }))
    .filter((item) => item.scenario && !item.ans.correct);

  return (
    <div className="space-y-6">
      {/* Main Score & Duel Summary Card */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 print-card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
          <div>
            <h2 className="text-xl font-bold text-[#0F172A] tracking-tight">
              {text.summary.title}
            </h2>
            <p className="mt-1 text-sm text-[#475569]">{text.summary.subtitle}</p>
          </div>

          {duelOutcome && (
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide whitespace-nowrap shrink-0 ${
                duelOutcome === 'won'
                  ? 'bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]'
                  : duelOutcome === 'tied'
                  ? 'bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]'
                  : 'bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA]'
              }`}
            >
              {duelOutcome === 'won' && <Trophy className="w-4 h-4" aria-hidden="true" />}
              {duelOutcome === 'tied' && <Minus className="w-4 h-4" aria-hidden="true" />}
              {duelOutcome === 'lost' && <AlertCircle className="w-4 h-4" aria-hidden="true" />}
              <span>
                {duelOutcome === 'won'
                  ? text.challenge.duelOutcomeWon
                  : duelOutcome === 'tied'
                  ? text.challenge.duelOutcomeTied
                  : text.challenge.duelOutcomeBehind}
              </span>
            </div>
          )}
        </div>

        {/* 4 KPI Metrics (tabular-nums) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-5 border-b border-[#E2E8F0]">
          <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-4">
            <div className="text-xs font-medium text-[#64748B]">{text.summary.finalScore}</div>
            <div className="mt-1 text-2xl font-bold text-[#1E40AF] font-mono-tabular">
              {totalScore}
            </div>
          </div>

          <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-4">
            <div className="text-xs font-medium text-[#64748B]">{text.summary.accuracy}</div>
            <div className="mt-1 text-2xl font-bold text-[#059669] font-mono-tabular">
              {correctCount}/{totalCount} ({accuracyPct}%)
            </div>
          </div>

          <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-4">
            <div className="text-xs font-medium text-[#64748B]">{text.summary.maxStreak}</div>
            <div className="mt-1 text-2xl font-bold text-[#D97706] font-mono-tabular">
              {maxStreak}
            </div>
          </div>

          <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-4">
            <div className="text-xs font-medium text-[#64748B]">{text.summary.elapsed}</div>
            <div className="mt-1 text-2xl font-bold text-[#0F172A] font-mono-tabular">
              {elapsedSeconds}s
            </div>
          </div>
        </div>

        {/* Direct Duel Head-to-Head Comparison */}
        {activeChallenge && (
          <div className="py-5 border-b border-[#E2E8F0] overflow-x-auto">
            <table className="w-full text-sm text-start border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-xs font-semibold text-[#64748B]">
                  <th className="py-2 pe-4 text-start">{text.challenge.metricLabel}</th>
                  <th className="py-2 px-4 text-end">{text.challenge.youLabel}</th>
                  <th className="py-2 px-4 text-end">
                    {activeChallenge.name || text.challenge.challengerLabel}
                  </th>
                  <th className="py-2 ps-4 text-end">{text.challenge.deltaLabel}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] font-mono-tabular">
                <tr>
                  <td className="py-2.5 pe-4 font-sans font-medium text-[#0F172A]">
                    {text.hud.scoreLabel}
                  </td>
                  <td className="py-2.5 px-4 text-end font-semibold text-[#1E40AF]">
                    {totalScore}
                  </td>
                  <td className="py-2.5 px-4 text-end text-[#475569]">{activeChallenge.pts}</td>
                  <td
                    className={`py-2.5 ps-4 text-end font-semibold ${
                      totalScore >= activeChallenge.pts ? 'text-[#059669]' : 'text-[#DC2626]'
                    }`}
                  >
                    {totalScore - activeChallenge.pts >= 0 ? '+' : ''}
                    {totalScore - activeChallenge.pts}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pe-4 font-sans font-medium text-[#0F172A]">
                    {text.hud.correctLabel}
                  </td>
                  <td className="py-2.5 px-4 text-end font-semibold text-[#0F172A]">
                    {correctCount}/{totalCount}
                  </td>
                  <td className="py-2.5 px-4 text-end text-[#475569]">
                    {activeChallenge.ok}/{activeChallenge.n}
                  </td>
                  <td
                    className={`py-2.5 ps-4 text-end font-semibold ${
                      correctCount >= activeChallenge.ok ? 'text-[#059669]' : 'text-[#DC2626]'
                    }`}
                  >
                    {correctCount - activeChallenge.ok >= 0 ? '+' : ''}
                    {correctCount - activeChallenge.ok}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pe-4 font-sans font-medium text-[#0F172A]">
                    {text.summary.maxStreak}
                  </td>
                  <td className="py-2.5 px-4 text-end font-semibold text-[#0F172A]">
                    {maxStreak}
                  </td>
                  <td className="py-2.5 px-4 text-end text-[#475569]">{activeChallenge.str}</td>
                  <td
                    className={`py-2.5 ps-4 text-end font-semibold ${
                      maxStreak >= activeChallenge.str ? 'text-[#059669]' : 'text-[#DC2626]'
                    }`}
                  >
                    {maxStreak - activeChallenge.str >= 0 ? '+' : ''}
                    {maxStreak - activeChallenge.str}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pe-4 font-sans font-medium text-[#0F172A]">
                    {text.summary.elapsed}
                  </td>
                  <td className="py-2.5 px-4 text-end font-semibold text-[#0F172A]">
                    {elapsedSeconds}s
                  </td>
                  <td className="py-2.5 px-4 text-end text-[#475569]">{activeChallenge.sec}s</td>
                  <td
                    className={`py-2.5 ps-4 text-end font-semibold ${
                      elapsedSeconds <= activeChallenge.sec ? 'text-[#059669]' : 'text-[#DC2626]'
                    }`}
                  >
                    {elapsedSeconds - activeChallenge.sec >= 0 ? '+' : ''}
                    {elapsedSeconds - activeChallenge.sec}s
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Action Controls (Challenge on WhatsApp, Copy Link, Rematch, Print, Restart) */}
        <div className="pt-5 flex flex-wrap items-center gap-3 no-print">
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{text.challenge.shareWhatsApp}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1E40AF] bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? (
              <Check className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{copied ? text.challenge.copiedLink : text.challenge.copyLink}</span>
          </button>

          <button
            type="button"
            onClick={onSendRematch}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#B45309] bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#FDE68A] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Swords className="w-4 h-4" aria-hidden="true" />
            <span>{text.challenge.sendRematch}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#334155] bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>{text.controls.printSummary}</span>
          </button>

          {queuedMistakesCount > 0 && (
            <button
              type="button"
              onClick={onPracticeMistakes}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F172A] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>
                {text.summary.practiceMistakes} ({queuedMistakesCount})
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onRestartRound}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{text.controls.newRound}</span>
          </button>
        </div>
      </div>

      {/* Missed Scenarios Review */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 print-card">
        <h3 className="text-base font-bold text-[#0F172A] mb-3">
          {text.summary.reviewMistakesTitle}
        </h3>

        {missedPairs.length === 0 ? (
          <div className="flex items-center gap-2.5 text-sm font-medium text-[#059669]">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{text.summary.noMistakesRound}</span>
          </div>
        ) : (
          <div className="divide-y divide-[#E2E8F0]">
            {missedPairs.map(({ ans, scenario }) => (
              <div key={scenario.id} className="py-4 first:pt-1 last:pb-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#0F172A]">{scenario.title}</span>
                  <span aria-hidden="true">·</span>
                  <span>{text.categories[scenario.category]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{text.difficulties[scenario.difficulty]}</span>
                </div>
                <p className="text-sm text-[#334155]">{scenario.situation}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
                  <div className="rounded-lg bg-[#FEF2F2] border border-[#FECACA] p-3">
                    <div className="font-semibold text-[#B91C1C] mb-1">
                      {text.summary.yourChoice}
                    </div>
                    <div className="text-[#7F1D1D]">
                      {scenario.options[ans.selectedIndex]}
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] p-3">
                    <div className="font-semibold text-[#047857] mb-1">
                      {text.summary.optimalChoice}
                    </div>
                    <div className="text-[#065F46]">
                      {scenario.options[scenario.correctIndex]}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {scenario.impact.summary}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Playbook Notes (localStorage + Print) */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 print-card">
        <div className="flex items-center justify-between gap-2 mb-2">
          <label
            htmlFor="playbook-notes"
            className="text-sm font-bold text-[#0F172A]"
          >
            {text.summary.notesTitle}
          </label>
          <span className="text-xs text-[#64748B]">{text.summary.notesSavedAuto}</span>
        </div>
        <textarea
          id="playbook-notes"
          rows={3}
          value={notes}
          onChange={(e) => onUpdateNotes(e.target.value)}
          placeholder={text.summary.notesPlaceholder}
          className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
        />
      </div>
    </div>
  );
};

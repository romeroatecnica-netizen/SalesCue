import { DuelRecord, LangCode, LocalProgressState, ScenarioId } from '../types/salescue';
import { SCENARIOS_CORE } from '../data/scenariosCore';
import { VALID_LANG_CODES } from '../config/seo';

const STORAGE_KEY = 'salescue_v1_progress';

export const DEFAULT_PROGRESS: LocalProgressState = {
  bestScore: 0,
  maxStreak: 0,
  totalRounds: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  mistakes: [],
  duelHistory: [],
  notes: '',
  playerName: '',
};

const VALID_SCENARIO_IDS = new Set<ScenarioId>(SCENARIOS_CORE.map((s) => s.id));

export function loadProgress(): LocalProgressState {
  if (typeof window === 'undefined') return { ...DEFAULT_PROGRESS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw);
    return sanitizeProgress(parsed);
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(state: LocalProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function sanitizeProgress(input: unknown): LocalProgressState {
  if (!input || typeof input !== 'object') return { ...DEFAULT_PROGRESS };
  const data = input as Record<string, unknown>;

  const num = (v: unknown, fallback = 0): number =>
    typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.round(v) : fallback;

  const mistakes = Array.isArray(data.mistakes)
    ? Array.from(
        new Set(
          data.mistakes.filter(
            (id): id is ScenarioId => typeof id === 'string' && VALID_SCENARIO_IDS.has(id as ScenarioId)
          )
        )
      )
    : [];

  const duelHistory: DuelRecord[] = Array.isArray(data.duelHistory)
    ? data.duelHistory
        .filter((d): d is DuelRecord => Boolean(d && typeof d === 'object'))
        .slice(0, 30)
        .map((d) => ({
          id: typeof d.id === 'string' ? d.id.slice(0, 40) : String(Date.now()),
          dateIso: typeof d.dateIso === 'string' ? d.dateIso : new Date().toISOString(),
          challengerName:
            typeof d.challengerName === 'string' ? d.challengerName.slice(0, 28) : 'Challenger',
          category: d.category || 'all',
          difficulty: d.difficulty || 'competitive',
          yourScore: num(d.yourScore),
          challengerScore: num(d.challengerScore),
          yourCorrect: num(d.yourCorrect),
          total: Math.max(1, num(d.total, 5)),
          yourSeconds: num(d.yourSeconds),
          challengerSeconds: num(d.challengerSeconds),
          outcome: d.outcome === 'won' || d.outcome === 'tied' || d.outcome === 'lost' ? d.outcome : 'tied',
        }))
    : [];

  const preferredLang =
    typeof data.preferredLang === 'string' && VALID_LANG_CODES.has(data.preferredLang as LangCode)
      ? (data.preferredLang as LangCode)
      : undefined;

  return {
    bestScore: num(data.bestScore),
    maxStreak: num(data.maxStreak),
    totalRounds: num(data.totalRounds),
    totalCorrect: num(data.totalCorrect),
    totalAnswered: num(data.totalAnswered),
    mistakes,
    duelHistory,
    notes: typeof data.notes === 'string' ? data.notes.slice(0, 4000) : '',
    playerName: typeof data.playerName === 'string' ? data.playerName.slice(0, 28) : '',
    preferredLang,
  };
}

export function exportProgressJson(state: LocalProgressState): string {
  return JSON.stringify(
    {
      app: 'SalesCue',
      version: 1,
      exportedAt: new Date().toISOString(),
      progress: state,
    },
    null,
    2
  );
}

export function parseImportedProgressJson(jsonText: string): LocalProgressState | null {
  try {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object') return null;
    const candidate = 'progress' in parsed && parsed.progress ? parsed.progress : parsed;
    if (typeof candidate !== 'object' || candidate === null) return null;
    return sanitizeProgress(candidate);
  } catch {
    return null;
  }
}

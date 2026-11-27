import { SCENARIOS_CORE } from '../data/scenariosCore';
import {
  CategoryId,
  ChallengePayload,
  DifficultyId,
  LangCode,
  RoundLength,
  ScenarioCore,
  ScenarioId,
} from '../types/salescue';
import { CANONICAL_ORIGIN, VALID_LANG_CODES } from '../config/seo';

export const HINT_COST_POINTS = 25;

const DIFFICULTY_BASE_POINTS: Record<DifficultyId, number> = {
  foundations: 100,
  competitive: 130,
  executive: 160,
};

export function calculateScenarioScore(
  difficulty: DifficultyId,
  correct: boolean,
  secondsSpent: number,
  streakBefore: number,
  usedHint: boolean
): number {
  const hintPenalty = usedHint ? HINT_COST_POINTS : 0;
  if (!correct) {
    return 0;
  }
  const base = DIFFICULTY_BASE_POINTS[difficulty];
  const speedBonus = Math.max(0, Math.round((45 - Math.min(45, secondsSpent)) * 0.8));
  const streakBonus = streakBefore >= 1 ? Math.min(streakBefore, 5) * 15 : 0;
  return Math.max(10, base + speedBonus + streakBonus - hintPenalty);
}

// Deterministic Mulberry32 PRNG
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  const rand = mulberry32(seed);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildRoundScenarios(
  category: CategoryId,
  difficulty: DifficultyId,
  length: RoundLength,
  mistakes: ScenarioId[],
  seed: number = Date.now()
): ScenarioCore[] {
  const allById = new Map<ScenarioId, ScenarioCore>(SCENARIOS_CORE.map((s) => [s.id, s]));

  if (category === 'mistakes' && mistakes.length > 0) {
    const mistakeScenarios = mistakes
      .map((id) => allById.get(id))
      .filter((s): s is ScenarioCore => Boolean(s));
    const shuffledMistakes = deterministicShuffle(mistakeScenarios, seed);
    if (shuffledMistakes.length >= length) {
      return shuffledMistakes.slice(0, length);
    }
    const usedIds = new Set(shuffledMistakes.map((s) => s.id));
    const fillPool = deterministicShuffle(
      SCENARIOS_CORE.filter((s) => !usedIds.has(s.id) && s.difficulty === difficulty),
      seed + 11
    );
    const secondaryPool = deterministicShuffle(
      SCENARIOS_CORE.filter((s) => !usedIds.has(s.id) && s.difficulty !== difficulty),
      seed + 29
    );
    return [...shuffledMistakes, ...fillPool, ...secondaryPool].slice(0, length);
  }

  const primaryPool = SCENARIOS_CORE.filter((s) => {
    const catOk = category === 'all' || category === 'mistakes' || s.category === category;
    const diffOk = s.difficulty === difficulty;
    return catOk && diffOk;
  });

  const sameCatOtherDiff = SCENARIOS_CORE.filter((s) => {
    const catOk = category === 'all' || category === 'mistakes' || s.category === category;
    return catOk && s.difficulty !== difficulty;
  });

  const otherCatSameDiff = SCENARIOS_CORE.filter((s) => {
    const catOk = category === 'all' || category === 'mistakes' || s.category === category;
    return !catOk && s.difficulty === difficulty;
  });

  const rest = SCENARIOS_CORE.filter((s) => s.category !== category && s.difficulty !== difficulty);

  const ordered = [
    ...deterministicShuffle(primaryPool, seed + 1),
    ...deterministicShuffle(sameCatOtherDiff, seed + 2),
    ...deterministicShuffle(otherCatSameDiff, seed + 3),
    ...deterministicShuffle(rest, seed + 4),
  ];

  const deduped: ScenarioCore[] = [];
  const seen = new Set<ScenarioId>();
  for (const item of ordered) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      deduped.push(item);
    }
    if (deduped.length >= length) break;
  }
  return deduped;
}

export function resolveScenariosFromIds(ids: ScenarioId[]): ScenarioCore[] {
  const byId = new Map<ScenarioId, ScenarioCore>(SCENARIOS_CORE.map((s) => [s.id, s]));
  return ids.map((id) => byId.get(id)).filter((s): s is ScenarioCore => Boolean(s));
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64: string): string {
  const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeChallenge(payload: ChallengePayload): string {
  return toBase64Url(JSON.stringify(payload));
}

export function decodeChallenge(hashOrToken: string): ChallengePayload | null {
  try {
    const clean = hashOrToken.startsWith('#c=')
      ? hashOrToken.slice(3)
      : hashOrToken.startsWith('c=')
      ? hashOrToken.slice(2)
      : hashOrToken;
    if (!clean || clean.length < 8) return null;
    const raw = JSON.parse(fromBase64Url(clean));
    if (!raw || raw.v !== 1 || !Array.isArray(raw.s) || raw.s.length === 0) return null;
    const validIds = new Set(SCENARIOS_CORE.map((s) => s.id));
    const filteredIds = raw.s.filter((id: unknown): id is ScenarioId =>
      typeof id === 'string' && validIds.has(id as ScenarioId)
    );
    if (filteredIds.length === 0) return null;

    const validCategories = new Set<CategoryId>([
      'all',
      'strategy',
      'discovery',
      'objections',
      'closing',
      'mistakes',
    ]);
    const validDiffs = new Set<DifficultyId>(['foundations', 'competitive', 'executive']);

    return {
      v: 1,
      s: filteredIds,
      cat: validCategories.has(raw.cat) ? raw.cat : 'all',
      diff: validDiffs.has(raw.diff) ? raw.diff : 'competitive',
      lang: VALID_LANG_CODES.has(raw.lang) ? raw.lang : 'en',
      pts: typeof raw.pts === 'number' && Number.isFinite(raw.pts) ? Math.max(0, Math.round(raw.pts)) : 0,
      ok: typeof raw.ok === 'number' && Number.isFinite(raw.ok) ? Math.max(0, Math.round(raw.ok)) : 0,
      n: typeof raw.n === 'number' && Number.isFinite(raw.n) ? Math.max(1, Math.round(raw.n)) : filteredIds.length,
      str: typeof raw.str === 'number' && Number.isFinite(raw.str) ? Math.max(0, Math.round(raw.str)) : 0,
      sec: typeof raw.sec === 'number' && Number.isFinite(raw.sec) ? Math.max(1, Math.round(raw.sec)) : 1,
      name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim().slice(0, 28) : 'Challenger',
    };
  } catch {
    return null;
  }
}

export function buildChallengeShareUrl(payload: ChallengePayload): string {
  const token = encodeChallenge(payload);
  const langQuery = payload.lang === 'en' ? '' : `?lang=${payload.lang}`;
  return `${CANONICAL_ORIGIN}/${langQuery}#c=${token}`;
}

export function buildWhatsAppShareUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

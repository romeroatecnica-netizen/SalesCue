export type LangCode = 'en' | 'es' | 'fr' | 'de' | 'pt' | 'ar' | 'hi' | 'ru' | 'zh' | 'ja';

export type CoreCategoryId = 'strategy' | 'discovery' | 'objections' | 'closing';
export type CategoryId = 'all' | CoreCategoryId | 'mistakes';
export type DifficultyId = 'foundations' | 'competitive' | 'executive';
export type RoundLength = 5 | 6 | 8;

export type ScenarioId =
  | 's01' | 's02' | 's03' | 's04' | 's05' | 's06'
  | 's07' | 's08' | 's09' | 's10' | 's11' | 's12'
  | 's13' | 's14' | 's15' | 's16' | 's17' | 's18'
  | 's19' | 's20' | 's21' | 's22' | 's23' | 's24';

export interface FocusVectors {
  strategyWeight: number;
  tacticsWeight: number;
  marginDefense: number;
  trustCapital: number;
}

export interface ScenarioCore {
  id: ScenarioId;
  category: CoreCategoryId;
  difficulty: DifficultyId;
  correctIndex: 0 | 1 | 2 | 3;
  vectors: FocusVectors;
  optionDeltas: [
    { trust: number; margin: number; progression: number },
    { trust: number; margin: number; progression: number },
    { trust: number; margin: number; progression: number },
    { trust: number; margin: number; progression: number }
  ];
}

export interface ScenarioImpact {
  trust: string;
  margin: string;
  progression: string;
  summary: string;
}

export interface LocalizedScenario {
  title: string;
  account: string;
  situation: string;
  cuePrompt: string;
  hint: string;
  options: [string, string, string, string];
  impact: ScenarioImpact;
}

export interface ResolvedScenario extends ScenarioCore, LocalizedScenario {}

export interface ChallengePayload {
  v: 1;
  s: ScenarioId[];
  cat: CategoryId;
  diff: DifficultyId;
  lang: LangCode;
  pts: number;
  ok: number;
  n: number;
  str: number;
  sec: number;
  name: string;
}

export interface AnswerRecord {
  scenarioId: ScenarioId;
  selectedIndex: number;
  correct: boolean;
  usedHint: boolean;
  pointsEarned: number;
  secondsSpent: number;
}

export interface DuelRecord {
  id: string;
  dateIso: string;
  challengerName: string;
  category: CategoryId;
  difficulty: DifficultyId;
  yourScore: number;
  challengerScore: number;
  yourCorrect: number;
  total: number;
  yourSeconds: number;
  challengerSeconds: number;
  outcome: 'won' | 'tied' | 'lost';
}

export interface LocalProgressState {
  bestScore: number;
  maxStreak: number;
  totalRounds: number;
  totalCorrect: number;
  totalAnswered: number;
  mistakes: ScenarioId[];
  duelHistory: DuelRecord[];
  notes: string;
  playerName: string;
  preferredLang?: LangCode;
}

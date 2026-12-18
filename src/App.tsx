import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  HelpCircle,
  History,
  Lightbulb,
  RotateCcw,
  Swords,
  XCircle,
} from 'lucide-react';
import {
  AnswerRecord,
  CategoryId,
  ChallengePayload,
  DifficultyId,
  DuelRecord,
  LangCode,
  LocalProgressState,
  RoundLength,
  ScenarioId,
} from './types/salescue';
import {
  CONTACT_EMAIL,
  MAIN_CATALOG_URL,
  PRIVACY_POLICY_URL,
  SUPPORTED_LANGUAGES,
  detectInitialLanguage,
  syncHeadSeo,
} from './config/seo';
import { getComplianceCopy } from './config/siteCompliance';
import { getUiText } from './i18n';
import { resolveScenario } from './data/scenariosI18n';
import {
  HINT_COST_POINTS,
  buildRoundScenarios,
  calculateScenarioScore,
  decodeChallenge,
  resolveScenariosFromIds,
} from './utils/challengeCodec';
import {
  DEFAULT_PROGRESS,
  loadProgress,
  saveProgress,
} from './utils/storage';
import { SalesCueSvg } from './components/SalesCueSvg';
import { SummaryView } from './components/SummaryView';
import { AffiliateSection } from './components/AffiliateSection';
import { EditorialSeoSection } from './components/EditorialSeoSection';
import { RelatedToolsSection } from './components/RelatedToolsSection';
import { TrustLegalSection } from './components/TrustLegalSection';
import { ConditionalPrivacyBanner } from './components/ConditionalPrivacyBanner';
import { DataModal } from './components/DataModal';

type RoundPhase = 'playing' | 'summary';

const CORE_CATEGORIES: CategoryId[] = [
  'all',
  'strategy',
  'discovery',
  'objections',
  'closing',
  'mistakes',
];
const DIFFICULTIES: DifficultyId[] = ['foundations', 'competitive', 'executive'];
const ROUND_LENGTHS: RoundLength[] = [5, 6, 8];

export default function App() {
  const initialChallenge = useMemo(() => {
    if (typeof window === 'undefined') return null;
    return decodeChallenge(window.location.hash);
  }, []);

  const [progress, setProgress] = useState<LocalProgressState>(() => loadProgress());
  const [lang, setLang] = useState<LangCode>(() =>
    detectInitialLanguage(loadProgress().preferredLang, initialChallenge?.lang)
  );

  const [pendingChallenge, setPendingChallenge] = useState<ChallengePayload | null>(
    initialChallenge
  );
  const [activeChallenge, setActiveChallenge] = useState<ChallengePayload | null>(null);

  const [category, setCategory] = useState<CategoryId>(
    initialChallenge?.cat ?? 'all'
  );
  const [difficulty, setDifficulty] = useState<DifficultyId>(
    initialChallenge?.diff ?? 'competitive'
  );
  const [roundLength, setRoundLength] = useState<RoundLength>(
    initialChallenge && (initialChallenge.s.length === 6 || initialChallenge.s.length === 8)
      ? (initialChallenge.s.length as RoundLength)
      : 5
  );

  const [roundSeed, setRoundSeed] = useState<number>(() => Date.now());
  const [scenarioIds, setScenarioIds] = useState<ScenarioId[]>(() =>
    buildRoundScenarios('all', 'competitive', 5, loadProgress().mistakes, Date.now()).map(
      (s) => s.id
    )
  );
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [hintRevealed, setHintRevealed] = useState<boolean>(false);
  const [phase, setPhase] = useState<RoundPhase>('playing');

  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const caseStartSecRef = useRef<number>(0);
  const [currentStreak, setCurrentStreak] = useState<number>(0);
  const [roundMaxStreak, setRoundMaxStreak] = useState<number>(0);
  const [dataModalOpen, setDataModalOpen] = useState<boolean>(false);

  const text = useMemo(() => getUiText(lang), [lang]);
  const compliance = useMemo(() => getComplianceCopy(lang), [lang]);

  // Sync SEO metadata, canonical, hreflang, dir, and JSON-LD whenever language changes
  useEffect(() => {
    syncHeadSeo(lang, text.seo);
  }, [lang, text.seo]);

  // Persist localStorage whenever progress changes
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Listen to URL hash changes for pasted #c=... challenge links
  useEffect(() => {
    const onHashChange = () => {
      const decoded = decodeChallenge(window.location.hash);
      if (decoded) {
        setPendingChallenge(decoded);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Active round timer
  useEffect(() => {
    if (phase !== 'playing') return;
    const currentAns = answers[currentIndex];
    if (currentAns) return; // Pause timer while reading impact feedback
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, currentIndex, answers]);

  const resolvedScenarios = useMemo(() => {
    return scenarioIds
      .map((id) => resolveScenario(id, lang))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));
  }, [scenarioIds, lang]);

  const currentScenario = resolvedScenarios[currentIndex] ?? resolvedScenarios[0];
  const currentAnswer = answers[currentIndex];
  const totalScore = useMemo(
    () => answers.reduce((acc, item) => acc + item.pointsEarned, 0),
    [answers]
  );
  const correctCount = useMemo(
    () => answers.filter((a) => a.correct).length,
    [answers]
  );
  const missedCount = answers.length - correctCount;

  const startFreshRound = (
    nextCategory: CategoryId = category,
    nextDifficulty: DifficultyId = difficulty,
    nextLength: RoundLength = roundLength,
    keepChallenge: ChallengePayload | null = null,
    forcedIds?: ScenarioId[]
  ) => {
    const seed = Date.now() + Math.floor(Math.random() * 10000);
    const ids =
      forcedIds && forcedIds.length > 0
        ? forcedIds
        : buildRoundScenarios(
            nextCategory,
            nextDifficulty,
            nextLength,
            progress.mistakes,
            seed
          ).map((s) => s.id);

    setRoundSeed(seed);
    setScenarioIds(ids);
    setCurrentIndex(0);
    setAnswers([]);
    setHintRevealed(false);
    setPhase('playing');
    setElapsedSeconds(0);
    caseStartSecRef.current = 0;
    setCurrentStreak(0);
    setRoundMaxStreak(0);
    setActiveChallenge(keepChallenge);
  };

  const handleLanguageChange = (nextLang: LangCode) => {
    setLang(nextLang);
    setProgress((prev) => ({ ...prev, preferredLang: nextLang }));
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        window.history.replaceState({}, '', url.pathname + url.search + url.hash);
      }
    }
  };

  const handleAcceptChallenge = () => {
    if (!pendingChallenge) return;
    const validIds = resolveScenariosFromIds(pendingChallenge.s).map((s) => s.id);
    if (validIds.length === 0) return;

    setCategory(pendingChallenge.cat);
    setDifficulty(pendingChallenge.diff);
    if (validIds.length === 5 || validIds.length === 6 || validIds.length === 8) {
      setRoundLength(validIds.length as RoundLength);
    }
    const accepted = pendingChallenge;
    setPendingChallenge(null);
    startFreshRound(accepted.cat, accepted.diff, roundLength, accepted, validIds);
  };

  const handleDismissChallenge = () => {
    setPendingChallenge(null);
    setActiveChallenge(null);
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#c=')) {
      window.history.replaceState({}, '', window.location.pathname + window.location.search);
    }
  };

  const handleSelectCategory = (nextCat: CategoryId) => {
    setCategory(nextCat);
    setActiveChallenge(null);
    startFreshRound(nextCat, difficulty, roundLength, null);
  };

  const handleSelectDifficulty = (nextDiff: DifficultyId) => {
    setDifficulty(nextDiff);
    setActiveChallenge(null);
    startFreshRound(category, nextDiff, roundLength, null);
  };

  const handleSelectLength = (nextLen: RoundLength) => {
    setRoundLength(nextLen);
    setActiveChallenge(null);
    startFreshRound(category, difficulty, nextLen, null);
  };

  const handleRevealHint = () => {
    if (currentAnswer || hintRevealed) return;
    setHintRevealed(true);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (!currentScenario || currentAnswer) return;

    const secondsSpent = Math.max(1, elapsedSeconds - caseStartSecRef.current);
    const isCorrect = optionIndex === currentScenario.correctIndex;
    const nextStreak = isCorrect ? currentStreak + 1 : 0;
    const nextMaxStreak = Math.max(roundMaxStreak, nextStreak);
    const pointsEarned = calculateScenarioScore(
      currentScenario.difficulty,
      isCorrect,
      secondsSpent,
      currentStreak,
      hintRevealed
    );

    const record: AnswerRecord = {
      scenarioId: currentScenario.id,
      selectedIndex: optionIndex,
      correct: isCorrect,
      usedHint: hintRevealed,
      pointsEarned,
      secondsSpent,
    };

    setAnswers((prev) => [...prev, record]);
    setCurrentStreak(nextStreak);
    setRoundMaxStreak(nextMaxStreak);

    // Update mistakes queue immediately
    setProgress((prev) => {
      const mistakeSet = new Set<ScenarioId>(prev.mistakes);
      if (!isCorrect) {
        mistakeSet.add(currentScenario.id);
      } else if (category === 'mistakes') {
        mistakeSet.delete(currentScenario.id);
      }
      return {
        ...prev,
        mistakes: Array.from(mistakeSet),
      };
    });
  };

  const handleNextOrFinish = () => {
    if (currentIndex + 1 < resolvedScenarios.length) {
      setCurrentIndex((prev) => prev + 1);
      setHintRevealed(false);
      caseStartSecRef.current = elapsedSeconds;
      return;
    }

    // Complete round and persist cumulative stats + duel outcome
    const finalPoints = answers.reduce((acc, a) => acc + a.pointsEarned, 0);
    const finalCorrect = answers.filter((a) => a.correct).length;
    const finalSeconds = Math.max(1, elapsedSeconds);

    setProgress((prev) => {
      let nextDuels = prev.duelHistory;
      if (activeChallenge) {
        const outcome: DuelRecord['outcome'] =
          finalPoints > activeChallenge.pts
            ? 'won'
            : finalPoints < activeChallenge.pts
            ? 'lost'
            : finalSeconds < activeChallenge.sec
            ? 'won'
            : finalSeconds > activeChallenge.sec
            ? 'lost'
            : 'tied';

        const duelEntry: DuelRecord = {
          id: `${Date.now()}-${roundSeed}`,
          dateIso: new Date().toISOString(),
          challengerName: activeChallenge.name,
          category,
          difficulty,
          yourScore: finalPoints,
          challengerScore: activeChallenge.pts,
          yourCorrect: finalCorrect,
          total: resolvedScenarios.length,
          yourSeconds: finalSeconds,
          challengerSeconds: activeChallenge.sec,
          outcome,
        };
        nextDuels = [duelEntry, ...prev.duelHistory].slice(0, 30);
      }

      return {
        ...prev,
        bestScore: Math.max(prev.bestScore, finalPoints),
        maxStreak: Math.max(prev.maxStreak, roundMaxStreak),
        totalRounds: prev.totalRounds + 1,
        totalCorrect: prev.totalCorrect + finalCorrect,
        totalAnswered: prev.totalAnswered + resolvedScenarios.length,
        duelHistory: nextDuels,
      };
    });

    setPhase('summary');
  };

  const handleSendRematch = () => {
    setActiveChallenge(null);
    startFreshRound(category, difficulty, roundLength, null);
  };

  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Single-Row Top Navigation Bar with Persistent Catalog Link on Desktop & Mobile */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3 sm:gap-6">
          {/* Zone 1: Brand + Real Back-to-Catalog Link visible on desktop and mobile */}
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <a
              href={MAIN_CATALOG_URL}
              className="text-xs sm:text-sm font-semibold text-[#1E40AF] hover:text-[#1E3A8A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {compliance.headerCatalogLabel}
            </a>
            <span aria-hidden="true" className="text-[#CBD5E1] select-none">
              /
            </span>
            <a
              href="#trainer"
              className="text-base sm:text-lg font-bold tracking-tight text-[#0F172A] font-display whitespace-nowrap shrink-0"
            >
              SalesCue
            </a>
          </div>

          {/* Zone 2: Concise single-line in-page navigation links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#475569]">
            <a
              href="#trainer"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {text.nav.trainer}
            </a>
            <a
              href="#guide"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {text.nav.guide}
            </a>
            <a
              href="#related-tools"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {compliance.relatedHeading}
            </a>
            <a
              href="#about"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {compliance.footerLinks.about}
            </a>
          </nav>

          {/* Zone 3: 10-language switcher */}
          <div className="flex items-center shrink-0">
            <label htmlFor="lang-select" className="sr-only">
              {text.nav.languageLabel}
            </label>
            <select
              id="lang-select"
              value={lang}
              onChange={(e) => handleLanguageChange(e.target.value as LangCode)}
              className="px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF] whitespace-nowrap shrink-0"
            >
              {SUPPORTED_LANGUAGES.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.nativeName}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Hero Header */}
        <section id="trainer" className="mb-6 no-print">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight headline-balance">
            {text.hero.title}
          </h1>
          <p className="mt-2 max-w-3xl text-sm sm:text-base text-[#475569] leading-relaxed">
            {text.hero.subtitle}
          </p>
        </section>

        {/* Incoming #c=... Challenge Banner */}
        {pendingChallenge && (
          <section
            aria-label={text.challenge.incomingTitle}
            className="no-print mb-6 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-5"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-[#92400E]">
                  <Swords className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{text.challenge.incomingTitle}</span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-[#78350F]">
                  {text.challenge.incomingSubtitle}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-medium text-[#92400E] tabular-nums">
                  <span>{pendingChallenge.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>{text.categories[pendingChallenge.cat]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{text.difficulties[pendingChallenge.diff]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular font-semibold">
                    {pendingChallenge.pts} pts · {pendingChallenge.ok}/{pendingChallenge.n} ·{' '}
                    {pendingChallenge.str} streak · {pendingChallenge.sec}s
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleAcceptChallenge}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {text.challenge.acceptChallenge}
                </button>
                <button
                  type="button"
                  onClick={handleDismissChallenge}
                  className="px-4 py-2 text-xs font-semibold text-[#78350F] bg-white border border-[#FCD34D] hover:bg-[#FEF3C7] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {text.challenge.dismissChallenge}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Workspace Configuration Toolbar */}
        <section
          aria-label="Session Controls"
          className="no-print mb-6 bg-white border border-[#E2E8F0] rounded-xl p-4 space-y-4"
        >
          {/* Category Segmented Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            {CORE_CATEGORIES.map((catId) => {
              const active = category === catId;
              const isMistakes = catId === 'mistakes';
              return (
                <button
                  key={catId}
                  type="button"
                  onClick={() => handleSelectCategory(catId)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1E40AF] text-white'
                      : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0]'
                  }`}
                >
                  {text.categories[catId]}
                  {isMistakes ? (
                    <span className="ms-1.5 font-mono-tabular opacity-90">
                      ({progress.mistakes.length})
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {category === 'mistakes' && progress.mistakes.length === 0 && (
            <p className="text-xs text-[#64748B]">{text.controls.noMistakesHint}</p>
          )}

          {/* Secondary row: Difficulty, Length, Handle, Data & Restart */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#E2E8F0]">
            <div className="flex flex-wrap items-center gap-4">
              {/* Difficulty */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-medium text-[#64748B]">
                  {text.controls.difficultyLabel}:
                </span>
                <div className="inline-flex rounded-lg bg-[#F1F5F9] p-0.5">
                  {DIFFICULTIES.map((diffId) => (
                    <button
                      key={diffId}
                      type="button"
                      onClick={() => handleSelectDifficulty(diffId)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        difficulty === diffId
                          ? 'bg-white text-[#0F172A] shadow-xs'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {text.difficulties[diffId]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Round Length */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-medium text-[#64748B]">
                  {text.controls.lengthLabel}:
                </span>
                <div className="inline-flex rounded-lg bg-[#F1F5F9] p-0.5 font-mono-tabular">
                  {ROUND_LENGTHS.map((len) => (
                    <button
                      key={len}
                      type="button"
                      onClick={() => handleSelectLength(len)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        roundLength === len
                          ? 'bg-white text-[#0F172A] shadow-xs'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {len}
                    </button>
                  ))}
                </div>
              </div>

              {/* Player Handle */}
              <div className="flex items-center gap-2">
                <label
                  htmlFor="player-handle"
                  className="text-xs font-medium text-[#64748B] whitespace-nowrap"
                >
                  {text.controls.playerNameLabel}:
                </label>
                <input
                  id="player-handle"
                  type="text"
                  maxLength={28}
                  value={progress.playerName}
                  onChange={(e) =>
                    setProgress((prev) => ({ ...prev, playerName: e.target.value }))
                  }
                  placeholder={text.controls.playerNamePlaceholder}
                  className="w-32 sm:w-36 px-2.5 py-1 text-xs text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDataModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#334155] bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#CBD5E1] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Database className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{text.controls.manageData}</span>
              </button>

              <button
                type="button"
                onClick={() => startFreshRound(category, difficulty, roundLength, activeChallenge)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1E40AF] bg-[#EFF6FF] hover:bg-[#DBEAFE] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{text.controls.newRound}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Live Telemetry HUD Bar (tabular-nums) */}
        <section
          aria-label="Round Scoreboard"
          className="mb-6 grid grid-cols-3 sm:grid-cols-6 gap-3 print-card"
        >
          <div className="bg-white border border-[#E2E8F0] rounded-lg px-3.5 py-2.5">
            <div className="text-[11px] font-medium text-[#64748B]">
              {text.hud.caseLabel}
            </div>
            <div className="text-base font-bold text-[#0F172A] font-mono-tabular">
              {Math.min(currentIndex + 1, resolvedScenarios.length)}/{resolvedScenarios.length}
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-lg px-3.5 py-2.5">
            <div className="text-[11px] font-medium text-[#64748B]">
              {text.hud.scoreLabel}
            </div>
            <div className="text-base font-bold text-[#1E40AF] font-mono-tabular">
              {totalScore}
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-lg px-3.5 py-2.5">
            <div className="text-[11px] font-medium text-[#64748B]">
              {text.hud.correctLabel} / {text.hud.mistakesLabel}
            </div>
            <div className="text-base font-bold font-mono-tabular">
              <span className="text-[#059669]">{correctCount}</span>
              <span className="text-[#94A3B8] mx-1">/</span>
              <span className="text-[#DC2626]">{missedCount}</span>
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-lg px-3.5 py-2.5">
            <div className="text-[11px] font-medium text-[#64748B]">
              {text.hud.streakLabel}
            </div>
            <div className="text-base font-bold text-[#D97706] font-mono-tabular">
              {currentStreak}
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-lg px-3.5 py-2.5">
            <div className="text-[11px] font-medium text-[#64748B]">
              {text.hud.timeLabel}
            </div>
            <div className="text-base font-bold text-[#0F172A] font-mono-tabular">
              {elapsedSeconds}s
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-lg px-3.5 py-2.5">
            <div className="text-[11px] font-medium text-[#64748B]">
              {activeChallenge ? text.hud.duelTargetLabel : text.hud.bestLabel}
            </div>
            <div className="text-base font-bold text-[#0F172A] font-mono-tabular">
              {activeChallenge ? `${activeChallenge.pts} pts` : `${progress.bestScore} pts`}
            </div>
          </div>
        </section>

        {/* Active Scenario Stage OR Summary View */}
        {phase === 'playing' && currentScenario ? (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Primary Decision Card (7 cols) */}
            <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 space-y-5">
              {/* Unboxed metadata header */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                <span className="font-semibold text-[#1E40AF]">
                  {text.categories[currentScenario.category]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#334155]">
                  {text.difficulties[currentScenario.difficulty]}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentScenario.account}</span>
              </div>

              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight">
                  {currentScenario.title}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#334155] leading-relaxed">
                  {currentScenario.situation}
                </p>
              </div>

              <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3">
                <p className="text-sm font-semibold text-[#0F172A]">
                  {currentScenario.cuePrompt}
                </p>
              </div>

              {/* Optional Hint with Visible Cost */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                {!hintRevealed ? (
                  <button
                    type="button"
                    disabled={Boolean(currentAnswer)}
                    onClick={handleRevealHint}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#B45309] bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#FDE68A] rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{text.stage.useHint}</span>
                    <span className="font-mono-tabular">({text.stage.hintCostNote})</span>
                  </button>
                ) : (
                  <div className="w-full rounded-lg bg-[#FFFBEB] border border-[#FDE68A] px-4 py-3 text-xs sm:text-sm text-[#78350F]">
                    <span className="font-semibold text-[#92400E] me-1.5">
                      {text.stage.hintRevealedLabel} ({text.stage.hintCostNote}):
                    </span>
                    <span>{currentScenario.hint}</span>
                  </div>
                )}
              </div>

              {/* 4 Response Options */}
              <div className="space-y-2.5">
                {currentScenario.options.map((optText, idx) => {
                  const isAnswered = Boolean(currentAnswer);
                  const isSelected = currentAnswer?.selectedIndex === idx;
                  const isOptimal = currentScenario.correctIndex === idx;

                  let cardClass =
                    'border-[#E2E8F0] bg-white hover:border-[#1E40AF] hover:bg-[#F8FAFC] text-[#0F172A]';
                  if (isAnswered) {
                    if (isOptimal) {
                      cardClass =
                        'border-[#059669] bg-[#ECFDF5] text-[#064E3B]';
                    } else if (isSelected && !isOptimal) {
                      cardClass =
                        'border-[#DC2626] bg-[#FEF2F2] text-[#7F1D1D]';
                    } else {
                      cardClass =
                        'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] opacity-80';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-start flex items-start gap-3 px-4 py-3.5 rounded-xl border text-sm transition-colors min-h-[48px] ${cardClass}`}
                    >
                      <span className="font-mono-tabular text-xs font-bold mt-0.5 shrink-0 w-5 text-center">
                        {optionLetters[idx]}
                      </span>
                      <span className="flex-1 leading-snug font-medium">{optText}</span>
                      {isAnswered && isOptimal && (
                        <CheckCircle2
                          className="w-4 h-4 text-[#059669] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      {isAnswered && isSelected && !isOptimal && (
                        <XCircle
                          className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate 3-Axis Commercial Impact Feedback */}
              {currentAnswer && (
                <div
                  className={`rounded-xl border p-4 sm:p-5 space-y-4 ${
                    currentAnswer.correct
                      ? 'bg-[#ECFDF5] border-[#A7F3D0]'
                      : 'bg-[#FEF2F2] border-[#FECACA]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold">
                      {currentAnswer.correct ? (
                        <>
                          <CheckCircle2
                            className="w-4 h-4 text-[#059669]"
                            aria-hidden="true"
                          />
                          <span className="text-[#047857]">{text.stage.correctStatus}</span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle
                            className="w-4 h-4 text-[#DC2626]"
                            aria-hidden="true"
                          />
                          <span className="text-[#B91C1C]">{text.stage.incorrectStatus}</span>
                        </>
                      )}
                    </div>

                    <span className="text-xs font-bold font-mono-tabular text-[#0F172A]">
                      +{currentAnswer.pointsEarned} pts · {currentAnswer.secondsSpent}s
                    </span>
                  </div>

                  <p className="text-sm text-[#1E293B] leading-relaxed">
                    {currentScenario.impact.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="bg-white/90 border border-[#E2E8F0] rounded-lg p-3">
                      <div className="font-semibold text-[#0F172A] mb-1">
                        {text.stage.impactTrust}
                      </div>
                      <div className="text-[#475569] leading-relaxed">
                        {currentScenario.impact.trust}
                      </div>
                    </div>
                    <div className="bg-white/90 border border-[#E2E8F0] rounded-lg p-3">
                      <div className="font-semibold text-[#0F172A] mb-1">
                        {text.stage.impactMargin}
                      </div>
                      <div className="text-[#475569] leading-relaxed">
                        {currentScenario.impact.margin}
                      </div>
                    </div>
                    <div className="bg-white/90 border border-[#E2E8F0] rounded-lg p-3">
                      <div className="font-semibold text-[#0F172A] mb-1">
                        {text.stage.impactProgression}
                      </div>
                      <div className="text-[#475569] leading-relaxed">
                        {currentScenario.impact.progression}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={handleNextOrFinish}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      {currentIndex + 1 < resolvedScenarios.length
                        ? text.stage.nextCase
                        : text.stage.finishRound}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Secondary Telemetry & Static SVG Column (5 cols) */}
            <aside className="lg:col-span-5 space-y-4">
              <SalesCueSvg
                vectors={currentScenario.vectors}
                totalCases={resolvedScenarios.length}
                currentIndex={currentIndex}
                answers={answers}
                currentAnswer={currentAnswer}
                currentScore={totalScore}
                elapsedSeconds={elapsedSeconds}
                activeChallenge={activeChallenge}
                labels={{
                  title: text.stage.svgTitle,
                  strategyAxis: text.stage.svgStrategyAxis,
                  tacticsAxis: text.stage.svgTacticsAxis,
                  marginAxis: text.stage.svgMarginAxis,
                  trustAxis: text.stage.svgTrustAxis,
                  streakLabel: text.stage.svgStreakLabel,
                  duelLabel: text.stage.svgDuelLabel,
                  you: text.stage.svgYou,
                  challenger: text.stage.svgChallenger,
                }}
              />

              {/* Compact Quick Actions Card */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 space-y-3 no-print">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#334155]">
                    {text.summary.notesTitle}
                  </span>
                  <span className="text-[#64748B]">{text.summary.notesSavedAuto}</span>
                </div>
                <textarea
                  rows={3}
                  value={progress.notes}
                  onChange={(e) =>
                    setProgress((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  placeholder={text.summary.notesPlaceholder}
                  className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                />
                <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                  <button
                    type="button"
                    onClick={() => setDataModalOpen(true)}
                    className="inline-flex items-center gap-1.5 font-medium text-[#1E40AF] hover:underline"
                  >
                    <History className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{text.controls.manageData}</span>
                  </button>
                  <a
                    href="#faq"
                    className="inline-flex items-center gap-1 font-medium text-[#475569] hover:text-[#0F172A]"
                  >
                    <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{text.nav.faq}</span>
                  </a>
                </div>
              </div>
            </aside>
          </section>
        ) : (
          <SummaryView
            text={text}
            lang={lang}
            category={category}
            difficulty={difficulty}
            playerName={progress.playerName}
            scenarios={resolvedScenarios}
            answers={answers}
            totalScore={totalScore}
            maxStreak={roundMaxStreak}
            elapsedSeconds={elapsedSeconds}
            activeChallenge={activeChallenge}
            queuedMistakesCount={progress.mistakes.length}
            notes={progress.notes}
            onUpdateNotes={(notes) => setProgress((prev) => ({ ...prev, notes }))}
            onRestartRound={() =>
              startFreshRound(category, difficulty, roundLength, null)
            }
            onPracticeMistakes={() => {
              setCategory('mistakes');
              startFreshRound('mistakes', difficulty, roundLength, null);
            }}
            onSendRematch={handleSendRematch}
          />
        )}

        {/* Contextual Amazon.es Affiliate Recommendations */}
        <AffiliateSection text={text.affiliates} />

        {/* Practical SEO Editorial Guide, Examples & FAQ */}
        <EditorialSeoSection
          editorial={text.editorial}
          editorialExtra={compliance.editorialExtra}
          faqItems={text.seo.faqItems}
          transparentNotice={text.hero.transparentNotice}
        />

        {/* Related Tools in the bastelar.com global catalog */}
        <RelatedToolsSection
          heading={compliance.relatedHeading}
          subtitle={compliance.relatedSubtitle}
          openLabel={compliance.relatedOpenLabel}
          tools={compliance.relatedTools}
        />

        {/* About bastelar.com, Privacy, Cookies/Local Storage, Legal Notice & Contact */}
        <TrustLegalSection trust={compliance.trust} />
      </main>

      {/* Quiet Executive Footer with 1-Click Legal & Catalog Links */}
      <footer className="no-print border-t border-[#E2E8F0] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-4 text-xs text-[#64748B]">
          <nav
            aria-label="Footer legal and catalog links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 font-medium text-[#334155]"
          >
            <a
              href={MAIN_CATALOG_URL}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              {compliance.footerLinks.catalog}
            </a>
            <a
              href={PRIVACY_POLICY_URL}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              {compliance.footerLinks.privacy}
            </a>
            <a
              href="#cookies-storage"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              {compliance.footerLinks.cookies}
            </a>
            <a
              href="#legal-notice"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              {compliance.footerLinks.legal}
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              {compliance.footerLinks.contact}
            </a>
            <a
              href="#about"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              {compliance.footerLinks.about}
            </a>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-[#F1F5F9]">
            <span>{text.footer.copyright}</span>
            <span>{text.footer.canonicalNote}</span>
          </div>
        </div>
      </footer>

      {/* Local Progress, Duel History & JSON Backup Modal */}
      <DataModal
        isOpen={dataModalOpen}
        onClose={() => setDataModalOpen(false)}
        progress={progress}
        text={text}
        onImport={(imported) => {
          setProgress(imported);
          if (imported.preferredLang) {
            handleLanguageChange(imported.preferredLang);
          }
        }}
        onClearMistakes={() =>
          setProgress((prev) => ({ ...prev, mistakes: [] }))
        }
        onResetAll={() => setProgress({ ...DEFAULT_PROGRESS })}
      />

      {/* Conditional Privacy Banner (never shown when no analytics / non-technical storage are active) */}
      <ConditionalPrivacyBanner copy={compliance.banner} />
    </div>
  );
}

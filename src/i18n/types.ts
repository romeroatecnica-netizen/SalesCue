import { CategoryId, DifficultyId } from '../types/salescue';
import { SeoTextPack } from '../config/seo';

export interface EditorialSectionBlock {
  heading: string;
  body: string;
}

export interface UiTranslationPack {
  seo: SeoTextPack;
  nav: {
    trainer: string;
    guide: string;
    resources: string;
    faq: string;
    languageLabel: string;
  };
  hero: {
    title: string;
    subtitle: string;
    startRound: string;
    resumeChallenge: string;
    transparentNotice: string;
  };
  categories: Record<CategoryId, string>;
  difficulties: Record<DifficultyId, string>;
  controls: {
    categoryLabel: string;
    difficultyLabel: string;
    lengthLabel: string;
    casesUnit: string;
    playerNameLabel: string;
    playerNamePlaceholder: string;
    mistakesCountLabel: string;
    noMistakesHint: string;
    manageData: string;
    printSummary: string;
    newRound: string;
  };
  hud: {
    caseLabel: string;
    scoreLabel: string;
    correctLabel: string;
    mistakesLabel: string;
    streakLabel: string;
    timeLabel: string;
    bestLabel: string;
    duelTargetLabel: string;
  };
  stage: {
    accountContext: string;
    useHint: string;
    hintCostNote: string;
    hintRevealedLabel: string;
    correctStatus: string;
    incorrectStatus: string;
    impactTrust: string;
    impactMargin: string;
    impactProgression: string;
    nextCase: string;
    finishRound: string;
    svgTitle: string;
    svgStrategyAxis: string;
    svgTacticsAxis: string;
    svgMarginAxis: string;
    svgTrustAxis: string;
    svgStreakLabel: string;
    svgDuelLabel: string;
    svgYou: string;
    svgChallenger: string;
  };
  challenge: {
    incomingTitle: string;
    incomingSubtitle: string;
    challengerTarget: string;
    acceptChallenge: string;
    dismissChallenge: string;
    shareWhatsApp: string;
    copyLink: string;
    copiedLink: string;
    sendRematch: string;
    whatsAppTemplate: string;
    duelOutcomeWon: string;
    duelOutcomeTied: string;
    duelOutcomeBehind: string;
    metricLabel: string;
    youLabel: string;
    challengerLabel: string;
    deltaLabel: string;
  };
  summary: {
    title: string;
    subtitle: string;
    finalScore: string;
    accuracy: string;
    maxStreak: string;
    elapsed: string;
    reviewMistakesTitle: string;
    noMistakesRound: string;
    yourChoice: string;
    optimalChoice: string;
    practiceMistakes: string;
    notesTitle: string;
    notesPlaceholder: string;
    notesSavedAuto: string;
  };
  dataModal: {
    title: string;
    close: string;
    statsTitle: string;
    roundsPlayed: string;
    bestScore: string;
    bestStreak: string;
    overallAccuracy: string;
    duelHistoryTitle: string;
    noDuelsYet: string;
    exportJson: string;
    importJson: string;
    importSuccess: string;
    importError: string;
    clearMistakes: string;
    resetAll: string;
  };
  affiliates: {
    sectionTitle: string;
    sectionSubtitle: string;
    disclosure: string;
    ctaLabel: string;
    items: {
      strategyBook: { title: string; desc: string };
      negotiationBook: { title: string; desc: string };
      salesNotebook: { title: string; desc: string };
      meetingTimer: { title: string; desc: string };
    };
  };
  editorial: {
    sectionTitle: string;
    sectionLead: string;
    blocks: [
      EditorialSectionBlock,
      EditorialSectionBlock,
      EditorialSectionBlock,
      EditorialSectionBlock
    ];
    faqTitle: string;
  };
  footer: {
    copyright: string;
    canonicalNote: string;
  };
}

import { SCENARIOS_CORE } from '../scenariosCore';
import { LangCode, LocalizedScenario, ResolvedScenario, ScenarioId } from '../../types/salescue';
import { SCENARIOS_EN } from './en';
import { SCENARIOS_ES } from './es';
import { SCENARIOS_FR } from './fr';
import { SCENARIOS_DE } from './de';
import { SCENARIOS_PT } from './pt';
import { SCENARIOS_AR } from './ar';
import { SCENARIOS_HI } from './hi';
import { SCENARIOS_RU } from './ru';
import { SCENARIOS_ZH } from './zh';
import { SCENARIOS_JA } from './ja';

export const SCENARIOS_BY_LANG: Record<LangCode, Record<ScenarioId, LocalizedScenario>> = {
  en: SCENARIOS_EN,
  es: SCENARIOS_ES,
  fr: SCENARIOS_FR,
  de: SCENARIOS_DE,
  pt: SCENARIOS_PT,
  ar: SCENARIOS_AR,
  hi: SCENARIOS_HI,
  ru: SCENARIOS_RU,
  zh: SCENARIOS_ZH,
  ja: SCENARIOS_JA,
};

export function resolveScenario(id: ScenarioId, lang: LangCode): ResolvedScenario | null {
  const core = SCENARIOS_CORE.find((s) => s.id === id);
  if (!core) return null;
  const localized = SCENARIOS_BY_LANG[lang]?.[id] ?? SCENARIOS_EN[id];
  return {
    ...core,
    ...localized,
  };
}

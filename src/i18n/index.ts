import { LangCode } from '../types/salescue';
import { UiTranslationPack } from './types';
import { PACK_EN, PACK_ES, PACK_FR, PACK_DE, PACK_PT } from './packs/en_es_fr_de_pt';
import { PACK_AR, PACK_HI, PACK_RU, PACK_ZH, PACK_JA } from './packs/ar_hi_ru_zh_ja';

export const UI_TRANSLATIONS: Record<LangCode, UiTranslationPack> = {
  en: PACK_EN,
  es: PACK_ES,
  fr: PACK_FR,
  de: PACK_DE,
  pt: PACK_PT,
  ar: PACK_AR,
  hi: PACK_HI,
  ru: PACK_RU,
  zh: PACK_ZH,
  ja: PACK_JA,
};

export function getUiText(lang: LangCode): UiTranslationPack {
  return UI_TRANSLATIONS[lang] ?? PACK_EN;
}

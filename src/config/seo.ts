import { LangCode } from '../types/salescue';

export const MAIN_CATALOG_URL = 'https://bastelar.com/';
export const PRIVACY_POLICY_URL = 'https://bastelar.com/privacy/';
export const CONTACT_EMAIL = 'contacto@bastelar.com';
export const CANONICAL_URL = 'https://bastelar.com/g/salescue/';
export const CANONICAL_ORIGIN = 'https://bastelar.com/g/salescue';

export interface LanguageOption {
  code: LangCode;
  label: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'es', label: 'Spanish', nativeName: 'Español', dir: 'ltr' },
  { code: 'fr', label: 'French', nativeName: 'Français', dir: 'ltr' },
  { code: 'de', label: 'German', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'pt', label: 'Portuguese', nativeName: 'Português', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', nativeName: 'العربية', dir: 'rtl' },
  { code: 'hi', label: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'ru', label: 'Russian', nativeName: 'Русский', dir: 'ltr' },
  { code: 'zh', label: 'Chinese', nativeName: '中文', dir: 'ltr' },
  { code: 'ja', label: 'Japanese', nativeName: '日本語', dir: 'ltr' },
];

export const VALID_LANG_CODES = new Set<LangCode>(SUPPORTED_LANGUAGES.map((l) => l.code));

/**
 * Always returns the exact clean canonical URL with https:// and trailing slash,
 * without any query parameters.
 */
export function getCanonicalUrl(): string {
  return CANONICAL_URL;
}

export function getLanguageDir(lang: LangCode): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function detectInitialLanguage(storedLang?: LangCode, challengeLang?: LangCode): LangCode {
  if (storedLang && VALID_LANG_CODES.has(storedLang)) {
    return storedLang;
  }
  if (challengeLang && VALID_LANG_CODES.has(challengeLang)) {
    return challengeLang;
  }
  if (typeof navigator !== 'undefined' && navigator.language) {
    const prefix = navigator.language.toLowerCase().split('-')[0] as LangCode;
    if (VALID_LANG_CODES.has(prefix)) {
      return prefix;
    }
  }
  return 'en';
}

export interface SeoTextPack {
  title: string;
  description: string;
  howToName: string;
  howToSteps: [string, string, string];
  faqItems: Array<{ q: string; a: string }>;
}

export function syncHeadSeo(lang: LangCode, seoPack: SeoTextPack): void {
  if (typeof document === 'undefined') return;

  const canonicalUrl = getCanonicalUrl();
  const dir = getLanguageDir(lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
  document.title = seoPack.title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', seoPack.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[property="og:title"]', 'property', 'og:title', seoPack.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', seoPack.description);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seoPack.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seoPack.description);

  let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = canonicalUrl;

  // Keep all hreflang alternates fixed on the exact clean canonical URL without query parameters
  SUPPORTED_LANGUAGES.forEach(({ code }) => {
    let link = document.head.querySelector<HTMLLinkElement>(
      `link[rel="alternate"][hreflang="${code}"]`
    );
    if (!link) {
      link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = code;
      document.head.appendChild(link);
    }
    link.href = canonicalUrl;
  });

  let xDefault = document.head.querySelector<HTMLLinkElement>(
    'link[rel="alternate"][hreflang="x-default"]'
  );
  if (!xDefault) {
    xDefault = document.createElement('link');
    xDefault.rel = 'alternate';
    xDefault.hreflang = 'x-default';
    document.head.appendChild(xDefault);
  }
  xDefault.href = canonicalUrl;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${canonicalUrl}#webapp`,
        name: 'SalesCue',
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        inLanguage: lang,
        description: seoPack.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'HowTo',
        '@id': `${canonicalUrl}#howto`,
        name: seoPack.howToName,
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        step: seoPack.howToSteps.map((text, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          text,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        mainEntity: seoPack.faqItems.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  let scriptEl = document.getElementById('salescue-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'salescue-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(jsonLd);
}

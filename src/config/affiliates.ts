export const AMAZON_AFFILIATE_TAG = 'bastelar-21';
const AMAZON_ES_ORIGIN = 'https://www.amazon.es';

/**
 * Forces every Amazon recommendation link to resolve on https://www.amazon.es
 * with the centralized affiliate tag=bastelar-21.
 */
export function buildAmazonEsAffiliateUrl(searchTermsOrPath: string): string {
  const trimmed = searchTermsOrPath.trim();

  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      const enforced = new URL(parsed.pathname + parsed.search, AMAZON_ES_ORIGIN);
      enforced.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
      return enforced.toString();
    } catch {
      const fallback = new URL('/s', AMAZON_ES_ORIGIN);
      fallback.searchParams.set('k', trimmed);
      fallback.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
      return fallback.toString();
    }
  }

  if (trimmed.startsWith('/')) {
    const direct = new URL(trimmed, AMAZON_ES_ORIGIN);
    direct.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
    return direct.toString();
  }

  const searchUrl = new URL('/s', AMAZON_ES_ORIGIN);
  searchUrl.searchParams.set('k', trimmed);
  searchUrl.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
  return searchUrl.toString();
}

export interface AffiliateRecommendation {
  id: string;
  categoryKey: 'strategyBook' | 'negotiationBook' | 'salesNotebook' | 'meetingTimer';
  amazonSearchQuery: string;
}

export const AFFILIATE_RECOMMENDATIONS: AffiliateRecommendation[] = [
  {
    id: 'aff-strategy',
    categoryKey: 'strategyBook',
    amazonSearchQuery: 'SPIN Selling estrategia ventas consultivas B2B libro',
  },
  {
    id: 'aff-negotiation',
    categoryKey: 'negotiationBook',
    amazonSearchQuery: 'Rompe la barrera del no negociacion Chris Voss libro',
  },
  {
    id: 'aff-notebook',
    categoryKey: 'salesNotebook',
    amazonSearchQuery: 'cuaderno reuniones ejecutivo planificador objetivos A5',
  },
  {
    id: 'aff-timer',
    categoryKey: 'meetingTimer',
    amazonSearchQuery: 'temporizador escritorio pomodoro reuniones productividad',
  },
];

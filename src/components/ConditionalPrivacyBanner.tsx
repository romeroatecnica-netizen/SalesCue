import React, { useEffect, useState } from 'react';
import { PRIVACY_POLICY_URL } from '../config/seo';
import { SiteComplianceCopy } from '../config/siteCompliance';

declare global {
  interface Window {
    googlefc?: unknown;
    __tcfapi?: unknown;
  }
}

const CONSENT_STORAGE_KEY = 'bastelar_salescue_consent_v1';

// Explicitly declared privacy flags for this 100% local static app:
// No active analytics scripts and no non-technical cookies or ad tracking.
const HAS_ACTIVE_ANALYTICS = false;
const USES_NON_TECHNICAL_STORAGE = false;

interface ConditionalPrivacyBannerProps {
  copy: SiteComplianceCopy['banner'];
}

export const ConditionalPrivacyBanner: React.FC<ConditionalPrivacyBannerProps> = ({
  copy,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // If neither analytics nor non-technical storage are active, never render a banner
    if (!HAS_ACTIVE_ANALYTICS && !USES_NON_TECHNICAL_STORAGE) {
      return;
    }

    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === 'accepted' || saved === 'rejected') {
        return;
      }
    } catch {
      return;
    }

    // Wait 1300ms to check whether an external CMP (googlefc / __tcfapi) takes control
    const timer = window.setTimeout(() => {
      if (typeof window.googlefc !== 'undefined' || typeof window.__tcfapi !== 'undefined') {
        return;
      }
      setVisible(true);
    }, 1300);

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const handleChoice = (choice: 'accepted' | 'rejected') => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label={copy.privacyLink}
      className="no-print fixed bottom-4 inset-x-4 z-40 max-w-2xl mx-auto rounded-xl bg-white border border-[#CBD5E1] shadow-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <p className="text-xs text-[#334155] leading-relaxed">
        {copy.message}{' '}
        <a
          href={PRIVACY_POLICY_URL}
          className="font-semibold text-[#1E40AF] hover:underline"
        >
          {copy.privacyLink}
        </a>
      </p>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => handleChoice('rejected')}
          className="px-3 py-1.5 text-xs font-semibold text-[#334155] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors whitespace-nowrap"
        >
          {copy.reject}
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="px-3 py-1.5 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap"
        >
          {copy.accept}
        </button>
      </div>
    </div>
  );
};

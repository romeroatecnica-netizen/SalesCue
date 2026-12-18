import React from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { CONTACT_EMAIL, PRIVACY_POLICY_URL } from '../config/seo';
import { SiteComplianceCopy } from '../config/siteCompliance';

interface TrustLegalSectionProps {
  trust: SiteComplianceCopy['trust'];
}

export const TrustLegalSection: React.FC<TrustLegalSectionProps> = ({ trust }) => {
  return (
    <section
      id="about"
      aria-labelledby="trust-legal-heading"
      className="no-print py-10 border-t border-[#E2E8F0] space-y-6"
    >
      <h2
        id="trust-legal-heading"
        className="text-xl font-bold text-[#0F172A] tracking-tight headline-balance"
      >
        {trust.sectionTitle}
      </h2>

      {/* About bastelar.com (2-3 paragraphs + sober methodological note) */}
      <article className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 space-y-3">
        <h3 className="text-base font-semibold text-[#0F172A]">{trust.aboutTitle}</h3>
        {trust.aboutParagraphs.map((paragraph, idx) => (
          <p key={idx} className="text-sm text-[#475569] leading-relaxed">
            {paragraph}
          </p>
        ))}
      </article>

      {/* Privacy, Cookies/Local Storage, Legal Notice & Contact — visible in initial DOM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <article
          id="privacy-summary"
          className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-2.5"
        >
          <h3 className="text-sm font-semibold text-[#0F172A]">{trust.privacyTitle}</h3>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            {trust.privacyBody}
          </p>
          <a
            href={PRIVACY_POLICY_URL}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-4"
          >
            <span>{trust.privacyLinkLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </article>

        <article
          id="cookies-storage"
          className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-2.5"
        >
          <h3 className="text-sm font-semibold text-[#0F172A]">{trust.cookiesTitle}</h3>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            {trust.cookiesBody}
          </p>
        </article>

        <article
          id="legal-notice"
          className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-2.5"
        >
          <h3 className="text-sm font-semibold text-[#0F172A]">{trust.legalTitle}</h3>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            {trust.legalBody}
          </p>
        </article>

        <article
          id="contact"
          className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-2.5"
        >
          <h3 className="text-sm font-semibold text-[#0F172A]">{trust.contactTitle}</h3>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            {trust.contactBody}
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-4"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{trust.contactLinkLabel}</span>
          </a>
        </article>
      </div>
    </section>
  );
};

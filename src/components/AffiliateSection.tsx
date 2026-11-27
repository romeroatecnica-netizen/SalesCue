import React from 'react';
import { ExternalLink } from 'lucide-react';
import { AFFILIATE_RECOMMENDATIONS, buildAmazonEsAffiliateUrl } from '../config/affiliates';
import { UiTranslationPack } from '../i18n/types';

interface AffiliateSectionProps {
  text: UiTranslationPack['affiliates'];
}

export const AffiliateSection: React.FC<AffiliateSectionProps> = ({ text }) => {
  return (
    <section
      id="resources"
      aria-labelledby="affiliate-heading"
      className="affiliate-showcase no-print py-8 border-t border-[#E2E8F0]"
    >
      <div className="mb-5">
        <h2
          id="affiliate-heading"
          className="text-xl font-bold text-[#0F172A] tracking-tight headline-balance"
        >
          {text.sectionTitle}
        </h2>
        <p className="mt-1 text-sm text-[#475569]">{text.sectionSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {AFFILIATE_RECOMMENDATIONS.map((item) => {
          const itemCopy = text.items[item.categoryKey];
          const href = buildAmazonEsAffiliateUrl(item.amazonSearchQuery);
          return (
            <article
              key={item.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex flex-col justify-between gap-4"
            >
              <div>
                <h3 className="text-sm font-semibold text-[#0F172A] leading-snug">
                  {itemCopy.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
                  {itemCopy.desc}
                </p>
              </div>
              <a
                href={href}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#1E40AF] bg-[#EFF6FF] hover:bg-[#DBEAFE] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>{text.ctaLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </article>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-[#64748B] leading-relaxed">{text.disclosure}</p>
    </section>
  );
};

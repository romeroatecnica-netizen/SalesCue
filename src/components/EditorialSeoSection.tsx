import React from 'react';
import { UiTranslationPack } from '../i18n/types';
import { SiteComplianceCopy } from '../config/siteCompliance';

interface EditorialSeoSectionProps {
  editorial: UiTranslationPack['editorial'];
  editorialExtra: SiteComplianceCopy['editorialExtra'];
  faqItems: UiTranslationPack['seo']['faqItems'];
  transparentNotice: string;
}

export const EditorialSeoSection: React.FC<EditorialSeoSectionProps> = ({
  editorial,
  editorialExtra,
  faqItems,
  transparentNotice,
}) => {
  return (
    <section
      id="guide"
      aria-labelledby="editorial-heading"
      className="no-print py-10 border-t border-[#E2E8F0] space-y-8"
    >
      <div className="max-w-3xl">
        <h2
          id="editorial-heading"
          className="text-2xl font-bold text-[#0F172A] tracking-tight headline-balance"
        >
          {editorial.sectionTitle}
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
          {editorial.sectionLead}
        </p>
      </div>

      {/* What It Solves + Step-by-Step Practical Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <article className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6">
          <h3 className="text-base font-semibold text-[#0F172A] mb-2">
            {editorialExtra.whatItSolvesTitle}
          </h3>
          <p className="text-sm text-[#475569] leading-relaxed">
            {editorialExtra.whatItSolvesBody}
          </p>
        </article>

        <article className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6">
          <h3 className="text-base font-semibold text-[#0F172A] mb-2.5">
            {editorialExtra.stepByStepTitle}
          </h3>
          <ol className="space-y-2 text-sm text-[#475569] list-decimal ps-5 leading-relaxed">
            {editorialExtra.stepByStepItems.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </article>
      </div>

      {/* Core Commercial Principles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {editorial.blocks.map((block, idx) => (
          <article
            key={idx}
            className="bg-white border border-[#E2E8F0] rounded-xl p-5"
          >
            <h3 className="text-base font-semibold text-[#0F172A] mb-2">
              {block.heading}
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">{block.body}</p>
          </article>
        ))}
      </div>

      {/* Practical Walkthrough Examples */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-[#0F172A]">
          {editorialExtra.examplesTitle}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {editorialExtra.examples.map((ex, idx) => (
            <article
              key={idx}
              className="bg-white border border-[#E2E8F0] rounded-xl p-5"
            >
              <h4 className="text-sm font-semibold text-[#0F172A] mb-1.5">
                {ex.title}
              </h4>
              <p className="text-sm text-[#475569] leading-relaxed">{ex.detail}</p>
            </article>
          ))}
        </div>
      </div>

      {/* FAQ — rendered directly in initial DOM using native details (expanded for readability) */}
      <div id="faq" className="pt-2">
        <h3 className="text-lg font-bold text-[#0F172A] mb-4">{editorial.faqTitle}</h3>
        <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-xl bg-white">
          {faqItems.map((item, idx) => (
            <details key={idx} open={idx < 2} className="group">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 py-4 text-start text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC] transition-colors">
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className="text-xs font-mono-tabular text-[#64748B] group-open:rotate-45 transition-transform"
                >
                  +
                </span>
              </summary>
              <div className="px-5 pb-4 text-sm text-[#475569] leading-relaxed">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] px-5 py-4 text-xs sm:text-sm text-[#334155] leading-relaxed">
        {transparentNotice}
      </div>
    </section>
  );
};

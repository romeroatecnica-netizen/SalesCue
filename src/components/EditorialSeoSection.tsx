import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { UiTranslationPack } from '../i18n/types';

interface EditorialSeoSectionProps {
  editorial: UiTranslationPack['editorial'];
  faqItems: UiTranslationPack['seo']['faqItems'];
  transparentNotice: string;
}

export const EditorialSeoSection: React.FC<EditorialSeoSectionProps> = ({
  editorial,
  faqItems,
  transparentNotice,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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

      <div id="faq" className="pt-2">
        <h3 className="text-lg font-bold text-[#0F172A] mb-4">{editorial.faqTitle}</h3>
        <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-xl bg-white">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[#475569] leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] px-5 py-4 text-xs sm:text-sm text-[#334155] leading-relaxed">
        {transparentNotice}
      </div>
    </section>
  );
};

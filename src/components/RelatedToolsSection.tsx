import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SiteComplianceCopy } from '../config/siteCompliance';

interface RelatedToolsSectionProps {
  heading: string;
  subtitle: string;
  openLabel: string;
  tools: SiteComplianceCopy['relatedTools'];
}

export const RelatedToolsSection: React.FC<RelatedToolsSectionProps> = ({
  heading,
  subtitle,
  openLabel,
  tools,
}) => {
  return (
    <section
      id="related-tools"
      aria-labelledby="related-tools-heading"
      className="no-print py-8 border-t border-[#E2E8F0]"
    >
      <div className="mb-5">
        <h2
          id="related-tools-heading"
          className="text-xl font-bold text-[#0F172A] tracking-tight headline-balance"
        >
          {heading}
        </h2>
        <p className="mt-1 text-sm text-[#475569]">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tools.map((tool) => (
          <article
            key={tool.url}
            className="bg-white border border-[#E2E8F0] rounded-xl p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <h3 className="text-base font-semibold text-[#0F172A] leading-snug">
                {tool.name}
              </h3>
              <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                {tool.description}
              </p>
            </div>
            <a
              href={tool.url}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:text-[#1E3A8A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{openLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

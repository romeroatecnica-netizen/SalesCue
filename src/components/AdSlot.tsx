import React from 'react';

interface AdSlotProps {
  slotId: string;
  label: string;
}

/**
 * Dedicated preconfigured Media.net contextual ad slot container.
 * Reserves fixed min-height to eliminate Cumulative Layout Shift (CLS)
 * and is hidden automatically in @media print.
 */
export const AdSlot: React.FC<AdSlotProps> = ({ slotId, label }) => {
  return (
    <aside
      aria-label={label}
      className="ad-slot-container no-print my-6"
      data-ad-network="media.net"
      data-ad-slot={slotId}
    >
      {/* Media.net Contextual Ad Unit — Replace inner placeholder with your Media.net <div id="..."> & script tag */}
      <div className="min-h-[104px] w-full rounded-xl border border-dashed border-[#CBD5E1] bg-white/70 flex flex-col items-center justify-center px-4 py-3 text-center">
        <span className="text-[11px] font-medium tracking-wide text-[#64748B]">
          {label} · Media.net Slot ({slotId})
        </span>
      </div>
    </aside>
  );
};

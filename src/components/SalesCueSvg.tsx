import React from 'react';
import { AnswerRecord, ChallengePayload, FocusVectors } from '../types/salescue';

interface SalesCueSvgProps {
  vectors: FocusVectors;
  totalCases: number;
  currentIndex: number;
  answers: AnswerRecord[];
  currentAnswer?: AnswerRecord;
  currentScore: number;
  elapsedSeconds: number;
  activeChallenge: ChallengePayload | null;
  labels: {
    title: string;
    strategyAxis: string;
    tacticsAxis: string;
    marginAxis: string;
    trustAxis: string;
    streakLabel: string;
    duelLabel: string;
    you: string;
    challenger: string;
  };
}

export const SalesCueSvg: React.FC<SalesCueSvgProps> = ({
  vectors,
  totalCases,
  currentIndex,
  answers,
  currentAnswer,
  currentScore,
  elapsedSeconds,
  activeChallenge,
  labels,
}) => {
  // Diamond radar geometry centered at (110, 92), radius 56
  const cx = 110;
  const cy = 92;
  const r = 54;

  const boost = currentAnswer ? (currentAnswer.correct ? 6 : -14) : 0;
  const clamp = (v: number) => Math.max(18, Math.min(100, v));

  const sVal = clamp(vectors.strategyWeight + boost) / 100;
  const tVal = clamp(vectors.tacticsWeight + boost) / 100;
  const mVal = clamp(vectors.marginDefense + boost) / 100;
  const trVal = clamp(vectors.trustCapital + boost) / 100;

  // Top: Strategy, Right: Tactics, Bottom: Margin, Left: Trust
  const ptTop = `${cx},${(cy - r * sVal).toFixed(1)}`;
  const ptRight = `${(cx + r * tVal).toFixed(1)},${cy}`;
  const ptBottom = `${cx},${(cy + r * mVal).toFixed(1)}`;
  const ptLeft = `${(cx - r * trVal).toFixed(1)},${cy}`;

  const polygonColor = currentAnswer
    ? currentAnswer.correct
      ? '#059669'
      : '#DC2626'
    : '#1E40AF';
  const polygonFill = currentAnswer
    ? currentAnswer.correct
      ? 'rgba(5, 150, 105, 0.16)'
      : 'rgba(220, 38, 38, 0.14)'
    : 'rgba(30, 64, 175, 0.14)';

  const nodeSpacing = totalCases > 6 ? 24 : 28;
  const trackStartX = 246;

  const duelMaxPts = activeChallenge
    ? Math.max(activeChallenge.pts, currentScore, 200)
    : 200;
  const youBarW = activeChallenge
    ? Math.round((currentScore / duelMaxPts) * 140)
    : 0;
  const chalBarW = activeChallenge
    ? Math.round((activeChallenge.pts / duelMaxPts) * 140)
    : 0;

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 print-card">
      <div className="flex items-center justify-between gap-2 mb-2">
        <h3 className="text-xs font-semibold tracking-wide text-[#334155]">
          {labels.title}
        </h3>
        <span className="text-xs font-mono-tabular text-[#64748B]">
          {Math.round(sVal * 100)}/{Math.round(tVal * 100)}
        </span>
      </div>

      <svg
        viewBox="0 0 470 184"
        className="w-full h-auto block"
        role="img"
        aria-label={labels.title}
      >
        {/* Subtle grid background */}
        <rect x="0" y="0" width="470" height="184" rx="8" fill="#F8FAFC" />

        {/* Radar rings */}
        {[0.33, 0.66, 1].map((scale) => {
          const sr = r * scale;
          return (
            <polygon
              key={scale}
              points={`${cx},${cy - sr} ${cx + sr},${cy} ${cx},${cy + sr} ${cx - sr},${cy}`}
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="1"
              strokeDasharray={scale < 1 ? '2 2' : undefined}
            />
          );
        })}

        {/* Crosshair axes */}
        <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} stroke="#CBD5E1" strokeWidth="1" />
        <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke="#CBD5E1" strokeWidth="1" />

        {/* Value polygon */}
        <polygon
          points={`${ptTop} ${ptRight} ${ptBottom} ${ptLeft}`}
          fill={polygonFill}
          stroke={polygonColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Vertex dots */}
        {[ptTop, ptRight, ptBottom, ptLeft].map((pt, idx) => {
          const [px, py] = pt.split(',');
          return (
            <circle
              key={idx}
              cx={px}
              cy={py}
              r="3.2"
              fill="#FFFFFF"
              stroke={polygonColor}
              strokeWidth="2"
            />
          );
        })}

        {/* Axis labels */}
        <text
          x={cx}
          y={cy - r - 8}
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          fill="#0F172A"
        >
          {labels.strategyAxis}
        </text>
        <text
          x={cx + r + 8}
          y={cy + 3.5}
          textAnchor="start"
          fontSize="10.5"
          fontWeight="600"
          fill="#0F172A"
        >
          {labels.tacticsAxis}
        </text>
        <text
          x={cx}
          y={cy + r + 15}
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          fill="#0F172A"
        >
          {labels.marginAxis}
        </text>
        <text
          x={cx - r - 8}
          y={cy + 3.5}
          textAnchor="end"
          fontSize="10.5"
          fontWeight="600"
          fill="#0F172A"
        >
          {labels.trustAxis}
        </text>

        {/* Divider line between Equilibrium Radar and Track/Duel zone */}
        <line x1="226" y1="16" x2="226" y2="168" stroke="#E2E8F0" strokeWidth="1" />

        {/* Right Zone 1: Round Streak Track */}
        <text x="244" y="30" fontSize="11" fontWeight="600" fill="#334155">
          {labels.streakLabel}
        </text>

        {Array.from({ length: totalCases }).map((_, idx) => {
          const x = trackStartX + idx * nodeSpacing;
          const y = 52;
          const ans = answers[idx];
          const isCurrent = idx === currentIndex && !ans;

          let fill = '#FFFFFF';
          let stroke = '#CBD5E1';
          let textColor = '#64748B';

          if (ans?.correct) {
            fill = '#059669';
            stroke = '#059669';
            textColor = '#FFFFFF';
          } else if (ans && !ans.correct) {
            fill = '#DC2626';
            stroke = '#DC2626';
            textColor = '#FFFFFF';
          } else if (isCurrent) {
            fill = '#EFF6FF';
            stroke = '#1E40AF';
            textColor = '#1E40AF';
          }

          return (
            <g key={idx}>
              {idx < totalCases - 1 && (
                <line
                  x1={x + 9}
                  y1={y}
                  x2={x + nodeSpacing - 9}
                  y2={y}
                  stroke={ans ? '#94A3B8' : '#E2E8F0'}
                  strokeWidth="1.5"
                />
              )}
              <circle
                cx={x}
                cy={y}
                r="9.5"
                fill={fill}
                stroke={stroke}
                strokeWidth={isCurrent ? '2' : '1.5'}
              />
              <text
                x={x}
                y={y + 3.5}
                textAnchor="middle"
                fontSize="10"
                fontWeight="600"
                fill={textColor}
              >
                {idx + 1}
              </text>
            </g>
          );
        })}

        {/* Right Zone 2: Equilibrium Bars OR Duel Pace */}
        {activeChallenge ? (
          <g>
            <text x="244" y="92" fontSize="11" fontWeight="600" fill="#334155">
              {labels.duelLabel} · {elapsedSeconds}s / {activeChallenge.sec}s
            </text>

            {/* You Bar */}
            <text x="244" y="114" fontSize="10.5" fontWeight="600" fill="#1E40AF">
              {labels.you}
            </text>
            <rect x="308" y="104" width="140" height="11" rx="3" fill="#E2E8F0" />
            <rect
              x="308"
              y="104"
              width={Math.max(4, youBarW)}
              height="11"
              rx="3"
              fill="#1E40AF"
            />
            <text x="308" y="128" fontSize="10" fontWeight="600" fill="#1E40AF">
              {currentScore} pts
            </text>

            {/* Challenger Bar */}
            <text x="244" y="150" fontSize="10.5" fontWeight="600" fill="#D97706">
              {labels.challenger}
            </text>
            <rect x="308" y="140" width="140" height="11" rx="3" fill="#E2E8F0" />
            <rect
              x="308"
              y="140"
              width={Math.max(4, chalBarW)}
              height="11"
              rx="3"
              fill="#D97706"
            />
            <text x="308" y="164" fontSize="10" fontWeight="600" fill="#B45309">
              {activeChallenge.pts} pts
            </text>
          </g>
        ) : (
          <g>
            <text x="244" y="90" fontSize="11" fontWeight="600" fill="#334155">
              {labels.marginAxis} &amp; {labels.trustAxis}
            </text>

            {/* Strategy bar */}
            <text x="244" y="110" fontSize="10" fill="#475569">
              {labels.strategyAxis}
            </text>
            <rect x="314" y="102" width="132" height="7" rx="3" fill="#E2E8F0" />
            <rect
              x="314"
              y="102"
              width={Math.round(sVal * 132)}
              height="7"
              rx="3"
              fill="#1E40AF"
            />

            {/* Tactics bar */}
            <text x="244" y="128" fontSize="10" fill="#475569">
              {labels.tacticsAxis}
            </text>
            <rect x="314" y="120" width="132" height="7" rx="3" fill="#E2E8F0" />
            <rect
              x="314"
              y="120"
              width={Math.round(tVal * 132)}
              height="7"
              rx="3"
              fill="#0284C7"
            />

            {/* Margin bar */}
            <text x="244" y="146" fontSize="10" fill="#475569">
              {labels.marginAxis}
            </text>
            <rect x="314" y="138" width="132" height="7" rx="3" fill="#E2E8F0" />
            <rect
              x="314"
              y="138"
              width={Math.round(mVal * 132)}
              height="7"
              rx="3"
              fill="#059669"
            />

            {/* Trust bar */}
            <text x="244" y="164" fontSize="10" fill="#475569">
              {labels.trustAxis}
            </text>
            <rect x="314" y="156" width="132" height="7" rx="3" fill="#E2E8F0" />
            <rect
              x="314"
              y="156"
              width={Math.round(trVal * 132)}
              height="7"
              rx="3"
              fill="#D97706"
            />
          </g>
        )}
      </svg>
    </div>
  );
};

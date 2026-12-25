import { motion } from 'framer-motion';
import { ALPHABET } from './symmetricHelper';

export type WheelTone = 'neutral' | 'sky' | 'emerald' | 'amber' | 'rose';

interface AlphabetWheelSvgProps {
  /** 0-indexed start letter (0 = A, 25 = Z) */
  startIndex: number;
  /** Signed shift (+k encrypt, -k decrypt) */
  shift?: number;
  /** Whether to highlight the shifted target letter */
  showResult?: boolean;
  tone?: WheelTone;
  size?: number;
  centerTop?: string;
  centerBottom?: string;
}

const TONES: Record<WheelTone, { accent: string; soft: string; text: string }> = {
  neutral: { accent: '#0F172A', soft: '#E2E8F0', text: '#0F172A' },
  sky: { accent: '#0284C7', soft: '#E0F2FE', text: '#0C4A6E' },
  emerald: { accent: '#059669', soft: '#D1FAE5', text: '#065F46' },
  amber: { accent: '#D97706', soft: '#FEF3C7', text: '#92400E' },
  rose: { accent: '#E11D48', soft: '#FFE4E6', text: '#9F1239' },
};

function indexToCoords(index: number, cx: number, cy: number, radius: number) {
  const angle = (index / 26) * Math.PI * 2 - Math.PI / 2;
  return {
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius,
  };
}

export function AlphabetWheelSvg({
  startIndex,
  shift = 0,
  showResult = false,
  tone = 'sky',
  size = 248,
  centerTop,
  centerBottom,
}: AlphabetWheelSvgProps) {
  const cx = 130;
  const cy = 130;
  const ringR = 100;
  const innerR = 76;
  const p = TONES[tone];

  const normStart = ((startIndex % 26) + 26) % 26;
  const normTarget = ((normStart + shift) % 26 + 26) % 26;
  const startPos = indexToCoords(normStart, cx, cy, ringR);
  const targetPos = indexToCoords(normTarget, cx, cy, ringR);

  const arcPath =
    showResult && normStart !== normTarget
      ? `M ${startPos.x.toFixed(1)} ${startPos.y.toFixed(1)} Q ${cx} ${cy} ${targetPos.x.toFixed(1)} ${targetPos.y.toFixed(1)}`
      : null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 260 260"
      className="max-w-full h-auto block select-none"
      role="img"
      aria-label={`Alfabetwiel met 26 letters. Startletter ${ALPHABET[normStart]}${showResult ? `, uitkomst ${ALPHABET[normTarget]}` : ''}.`}
    >
      <circle cx={cx} cy={cy} r={ringR + 14} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={innerR + 6} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" />

      {arcPath && (
        <motion.path
          key={`${normStart}-${normTarget}`}
          d={arcPath}
          fill="none"
          stroke={p.accent}
          strokeWidth="2"
          strokeDasharray="4 4"
          strokeOpacity="0.55"
          initial={{ pathLength: 0, opacity: 0.25 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      )}

      {ALPHABET.map((letter, idx) => {
        const letterPos = indexToCoords(idx, cx, cy, ringR);
        const numPos = indexToCoords(idx, cx, cy, innerR - 4);
        const isStart = idx === normStart;
        const isTarget = showResult && idx === normTarget;

        return (
          <g key={letter}>
            {(isStart || isTarget) && (
              <circle
                cx={letterPos.x}
                cy={letterPos.y}
                r="10.5"
                fill={isTarget ? p.accent : isStart && showResult ? '#0F172A' : p.soft}
              />
            )}
            <text
              x={letterPos.x}
              y={letterPos.y + 3.5}
              textAnchor="middle"
              fontSize={isStart || isTarget ? '10.5' : '9.5'}
              fontWeight={isStart || isTarget ? '700' : '600'}
              fill={
                isTarget || (isStart && showResult)
                  ? '#FFFFFF'
                  : isStart
                    ? p.text
                    : '#334155'
              }
              fontFamily="JetBrains Mono, monospace"
            >
              {letter}
            </text>
            {(isStart || isTarget || idx % 5 === 0) && (
              <text
                x={numPos.x}
                y={numPos.y + 2.8}
                textAnchor="middle"
                fontSize="7.5"
                fontWeight={isStart || isTarget ? '700' : '500'}
                fill={isTarget ? p.accent : isStart ? '#0F172A' : '#94A3B8'}
                fontFamily="JetBrains Mono, monospace"
              >
                {idx + 1}
              </text>
            )}
          </g>
        );
      })}

      {/* Center readout */}
      <circle cx={cx} cy={cy} r="44" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
      <text
        x={cx}
        y={cy + 2}
        textAnchor="middle"
        fontSize={centerTop && centerTop.length > 5 ? '17' : '21'}
        fontWeight="700"
        fill={p.text}
        fontFamily="JetBrains Mono, monospace"
      >
        {centerTop ?? (showResult ? `${ALPHABET[normStart]}→${ALPHABET[normTarget]}` : ALPHABET[normStart])}
      </text>
      <text
        x={cx}
        y={cy + 20}
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="600"
        fill="#64748B"
        fontFamily="Inter, system-ui, sans-serif"
      >
        {centerBottom ?? (showResult ? `${shift >= 0 ? '+' : ''}${shift} plekken` : `nummer ${normStart + 1}`)}
      </text>
    </svg>
  );
}

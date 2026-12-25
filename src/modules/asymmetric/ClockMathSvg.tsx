import { motion } from 'framer-motion';

export type ClockTone = 'neutral' | 'emerald' | 'amber' | 'rose';

interface ClockMathSvgProps {
  modulus?: number;
  currentValue: number;
  startValue?: number;
  targetValue?: number;
  tone?: ClockTone;
  centerLabel?: string;
  centerSublabel?: string;
  size?: number;
}

const TONE_PALETTE: Record<
  ClockTone,
  {
    accent: string;
    soft: string;
    text: string;
  }
> = {
  neutral: { accent: '#0F172A', soft: '#E2E8F0', text: '#0F172A' },
  emerald: { accent: '#059669', soft: '#D1FAE5', text: '#065F46' },
  amber: { accent: '#D97706', soft: '#FEF3C7', text: '#92400E' },
  rose: { accent: '#E11D48', soft: '#FFE4E6', text: '#9F1239' },
};

function valueToCoords(value: number, modulus: number, cx: number, cy: number, radius: number) {
  const angle = (value / modulus) * Math.PI * 2 - Math.PI / 2;
  return {
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius,
    angleDeg: (value / modulus) * 360,
  };
}

export function ClockMathSvg({
  modulus = 33,
  currentValue,
  startValue,
  targetValue,
  tone = 'neutral',
  centerLabel,
  centerSublabel,
  size = 248,
}: ClockMathSvgProps) {
  const cx = 130;
  const cy = 130;
  const ringR = 96;
  const labelR = 114;
  const p = TONE_PALETTE[tone];

  const normalizedCurrent = ((currentValue % modulus) + modulus) % modulus;
  const currentPos = valueToCoords(normalizedCurrent, modulus, cx, cy, ringR);

  const normalizedStart =
    startValue !== undefined ? ((startValue % modulus) + modulus) % modulus : undefined;
  const startPos =
    normalizedStart !== undefined
      ? valueToCoords(normalizedStart, modulus, cx, cy, ringR)
      : undefined;

  const normalizedTarget =
    targetValue !== undefined ? ((targetValue % modulus) + modulus) % modulus : undefined;
  const targetPos =
    normalizedTarget !== undefined
      ? valueToCoords(normalizedTarget, modulus, cx, cy, ringR)
      : undefined;

  const ticks = Array.from({ length: modulus }, (_, i) => i);

  // Subtle curved arc between previous/start position and current position
  const arcPath =
    startPos && normalizedStart !== normalizedCurrent
      ? `M ${startPos.x.toFixed(1)} ${startPos.y.toFixed(1)} Q ${cx} ${cy} ${currentPos.x.toFixed(1)} ${currentPos.y.toFixed(1)}`
      : null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 260 260"
      className="max-w-full h-auto block select-none"
      role="img"
      aria-label={`Rekensom op een klok met ${modulus} vakjes. Huidige waarde: ${normalizedCurrent}.`}
    >
      {/* Outer ring background */}
      <circle cx={cx} cy={cy} r={ringR} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
      <circle cx={cx} cy={cy} r={54} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" />

      {/* Optional jump arc */}
      {arcPath && (
        <motion.path
          key={`${normalizedStart}-${normalizedCurrent}`}
          d={arcPath}
          fill="none"
          stroke={p.accent}
          strokeWidth="1.8"
          strokeDasharray="4 4"
          strokeOpacity="0.45"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      )}

      {/* Ticks and labels */}
      {ticks.map((i) => {
        const outer = valueToCoords(i, modulus, cx, cy, ringR);
        const inner = valueToCoords(i, modulus, cx, cy, i % 5 === 0 || i === 0 ? ringR - 9 : ringR - 5);
        const lbl = valueToCoords(i, modulus, cx, cy, labelR);
        const isCurrent = i === normalizedCurrent;
        const isTarget = i === normalizedTarget;
        const showLabel =
          i === 0 ||
          i === 5 ||
          i === 10 ||
          i === 15 ||
          i === 20 ||
          i === 25 ||
          i === 30 ||
          isCurrent ||
          isTarget;

        return (
          <g key={i}>
            <line
              x1={inner.x}
              y1={inner.y}
              x2={outer.x}
              y2={outer.y}
              stroke={isCurrent ? p.accent : isTarget ? '#059669' : i % 5 === 0 ? '#64748B' : '#CBD5E1'}
              strokeWidth={isCurrent ? 2.6 : i % 5 === 0 ? 1.8 : 1.1}
              strokeLinecap="round"
            />
            {showLabel && (
              <text
                x={lbl.x}
                y={lbl.y + 3.5}
                textAnchor="middle"
                fontSize={isCurrent ? '11.5' : '9.5'}
                fontWeight={isCurrent || isTarget ? '700' : '500'}
                fill={isCurrent ? p.accent : isTarget ? '#059669' : '#64748B'}
                fontFamily="JetBrains Mono, monospace"
              >
                {i}
              </text>
            )}
          </g>
        );
      })}

      {/* Optional start marker */}
      {startPos && normalizedStart !== normalizedCurrent && (
        <circle
          cx={startPos.x}
          cy={startPos.y}
          r="5"
          fill="#FFFFFF"
          stroke="#64748B"
          strokeWidth="2"
        />
      )}

      {/* Optional target marker */}
      {targetPos && normalizedTarget !== normalizedCurrent && (
        <circle
          cx={targetPos.x}
          cy={targetPos.y}
          r="6"
          fill="none"
          stroke="#059669"
          strokeWidth="2"
          strokeDasharray="2 2"
        />
      )}

      {/* Animated clock arm */}
      <motion.g
        initial={false}
        animate={{ x2: currentPos.x, y2: currentPos.y }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
      >
        <motion.line
          x1={cx}
          y1={cy}
          animate={{ x2: currentPos.x, y2: currentPos.y }}
          transition={{ type: 'spring', stiffness: 180, damping: 22 }}
          stroke={p.accent}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity="0.35"
        />
      </motion.g>

      {/* Active pulsing marker */}
      <motion.circle
        animate={{ cx: currentPos.x, cy: currentPos.y }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        r="11"
        fill={p.soft}
        opacity="0.9"
      />
      <motion.circle
        animate={{ cx: currentPos.x, cy: currentPos.y }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        r="5.5"
        fill={p.accent}
        stroke="#FFFFFF"
        strokeWidth="2"
      />

      {/* Center value display */}
      <text
        x={cx}
        y={cy + 3}
        textAnchor="middle"
        fontSize="26"
        fontWeight="700"
        fill={p.text}
        fontFamily="JetBrains Mono, monospace"
      >
        {centerLabel ?? String(normalizedCurrent)}
      </text>
      <text
        x={cx}
        y={cy + 21}
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="600"
        fill="#64748B"
        fontFamily="Inter, system-ui, sans-serif"
      >
        {centerSublabel ?? `klok ${modulus}`}
      </text>
    </svg>
  );
}

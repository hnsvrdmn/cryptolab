import { motion } from 'framer-motion';
import { PadlockInlineSvg, type PadlockVariant } from './PadlockSvg';

export type MessageBoxMode = 'plain' | 'locked' | 'cracking' | 'unlocked';

interface MessageBoxInlineSvgProps {
  mode: MessageBoxMode;
  text: string;
  lockVariant?: PadlockVariant;
  x?: number;
  y?: number;
  scale?: number;
}

function truncateText(value: string, maxLen = 13): string {
  if (value.length <= maxLen) return value;
  return `${value.slice(0, maxLen - 1)}…`;
}

export function MessageBoxInlineSvg({
  mode,
  text,
  lockVariant = 'noor',
  x = 0,
  y = 0,
  scale = 1,
}: MessageBoxInlineSvgProps) {
  const isLocked = mode === 'locked' || mode === 'cracking';
  const displayText = truncateText(text || 'Code 4829', 12);

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <motion.g
        animate={
          mode === 'cracking'
            ? { x: [0, -3, 3, -2, 2, 0] }
            : mode === 'unlocked'
              ? { scale: [0.96, 1.03, 1] }
              : { x: 0, scale: 1 }
        }
        transition={
          mode === 'cracking'
            ? { repeat: Infinity, duration: 0.42, repeatDelay: 0.45 }
            : { duration: 0.28, ease: 'easeOut' }
        }
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        {/* Subtle elevation shadow */}
        <rect x="-58" y="-20" width="116" height="44" rx="10" fill="#0F172A" fillOpacity="0.06" />

        {isLocked ? (
          /* Sleek dark encrypted capsule */
          <g>
            <rect
              x="-58"
              y="-22"
              width="116"
              height="44"
              rx="10"
              fill="#0F172A"
              stroke={
                mode === 'cracking'
                  ? '#E11D48'
                  : lockVariant === 'other'
                    ? '#7C3AED'
                    : '#059669'
              }
              strokeWidth="1.8"
            />
            <text
              x="0"
              y="-7"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="600"
              letterSpacing="0.06em"
              fill={mode === 'cracking' ? '#FDA4AF' : lockVariant === 'other' ? '#DDD6FE' : '#6EE7B7'}
              fontFamily="Inter, system-ui, sans-serif"
            >
              {mode === 'cracking' ? 'NIET TOEGANKELIJK' : 'VERSLEUTELD'}
            </text>
            <text
              x="0"
              y="10"
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill="#F8FAFC"
              fontFamily="JetBrains Mono, monospace"
            >
              {displayText}
            </text>
            <PadlockInlineSvg
              variant={lockVariant}
              locked
              shaking={mode === 'cracking'}
              x={52}
              y={-18}
              scale={0.44}
            />
          </g>
        ) : (
          /* Clean readable document capsule */
          <g>
            <rect
              x="-58"
              y="-22"
              width="116"
              height="44"
              rx="10"
              fill="#FFFFFF"
              stroke={mode === 'unlocked' ? '#059669' : '#CBD5E1'}
              strokeWidth="1.8"
            />
            <text
              x="0"
              y="-7"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="600"
              letterSpacing="0.06em"
              fill={mode === 'unlocked' ? '#059669' : '#64748B'}
              fontFamily="Inter, system-ui, sans-serif"
            >
              {mode === 'unlocked' ? 'GEOPEND' : 'OPEN BERICHT'}
            </text>
            <text
              x="0"
              y="10"
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="600"
              fill="#0F172A"
              fontFamily="Inter, system-ui, sans-serif"
            >
              {displayText}
            </text>
            {mode === 'unlocked' && (
              <g transform="translate(52 -18)">
                <circle r="9" fill="#059669" />
                <path
                  d="M-3.5 0.2 L-1 2.8 L4 -2.6"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )}
          </g>
        )}
      </motion.g>
    </g>
  );
}

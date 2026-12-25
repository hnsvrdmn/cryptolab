import { motion } from 'framer-motion';

export type KeyVariant = 'gold' | 'silver' | 'broken';

interface KeySvgProps {
  variant?: KeyVariant;
  rotating?: boolean;
  isSecret?: boolean;
  size?: number;
  className?: string;
}

const KEY_PALETTE = {
  gold: {
    fill: '#FEF3C7',
    stroke: '#D97706',
    detail: '#B45309',
    ring: 'rgba(217, 119, 6, 0.35)',
  },
  silver: {
    fill: '#F1F5F9',
    stroke: '#475569',
    detail: '#334155',
    ring: 'rgba(100, 116, 139, 0.25)',
  },
  broken: {
    fill: '#FFF1F2',
    stroke: '#E11D48',
    detail: '#BE123C',
    ring: 'rgba(225, 29, 72, 0.3)',
  },
} as const;

export function KeySvg({
  variant = 'gold',
  rotating = false,
  isSecret = false,
  size = 44,
  className,
}: KeySvgProps) {
  const p = KEY_PALETTE[variant];

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-label="Sleutel">
      {isSecret && (
        <motion.circle
          cx="32"
          cy="32"
          r="24"
          stroke={p.ring}
          strokeWidth="1.8"
          strokeDasharray="4 4"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
      )}
      <motion.g
        animate={rotating ? { rotate: [0, -20, 90, 0] } : { rotate: -15 }}
        transition={rotating ? { duration: 0.95, ease: 'easeInOut' } : { duration: 0.3 }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        <circle cx="21" cy="32" r="9.5" fill={p.fill} stroke={p.stroke} strokeWidth="2.8" />
        <circle cx="21" cy="32" r="3.2" stroke={p.detail} strokeWidth="2" />
        <line x1="30.5" y1="32" x2="52" y2="32" stroke={p.stroke} strokeWidth="4.5" strokeLinecap="round" />
        <line x1="42" y1="32" x2="42" y2="41" stroke={p.stroke} strokeWidth="3.8" strokeLinecap="round" />
        <line x1="49" y1="32" x2="49" y2="38.5" stroke={p.stroke} strokeWidth="3.8" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
}

/**
 * Inline SVG version for use inside an outer <svg> stage.
 */
export function KeyInlineSvg({
  variant = 'gold',
  rotating = false,
  isSecret = false,
  x = 0,
  y = 0,
  scale = 1,
}: {
  variant?: KeyVariant;
  rotating?: boolean;
  isSecret?: boolean;
  x?: number;
  y?: number;
  scale?: number;
}) {
  const p = KEY_PALETTE[variant];

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g transform="translate(-32 -32)">
        {isSecret && (
          <motion.circle
            cx="32"
            cy="32"
            r="24"
            stroke={p.ring}
            strokeWidth="1.8"
            strokeDasharray="4 4"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
        )}
        <motion.g
          animate={rotating ? { rotate: [0, -20, 90, 0] } : { rotate: -15 }}
          transition={rotating ? { duration: 0.95, ease: 'easeInOut' } : { duration: 0.3 }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        >
          <circle cx="21" cy="32" r="9.5" fill={p.fill} stroke={p.stroke} strokeWidth="2.8" />
          <circle cx="21" cy="32" r="3.2" stroke={p.detail} strokeWidth="2" />
          <line x1="30.5" y1="32" x2="52" y2="32" stroke={p.stroke} strokeWidth="4.5" strokeLinecap="round" />
          <line x1="42" y1="32" x2="42" y2="41" stroke={p.stroke} strokeWidth="3.8" strokeLinecap="round" />
          <line x1="49" y1="32" x2="49" y2="38.5" stroke={p.stroke} strokeWidth="3.8" strokeLinecap="round" />
        </motion.g>
      </g>
    </g>
  );
}

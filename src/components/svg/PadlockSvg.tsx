import { motion } from 'framer-motion';

export type PadlockVariant = 'noor' | 'other' | 'none';

interface PadlockSvgProps {
  variant?: PadlockVariant;
  locked: boolean;
  shaking?: boolean;
  glowing?: boolean;
  size?: number;
  className?: string;
}

const VARIANT_PALETTE = {
  noor: {
    body: '#ECFDF5',
    stroke: '#059669',
    keyhole: '#047857',
    shackle: '#475569',
    halo: 'rgba(5, 150, 105, 0.14)',
  },
  other: {
    body: '#F5F3FF',
    stroke: '#7C3AED',
    keyhole: '#6D28D9',
    shackle: '#64748B',
    halo: 'rgba(124, 58, 237, 0.14)',
  },
  none: {
    body: '#F1F5F9',
    stroke: '#64748B',
    keyhole: '#475569',
    shackle: '#94A3B8',
    halo: 'rgba(100, 116, 139, 0.1)',
  },
} as const;

export function PadlockSvg({
  variant = 'noor',
  locked,
  shaking = false,
  glowing = false,
  size = 44,
  className,
}: PadlockSvgProps) {
  const p = VARIANT_PALETTE[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-label={locked ? 'Gesloten hangslot' : 'Open hangslot'}
    >
      {glowing && (
        <motion.circle
          cx="32"
          cy="35"
          r="24"
          fill={p.halo}
          animate={{ opacity: [0.45, 0.9, 0.45], scale: [0.96, 1.04, 0.96] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
      )}

      <motion.g
        animate={shaking ? { x: [0, -3, 3, -3, 3, 0] } : { x: 0 }}
        transition={shaking ? { duration: 0.4, repeat: Infinity, repeatDelay: 0.45 } : { duration: 0.2 }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        <motion.path
          d="M21 30V21C21 14.925 25.925 10 32 10C38.075 10 43 14.925 43 21V30"
          stroke={p.shackle}
          strokeWidth="5"
          strokeLinecap="round"
          initial={false}
          animate={{
            y: locked ? 0 : -9,
            rotate: locked ? 0 : -15,
          }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          style={{ transformBox: 'fill-box', transformOrigin: 'left bottom' }}
        />

        <rect
          x="14"
          y="29"
          width="36"
          height="26"
          rx="7"
          fill={p.body}
          stroke={p.stroke}
          strokeWidth="2.8"
        />

        <circle cx="32" cy="40" r="3.6" fill={p.keyhole} />
        <path d="M30.5 42.5L29.6 49H34.4L33.5 42.5Z" fill={p.keyhole} />
      </motion.g>
    </svg>
  );
}

/**
 * Inline SVG version meant to sit inside an outer <svg> stage at (x, y).
 */
export function PadlockInlineSvg({
  variant = 'noor',
  locked,
  shaking = false,
  glowing = false,
  x = 0,
  y = 0,
  scale = 1,
}: {
  variant?: PadlockVariant;
  locked: boolean;
  shaking?: boolean;
  glowing?: boolean;
  x?: number;
  y?: number;
  scale?: number;
}) {
  const p = VARIANT_PALETTE[variant];

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g transform="translate(-32 -32)">
        {glowing && (
          <motion.circle
            cx="32"
            cy="35"
            r="24"
            fill={p.halo}
            animate={{ opacity: [0.45, 0.9, 0.45], scale: [0.96, 1.04, 0.96] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
        )}
        <motion.g
          animate={shaking ? { x: [0, -3, 3, -3, 3, 0] } : { x: 0 }}
          transition={shaking ? { duration: 0.4, repeat: Infinity, repeatDelay: 0.45 } : { duration: 0.2 }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        >
          <motion.path
            d="M21 30V21C21 14.925 25.925 10 32 10C38.075 10 43 14.925 43 21V30"
            stroke={p.shackle}
            strokeWidth="5"
            strokeLinecap="round"
            initial={false}
            animate={{
              y: locked ? 0 : -9,
              rotate: locked ? 0 : -15,
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'left bottom' }}
          />
          <rect
            x="14"
            y="29"
            width="36"
            height="26"
            rx="7"
            fill={p.body}
            stroke={p.stroke}
            strokeWidth="2.8"
          />
          <circle cx="32" cy="40" r="3.6" fill={p.keyhole} />
          <path d="M30.5 42.5L29.6 49H34.4L33.5 42.5Z" fill={p.keyhole} />
        </motion.g>
      </g>
    </g>
  );
}

import { motion } from 'framer-motion';

export type ActorRole = 'sender' | 'receiver' | 'interceptor';
export type ActorStatus = 'idle' | 'active' | 'success' | 'warning' | 'danger';

interface ActorNodeSvgProps {
  role: ActorRole;
  title: string;
  subtitle: string;
  status?: ActorStatus;
  x?: number;
  y?: number;
  scale?: number;
}

const STATUS_STYLES: Record<
  ActorStatus,
  {
    border: string;
    ring: string;
    iconBg: string;
    iconStroke: string;
    badgeDot: string;
  }
> = {
  idle: {
    border: '#CBD5E1',
    ring: 'transparent',
    iconBg: '#F1F5F9',
    iconStroke: '#475569',
    badgeDot: '#94A3B8',
  },
  active: {
    border: '#0F172A',
    ring: 'rgba(15, 23, 42, 0.08)',
    iconBg: '#F1F5F9',
    iconStroke: '#0F172A',
    badgeDot: '#0F172A',
  },
  success: {
    border: '#059669',
    ring: 'rgba(5, 150, 105, 0.12)',
    iconBg: '#ECFDF5',
    iconStroke: '#059669',
    badgeDot: '#059669',
  },
  warning: {
    border: '#D97706',
    ring: 'rgba(217, 119, 6, 0.12)',
    iconBg: '#FFFBEB',
    iconStroke: '#D97706',
    badgeDot: '#D97706',
  },
  danger: {
    border: '#E11D48',
    ring: 'rgba(225, 29, 72, 0.14)',
    iconBg: '#FFF1F2',
    iconStroke: '#E11D48',
    badgeDot: '#E11D48',
  },
};

function RoleGlyph({ role, stroke }: { role: ActorRole; stroke: string }) {
  if (role === 'interceptor') {
    // Minimal eye / network tap icon
    return (
      <g stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M-11 0 C-7 -7 7 -7 11 0 C7 7 -7 7 -11 0 Z" />
        <circle cx="0" cy="0" r="3" />
      </g>
    );
  }

  if (role === 'receiver') {
    // Minimal laptop / device-with-inbox icon
    return (
      <g stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <rect x="-9" y="-7" width="18" height="12" rx="2" />
        <path d="M-12 8 H12" />
        <path d="M0 -3 V2 M-3 -0.5 L0 2.5 L3 -0.5" />
      </g>
    );
  }

  // sender: minimal laptop / send icon
  return (
    <g stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <rect x="-9" y="-7" width="18" height="12" rx="2" />
      <path d="M-12 8 H12" />
      <path d="M0 2.5 V-2.5 M-3 -0.2 L0 -3 L3 -0.2" />
    </g>
  );
}

export function ActorNodeSvg({
  role,
  title,
  subtitle,
  status = 'idle',
  x = 0,
  y = 0,
  scale = 1,
}: ActorNodeSvgProps) {
  const s = STATUS_STYLES[status];
  const width = role === 'interceptor' ? 142 : 136;
  const height = 56;
  const halfW = width / 2;
  const halfH = height / 2;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Subtle active halo */}
      {status !== 'idle' && (
        <motion.rect
          x={-halfW - 5}
          y={-halfH - 5}
          width={width + 10}
          height={height + 10}
          rx="18"
          fill={s.ring}
          initial={{ opacity: 0.4 }}
          animate={
            status === 'active' || status === 'danger'
              ? { opacity: [0.35, 0.9, 0.35] }
              : { opacity: 0.85 }
          }
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        />
      )}

      {/* Main crisp white card */}
      <rect
        x={-halfW}
        y={-halfH}
        width={width}
        height={height}
        rx="14"
        fill="#FFFFFF"
        stroke={s.border}
        strokeWidth="1.6"
      />

      {/* Icon container */}
      <rect
        x={-halfW + 10}
        y={-18}
        width="36"
        height="36"
        rx="10"
        fill={s.iconBg}
      />
      <g transform={`translate(${-halfW + 28} 0)`}>
        <RoleGlyph role={role} stroke={s.iconStroke} />
      </g>

      {/* Text block */}
      <text
        x={-halfW + 56}
        y="-3"
        fontSize="13.5"
        fontWeight="700"
        fill="#0F172A"
        fontFamily="Inter, system-ui, sans-serif"
      >
        {title}
      </text>
      <text
        x={-halfW + 56}
        y="13"
        fontSize="10.5"
        fontWeight="500"
        fill="#64748B"
        fontFamily="Inter, system-ui, sans-serif"
      >
        {subtitle}
      </text>

      {/* Status indicator dot */}
      <circle cx={halfW - 12} cy={-halfH + 12} r="3.5" fill={s.badgeDot} />
    </g>
  );
}

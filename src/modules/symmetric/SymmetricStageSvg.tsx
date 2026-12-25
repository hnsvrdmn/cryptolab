import { motion, AnimatePresence } from 'framer-motion';
import { ActorNodeSvg, type ActorStatus } from '../../components/svg/ActorNodeSvg';
import { KeyInlineSvg } from '../../components/svg/KeySvg';
import { MessageBoxInlineSvg, type MessageBoxMode } from '../../components/svg/MessageBoxSvg';
import { useIsMobile } from '../../hooks/useIsMobile';

export type SymTravelerPosition = 'sam' | 'interceptor' | 'noor';

export interface SymStageState {
  samStatus: ActorStatus;
  noorStatus: ActorStatus;
  interceptorStatus: ActorStatus;
  statusLabel?: string;
  statusTone?: 'neutral' | 'emerald' | 'rose' | 'amber';
  interceptorNote?: string;
  samHasKey?: boolean;
  noorHasKey?: boolean;
  interceptorHasKey?: boolean;
  keyRotatingSam?: boolean;
  keyRotatingNoor?: boolean;
  keyLabel?: string;
  traveler?: {
    kind: 'none' | 'key' | 'message';
    position: SymTravelerPosition;
    messageMode?: MessageBoxMode;
    messageText?: string;
    label?: string;
  };
}

const BADGE_CLASSES = {
  neutral: 'bg-white border-slate-200 text-slate-700',
  emerald: 'bg-emerald-50 border-emerald-200 text-emerald-800',
  rose: 'bg-rose-50 border-rose-200 text-rose-800',
  amber: 'bg-amber-50 border-amber-200 text-amber-800',
} as const;

const DOT_CLASSES = {
  neutral: 'bg-slate-400',
  emerald: 'bg-emerald-500',
  rose: 'bg-rose-500',
  amber: 'bg-amber-500',
} as const;

function SharedKeyChip({
  x,
  y,
  label,
  variant = 'silver',
  rotating = false,
  danger = false,
}: {
  x: number;
  y: number;
  label: string;
  variant?: 'silver' | 'broken';
  rotating?: boolean;
  danger?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.22 }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        <rect
          x="-54"
          y="-16"
          width="108"
          height="32"
          rx="9"
          fill={danger ? '#FFF1F2' : '#F0F9FF'}
          stroke={danger ? '#E11D48' : '#0284C7'}
          strokeWidth="1.4"
        />
        <KeyInlineSvg variant={variant} rotating={rotating} x={-32} y={0} scale={0.44} />
        <text
          x="10"
          y="3.5"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="700"
          fill={danger ? '#9F1239' : '#0C4A6E'}
          fontFamily="JetBrains Mono, monospace"
        >
          {label}
        </text>
      </motion.g>
    </g>
  );
}

export function SymmetricStageSvg({ state }: { state: SymStageState }) {
  const isMobile = useIsMobile(639);

  const layout = isMobile
    ? {
        viewBox: '0 0 360 320',
        sam: { x: 84, y: 78, scale: 0.9 },
        noor: { x: 276, y: 78, scale: 0.9 },
        interceptor: { x: 180, y: 262, scale: 0.92 },
        samKey: { x: 84, y: 130 },
        noorKey: { x: 276, y: 130 },
        interceptorKey: { x: 180, y: 214 },
        wirePath: 'M 145 78 L 215 78',
        tapLine: { x1: 180, y1: 78, x2: 180, y2: 232 },
        travel: {
          sam: { x: 100, y: 174 },
          interceptor: { x: 180, y: 174 },
          noor: { x: 260, y: 174 },
        },
        noteY: 306,
      }
    : {
        viewBox: '0 0 740 270',
        sam: { x: 108, y: 110, scale: 1 },
        noor: { x: 632, y: 110, scale: 1 },
        interceptor: { x: 370, y: 210, scale: 1 },
        samKey: { x: 108, y: 172 },
        noorKey: { x: 632, y: 172 },
        interceptorKey: { x: 505, y: 210 },
        wirePath: 'M 176 110 L 564 110',
        tapLine: { x1: 370, y1: 110, x2: 370, y2: 180 },
        travel: {
          sam: { x: 256, y: 110 },
          interceptor: { x: 370, y: 110 },
          noor: { x: 484, y: 110 },
        },
        noteY: 254,
      };

  const tone = state.statusTone ?? 'neutral';
  const keyText = state.keyLabel ?? 'SLEUTEL +7';
  const traveler = state.traveler;
  const travelerCoord =
    traveler && traveler.kind !== 'none' ? layout.travel[traveler.position] : null;

  return (
    <div className="relative stage-dot-grid px-2 sm:px-4 pt-11 pb-2">
      {state.statusLabel && (
        <div className="absolute top-3 left-3 sm:left-4 right-3 sm:right-auto z-10 pointer-events-none">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium shadow-xs ${BADGE_CLASSES[tone]}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${DOT_CLASSES[tone]}`} />
            <span className="truncate">{state.statusLabel}</span>
          </div>
        </div>
      )}

      <svg
        viewBox={layout.viewBox}
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Schematisch overzicht van symmetrische cryptografie tussen Sam, Noor en een meelezer"
      >
        {/* Network bus */}
        <path d={layout.wirePath} stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <motion.path
          d={layout.wirePath}
          stroke="#475569"
          strokeWidth="2"
          strokeDasharray="6 8"
          strokeLinecap="round"
          fill="none"
          animate={{ strokeDashoffset: [0, -28] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
        />

        {/* Tap line */}
        <line
          x1={layout.tapLine.x1}
          y1={layout.tapLine.y1}
          x2={layout.tapLine.x2}
          y2={layout.tapLine.y2}
          stroke={
            state.interceptorStatus === 'danger'
              ? '#E11D48'
              : state.interceptorStatus === 'success'
                ? '#059669'
                : '#94A3B8'
          }
          strokeWidth="1.8"
          strokeDasharray="4 5"
        />
        <circle
          cx={isMobile ? 180 : 370}
          cy={isMobile ? 78 : 110}
          r="4.5"
          fill={state.interceptorStatus === 'danger' ? '#E11D48' : '#64748B'}
        />

        {/* Actor nodes */}
        <ActorNodeSvg
          role="sender"
          title="Sam"
          subtitle="Afzender"
          status={state.samStatus}
          x={layout.sam.x}
          y={layout.sam.y}
          scale={layout.sam.scale}
        />
        <ActorNodeSvg
          role="receiver"
          title="Noor"
          subtitle="Ontvanger"
          status={state.noorStatus}
          x={layout.noor.x}
          y={layout.noor.y}
          scale={layout.noor.scale}
        />
        <ActorNodeSvg
          role="interceptor"
          title="Meelezer"
          subtitle="Op het netwerk"
          status={state.interceptorStatus}
          x={layout.interceptor.x}
          y={layout.interceptor.y}
          scale={layout.interceptor.scale}
        />

        {/* Shared key chips */}
        <AnimatePresence>
          {state.samHasKey && (
            <SharedKeyChip
              key="sam-key"
              x={layout.samKey.x}
              y={layout.samKey.y}
              label={keyText}
              rotating={state.keyRotatingSam}
            />
          )}
          {state.noorHasKey && (
            <SharedKeyChip
              key="noor-key"
              x={layout.noorKey.x}
              y={layout.noorKey.y}
              label={keyText}
              rotating={state.keyRotatingNoor}
            />
          )}
          {state.interceptorHasKey && (
            <SharedKeyChip
              key="interceptor-key"
              x={layout.interceptorKey.x}
              y={layout.interceptorKey.y}
              label="GEKOPIEERD"
              variant="broken"
              danger
            />
          )}
        </AnimatePresence>

        {/* Traveling object */}
        <AnimatePresence>
          {traveler && traveler.kind !== 'none' && travelerCoord && (
            <motion.g
              key={traveler.kind}
              initial={{ x: travelerCoord.x, y: travelerCoord.y, scale: 0.88, opacity: 0 }}
              animate={{ x: travelerCoord.x, y: travelerCoord.y, scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 125, damping: 19 }}
            >
              {traveler.kind === 'key' ? (
                <g>
                  <rect x="-52" y="-20" width="104" height="40" rx="10" fill="#FFF1F2" stroke="#E11D48" strokeWidth="1.6" />
                  <KeyInlineSvg variant="broken" x={-28} y={0} scale={0.54} />
                  <text
                    x="12"
                    y="3.5"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="#9F1239"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {traveler.label ?? keyText}
                  </text>
                </g>
              ) : (
                <MessageBoxInlineSvg
                  mode={traveler.messageMode ?? 'plain'}
                  text={traveler.messageText ?? 'HALLO NOOR'}
                  lockVariant="none"
                  x={0}
                  y={0}
                  scale={isMobile ? 0.86 : 1}
                />
              )}
            </motion.g>
          )}
        </AnimatePresence>

        {state.interceptorNote && (
          <text
            x={isMobile ? 180 : 370}
            y={layout.noteY}
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            fill={
              state.interceptorStatus === 'danger'
                ? '#BE123C'
                : state.interceptorStatus === 'success'
                  ? '#047857'
                  : '#475569'
            }
            fontFamily="Inter, system-ui, sans-serif"
          >
            {state.interceptorNote}
          </text>
        )}
      </svg>
    </div>
  );
}

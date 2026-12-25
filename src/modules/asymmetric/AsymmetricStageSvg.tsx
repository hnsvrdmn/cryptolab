import { motion, AnimatePresence } from 'framer-motion';
import { ActorNodeSvg, type ActorStatus } from '../../components/svg/ActorNodeSvg';
import { KeyInlineSvg } from '../../components/svg/KeySvg';
import { MessageBoxInlineSvg, type MessageBoxMode } from '../../components/svg/MessageBoxSvg';
import { PadlockInlineSvg, type PadlockVariant } from '../../components/svg/PadlockSvg';
import { useIsMobile } from '../../hooks/useIsMobile';

export type TravelerKind = 'none' | 'padlock' | 'message';
export type TravelerPosition = 'sam' | 'bo' | 'noor';

export interface StageTraveler {
  kind: TravelerKind;
  position: TravelerPosition;
  label?: string;
  lockVariant?: PadlockVariant;
  padlockLocked?: boolean;
  messageMode?: MessageBoxMode;
  messageText?: string;
}

export interface StageState {
  samStatus: ActorStatus;
  noorStatus: ActorStatus;
  interceptorStatus: ActorStatus;
  statusLabel?: string;
  statusTone?: 'neutral' | 'emerald' | 'rose' | 'amber';
  interceptorNote?: string;
  showNoorVault: boolean;
  showNoorOpenPadlock?: boolean;
  showSamPadlock?: boolean;
  samPadlockVariant?: PadlockVariant;
  keyAtLock?: boolean;
  keyRotating?: boolean;
  tapActive?: boolean;
  traveler?: StageTraveler;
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

export function AsymmetricStageSvg({ state }: { state: StageState }) {
  const isMobile = useIsMobile(639);

  const layout = isMobile
    ? {
        viewBox: '0 0 360 320',
        sam: { x: 84, y: 78, scale: 0.9 },
        noor: { x: 276, y: 78, scale: 0.9 },
        bo: { x: 180, y: 264, scale: 0.92 },
        vault: { x: 276, y: 152 },
        wirePath: 'M 145 78 L 215 78',
        tapLine: { x1: 180, y1: 78, x2: 180, y2: 234 },
        travel: {
          sam: { x: 100, y: 146 },
          bo: { x: 180, y: 184 },
          noor: { x: 260, y: 146 },
        },
        samLock: { x: 84, y: 132, scale: 0.56 },
        noorOpenLock: { x: 276, y: 118, scale: 0.56 },
        keyAtLockTarget: { x: 264, y: 146 },
        noteY: 306,
      }
    : {
        viewBox: '0 0 740 270',
        sam: { x: 108, y: 110, scale: 1 },
        noor: { x: 632, y: 110, scale: 1 },
        bo: { x: 370, y: 210, scale: 1 },
        vault: { x: 632, y: 204 },
        wirePath: 'M 176 110 L 564 110',
        tapLine: { x1: 370, y1: 110, x2: 370, y2: 180 },
        travel: {
          sam: { x: 256, y: 110 },
          bo: { x: 370, y: 110 },
          noor: { x: 484, y: 110 },
        },
        samLock: { x: 108, y: 174, scale: 0.62 },
        noorOpenLock: { x: 632, y: 50, scale: 0.58 },
        keyAtLockTarget: { x: 540, y: 110 },
        noteY: 254,
      };

  const tone = state.statusTone ?? 'neutral';
  const traveler = state.traveler;
  const travelerCoord =
    traveler && traveler.kind !== 'none' ? layout.travel[traveler.position] : null;

  return (
    <div className="relative stage-dot-grid px-2 sm:px-4 pt-11 pb-2">
      {/* Compact top-left live status pill */}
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
        aria-label="Schematisch overzicht van netwerkverkeer tussen Sam, Noor en een meelezer"
      >
        {/* Main network line */}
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

        {/* Tap connection from interceptor to network line */}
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
          opacity={state.tapActive === false ? 0.35 : 0.9}
        />

        {/* Subtle pulse ring at tap junction */}
        {state.tapActive !== false && (
          <circle
            cx={isMobile ? 180 : 370}
            cy={isMobile ? 78 : 110}
            r="4.5"
            fill={state.interceptorStatus === 'danger' ? '#E11D48' : '#64748B'}
          />
        )}

        {/* Noor's private key vault */}
        <AnimatePresence>
          {state.showNoorVault && (
            <g transform={`translate(${layout.vault.x} ${layout.vault.y})`}>
              <motion.g
                key="noor-vault"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.25 }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              >
                <line x1="0" y1="-44" x2="0" y2="-24" stroke="#D97706" strokeWidth="1.4" strokeDasharray="3 3" />
                <rect
                  x="-64"
                  y="-22"
                  width="128"
                  height="44"
                  rx="10"
                  fill="#FFFBEB"
                  stroke="#F59E0B"
                  strokeWidth="1.4"
                />
                <text
                  x="14"
                  y="-3"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  letterSpacing="0.04em"
                  fill="#92400E"
                  fontFamily="Inter, system-ui, sans-serif"
                >
                  PRIVÉKLUIS
                </text>
                <text
                  x="14"
                  y="11"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="500"
                  fill="#B45309"
                  fontFamily="Inter, system-ui, sans-serif"
                >
                  Blijft bij Noor
                </text>
                {!state.keyAtLock && <KeyInlineSvg variant="gold" isSecret x={-38} y="0" scale={0.56} />}
              </motion.g>
            </g>
          )}
        </AnimatePresence>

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
          x={layout.bo.x}
          y={layout.bo.y}
          scale={layout.bo.scale}
        />

        {/* Static padlock beside Noor when she creates the pair */}
        <AnimatePresence>
          {state.showNoorOpenPadlock && (
            <motion.g
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.25 }}
            >
              <PadlockInlineSvg
                variant="noor"
                locked={false}
                glowing
                x={layout.noorOpenLock.x}
                y={layout.noorOpenLock.y}
                scale={layout.noorOpenLock.scale}
              />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Static open padlock held by Sam */}
        <AnimatePresence>
          {state.showSamPadlock && (
            <motion.g
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.25 }}
            >
              <PadlockInlineSvg
                variant={state.samPadlockVariant ?? 'noor'}
                locked={false}
                glowing
                x={layout.samLock.x}
                y={layout.samLock.y}
                scale={layout.samLock.scale}
              />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Traveling object (padlock or message capsule) */}
        <AnimatePresence>
          {traveler && traveler.kind !== 'none' && travelerCoord && (
            <motion.g
              key={traveler.kind}
              initial={{ x: travelerCoord.x, y: travelerCoord.y, scale: 0.86, opacity: 0 }}
              animate={{ x: travelerCoord.x, y: travelerCoord.y, scale: 1, opacity: 1 }}
              exit={{ scale: 0.86, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 125, damping: 19 }}
            >
              {traveler.kind === 'padlock' ? (
                <g>
                  <PadlockInlineSvg
                    variant={traveler.lockVariant ?? 'noor'}
                    locked={Boolean(traveler.padlockLocked)}
                    glowing
                    x={0}
                    y={0}
                    scale={isMobile ? 0.76 : 0.84}
                  />
                  {traveler.label && (
                    <g transform="translate(0 33)">
                      <rect
                        x="-50"
                        y="-9"
                        width="100"
                        height="18"
                        rx="9"
                        fill="#ECFDF5"
                        stroke="#059669"
                        strokeWidth="1.2"
                      />
                      <text
                        x="0"
                        y="3.5"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="600"
                        fill="#065F46"
                        fontFamily="Inter, system-ui, sans-serif"
                      >
                        {traveler.label}
                      </text>
                    </g>
                  )}
                </g>
              ) : (
                <MessageBoxInlineSvg
                  mode={traveler.messageMode ?? 'plain'}
                  text={traveler.messageText ?? 'Code 4829'}
                  lockVariant={traveler.lockVariant ?? 'noor'}
                  x={0}
                  y={0}
                  scale={isMobile ? 0.88 : 1}
                />
              )}
            </motion.g>
          )}
        </AnimatePresence>

        {/* Golden key gliding from vault to lockbox */}
        <AnimatePresence>
          {state.keyAtLock && (
            <motion.g
              initial={{
                x: layout.vault.x - 38,
                y: layout.vault.y,
                scale: 0.6,
                opacity: 0,
              }}
              animate={{
                x: layout.keyAtLockTarget.x,
                y: layout.keyAtLockTarget.y,
                scale: 0.78,
                opacity: 1,
              }}
              exit={{
                x: layout.vault.x - 38,
                y: layout.vault.y,
                scale: 0.6,
                opacity: 0,
              }}
              transition={{ type: 'spring', stiffness: 140, damping: 18 }}
            >
              <KeyInlineSvg variant="gold" rotating={state.keyRotating} isSecret x={0} y={0} scale={0.92} />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Clean non-overlapping caption under interceptor */}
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

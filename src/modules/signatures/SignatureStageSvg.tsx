import { motion, AnimatePresence } from 'framer-motion';
import { ActorNodeSvg, type ActorStatus } from '../../components/svg/ActorNodeSvg';
import { KeyInlineSvg } from '../../components/svg/KeySvg';
import { PadlockInlineSvg } from '../../components/svg/PadlockSvg';
import { useIsMobile } from '../../hooks/useIsMobile';

export type SigPacketPos = 'sam' | 'interceptor' | 'noor';

export interface SignatureStageState {
  samStatus: ActorStatus;
  noorStatus: ActorStatus;
  interceptorStatus: ActorStatus;
  statusLabel?: string;
  statusTone?: 'neutral' | 'emerald' | 'rose' | 'amber';
  interceptorNote?: string;
  showSamVault?: boolean;
  showNoorPublicKey?: boolean;
  keyRotatingSam?: boolean;
  packetPosition?: SigPacketPos | 'none';
  messageText?: string;
  messageTampered?: boolean;
  signatureValue?: number;
  signatureForged?: boolean;
  showVerificationResult?: 'valid' | 'invalid';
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

function truncateLabel(text: string, maxLen = 16): string {
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1)}…`;
}

export function SignatureStageSvg({ state }: { state: SignatureStageState }) {
  const isMobile = useIsMobile(639);

  const layout = isMobile
    ? {
        viewBox: '0 0 360 330',
        sam: { x: 84, y: 76, scale: 0.9 },
        noor: { x: 276, y: 76, scale: 0.9 },
        interceptor: { x: 180, y: 270, scale: 0.92 },
        samVault: { x: 84, y: 148 },
        noorPub: { x: 276, y: 148 },
        wirePath: 'M 145 76 L 215 76',
        tapLine: { x1: 180, y1: 76, x2: 180, y2: 240 },
        packet: {
          sam: { x: 102, y: 204 },
          interceptor: { x: 180, y: 204 },
          noor: { x: 258, y: 204 },
        },
        noteY: 314,
      }
    : {
        viewBox: '0 0 740 278',
        sam: { x: 108, y: 112, scale: 1 },
        noor: { x: 632, y: 112, scale: 1 },
        interceptor: { x: 370, y: 218, scale: 1 },
        samVault: { x: 108, y: 208 },
        noorPub: { x: 632, y: 208 },
        wirePath: 'M 176 112 L 564 112',
        tapLine: { x1: 370, y1: 112, x2: 370, y2: 188 },
        packet: {
          sam: { x: 256, y: 112 },
          interceptor: { x: 370, y: 112 },
          noor: { x: 484, y: 112 },
        },
        noteY: 262,
      };

  const tone = state.statusTone ?? 'neutral';
  const packetPos =
    state.packetPosition && state.packetPosition !== 'none'
      ? layout.packet[state.packetPosition]
      : null;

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
        aria-label="Schematisch overzicht van digitale handtekeningen tussen Sam, Noor en een meelezer"
      >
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
          cy={isMobile ? 76 : 112}
          r="4.5"
          fill={state.interceptorStatus === 'danger' ? '#E11D48' : '#64748B'}
        />

        {/* Sam's private signing key vault */}
        <AnimatePresence>
          {state.showSamVault && (
            <g transform={`translate(${layout.samVault.x} ${layout.samVault.y})`}>
              <motion.g
                key="sam-sig-vault"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.22 }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              >
                <line x1="0" y1="-44" x2="0" y2="-22" stroke="#D97706" strokeWidth="1.4" strokeDasharray="3 3" />
                <rect x="-64" y="-22" width="128" height="44" rx="10" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.4" />
                <KeyInlineSvg variant="gold" rotating={state.keyRotatingSam} isSecret x={-38} y="0" scale={0.54} />
                <text
                  x="14"
                  y="-3"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="0.04em"
                  fill="#92400E"
                  fontFamily="Inter, system-ui, sans-serif"
                >
                  PRIVÉSLEUTEL
                </text>
                <text
                  x="14"
                  y="11"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="500"
                  fill="#B45309"
                  fontFamily="JetBrains Mono, monospace"
                >
                  d = 7 (tekenen)
                </text>
              </motion.g>
            </g>
          )}
        </AnimatePresence>

        {/* Noor holds Sam's public key to verify */}
        <AnimatePresence>
          {state.showNoorPublicKey && (
            <g transform={`translate(${layout.noorPub.x} ${layout.noorPub.y})`}>
              <motion.g
                key="noor-pub-verify"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.22 }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              >
                <line x1="0" y1="-44" x2="0" y2="-22" stroke="#059669" strokeWidth="1.4" strokeDasharray="3 3" />
                <rect x="-64" y="-22" width="128" height="44" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
                <PadlockInlineSvg variant="noor" locked={false} x={-40} y="0" scale={0.52} />
                <text
                  x="14"
                  y="-3"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="0.04em"
                  fill="#065F46"
                  fontFamily="Inter, system-ui, sans-serif"
                >
                  SAMS PUBLIEKE
                </text>
                <text
                  x="14"
                  y="11"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="500"
                  fill="#047857"
                  fontFamily="JetBrains Mono, monospace"
                >
                  e = 3 (check)
                </text>
              </motion.g>
            </g>
          )}
        </AnimatePresence>

        {/* Actor nodes */}
        <ActorNodeSvg
          role="sender"
          title="Sam"
          subtitle="Ondertekenaar"
          status={state.samStatus}
          x={layout.sam.x}
          y={layout.sam.y}
          scale={layout.sam.scale}
        />
        <ActorNodeSvg
          role="receiver"
          title="Noor"
          subtitle="Controleur"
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

        {/* Traveling signed message packet */}
        <AnimatePresence>
          {packetPos && state.messageText && (
            <motion.g
              key="sig-packet"
              initial={{ x: packetPos.x, y: packetPos.y, scale: 0.88, opacity: 0 }}
              animate={{ x: packetPos.x, y: packetPos.y, scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 125, damping: 19 }}
            >
              {/* Readable message card */}
              <g transform="translate(0 -18)">
                <rect
                  x="-66"
                  y="-20"
                  width="132"
                  height="38"
                  rx="9"
                  fill={state.messageTampered ? '#FFF1F2' : '#FFFFFF'}
                  stroke={
                    state.showVerificationResult === 'valid'
                      ? '#059669'
                      : state.messageTampered || state.showVerificationResult === 'invalid'
                        ? '#E11D48'
                        : '#CBD5E1'
                  }
                  strokeWidth="1.7"
                />
                <text
                  x="0"
                  y="-5"
                  textAnchor="middle"
                  fontSize="8"
                  fontWeight="600"
                  letterSpacing="0.06em"
                  fill={state.messageTampered ? '#BE123C' : '#64748B'}
                  fontFamily="Inter, system-ui, sans-serif"
                >
                  {state.messageTampered ? 'BERICHT · AANGEPAST' : 'BERICHT (OPEN)'}
                </text>
                <text
                  x="0"
                  y="10"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="600"
                  fill="#0F172A"
                  fontFamily="Inter, system-ui, sans-serif"
                >
                  {truncateLabel(state.messageText, 16)}
                </text>
              </g>

              {/* Signature seal */}
              {state.signatureValue !== undefined && (
                <g transform="translate(0 22)">
                  <rect
                    x="-66"
                    y="-16"
                    width="132"
                    height="30"
                    rx="8"
                    fill={
                      state.signatureForged || state.showVerificationResult === 'invalid'
                        ? '#FFF1F2'
                        : state.showVerificationResult === 'valid'
                          ? '#ECFDF5'
                          : '#0F172A'
                    }
                    stroke={
                      state.signatureForged || state.showVerificationResult === 'invalid'
                        ? '#E11D48'
                        : state.showVerificationResult === 'valid'
                          ? '#059669'
                          : '#D97706'
                    }
                    strokeWidth="1.6"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={
                      state.signatureForged || state.showVerificationResult === 'invalid'
                        ? '#9F1239'
                        : state.showVerificationResult === 'valid'
                          ? '#065F46'
                          : '#FCD34D'
                    }
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {state.showVerificationResult === 'valid'
                      ? `✓ GELDIG (sig=${state.signatureValue})`
                      : state.showVerificationResult === 'invalid'
                        ? `✕ ONGELDIG (sig=${state.signatureValue})`
                        : state.signatureForged
                          ? `NEP-SIG: ${state.signatureValue}`
                          : `HANDTEKENING: ${state.signatureValue}`}
                  </text>
                </g>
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

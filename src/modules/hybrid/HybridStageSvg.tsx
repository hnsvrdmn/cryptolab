import { motion, AnimatePresence } from 'framer-motion';
import { ActorNodeSvg, type ActorStatus } from '../../components/svg/ActorNodeSvg';
import { KeyInlineSvg } from '../../components/svg/KeySvg';
import { PadlockInlineSvg } from '../../components/svg/PadlockSvg';
import { useIsMobile } from '../../hooks/useIsMobile';

export type HybridPacketPos = 'sam' | 'interceptor' | 'noor';

export interface HybridStageState {
  samStatus: ActorStatus;
  noorStatus: ActorStatus;
  interceptorStatus: ActorStatus;
  statusLabel?: string;
  statusTone?: 'neutral' | 'emerald' | 'rose' | 'amber';
  interceptorNote?: string;
  showNoorVault: boolean;
  showSamPublicLock?: boolean;
  showSamSessionKey?: boolean;
  showNoorSessionKey?: boolean;
  keyAtLock?: boolean;
  keyRotating?: boolean;
  packetPosition?: HybridPacketPos | 'none';
  showDataPacket?: boolean;
  dataEncrypted?: boolean;
  dataText?: string;
  showWrappedKey?: boolean;
  keyWrapped?: boolean;
  keyUnlockedAtNoor?: boolean;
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

export function HybridStageSvg({ state }: { state: HybridStageState }) {
  const isMobile = useIsMobile(639);

  const layout = isMobile
    ? {
        viewBox: '0 0 360 330',
        sam: { x: 84, y: 76, scale: 0.9 },
        noor: { x: 276, y: 76, scale: 0.9 },
        interceptor: { x: 180, y: 270, scale: 0.92 },
        vault: { x: 276, y: 148 },
        samKey: { x: 84, y: 132 },
        wirePath: 'M 145 76 L 215 76',
        tapLine: { x1: 180, y1: 76, x2: 180, y2: 240 },
        packet: {
          sam: { x: 102, y: 184 },
          interceptor: { x: 180, y: 194 },
          noor: { x: 256, y: 204 },
        },
        noteY: 314,
      }
    : {
        viewBox: '0 0 740 278',
        sam: { x: 108, y: 112, scale: 1 },
        noor: { x: 632, y: 112, scale: 1 },
        interceptor: { x: 370, y: 218, scale: 1 },
        vault: { x: 632, y: 208 },
        samKey: { x: 108, y: 176 },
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
  const packetPos = state.packetPosition && state.packetPosition !== 'none' ? layout.packet[state.packetPosition] : null;
  const showDual = Boolean(state.showDataPacket || state.showWrappedKey);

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
        aria-label="Schematisch overzicht van hybride encryptie tussen Sam, Noor en een meelezer"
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
          stroke={state.interceptorStatus === 'success' ? '#059669' : '#94A3B8'}
          strokeWidth="1.8"
          strokeDasharray="4 5"
        />
        <circle cx={isMobile ? 180 : 370} cy={isMobile ? 76 : 112} r="4.5" fill="#64748B" />

        {/* Noor's private key vault (outer plain g prevents transform override!) */}
        <AnimatePresence>
          {state.showNoorVault && (
            <g transform={`translate(${layout.vault.x} ${layout.vault.y})`}>
              <motion.g
                key="hybrid-vault"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.24 }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              >
                <line x1="0" y1="-44" x2="0" y2="-22" stroke="#D97706" strokeWidth="1.4" strokeDasharray="3 3" />
                <rect x="-64" y="-22" width="128" height="44" rx="10" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.4" />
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
                {!state.keyAtLock && <KeyInlineSvg variant="gold" isSecret x={-38} y="0" scale={0.55} />}
              </motion.g>
            </g>
          )}
        </AnimatePresence>

        {/* Sam's temporary session key chip */}
        <AnimatePresence>
          {state.showSamSessionKey && (
            <g transform={`translate(${layout.samKey.x} ${layout.samKey.y})`}>
              <motion.g
                key="sam-session-key"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.22 }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              >
                <rect x="-56" y="-17" width="112" height="34" rx="9" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.4" />
                <KeyInlineSvg variant="silver" x={-34} y={0} scale={0.44} />
                <text
                  x="10"
                  y="-1"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#0C4A6E"
                  fontFamily="Inter, system-ui, sans-serif"
                >
                  SESSIESLEUTEL
                </text>
                <text
                  x="10"
                  y="10"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="500"
                  fill="#0369A1"
                  fontFamily="JetBrains Mono, monospace"
                >
                  eenmalig (k = 5)
                </text>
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
          x={layout.interceptor.x}
          y={layout.interceptor.y}
          scale={layout.interceptor.scale}
        />

        {/* Sam holding Noor's open public padlock */}
        <AnimatePresence>
          {state.showSamPublicLock && (
            <g transform={`translate(${isMobile ? 128 : 162} ${isMobile ? 114 : 62})`}>
              <motion.g
                key="sam-pub-lock"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              >
                <PadlockInlineSvg variant="noor" locked={false} x={0} y={0} scale={0.5} />
              </motion.g>
            </g>
          )}
        </AnimatePresence>

        {/* Noor also has the recovered session key */}
        <AnimatePresence>
          {state.showNoorSessionKey && (
            <g transform={`translate(${isMobile ? 276 : 632} ${isMobile ? 196 : 52})`}>
              <motion.g
                key="noor-session-key"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              >
                <rect x="-54" y="-14" width="108" height="28" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.4" />
                <KeyInlineSvg variant="silver" x={-32} y={0} scale={0.4} />
                <text
                  x="11"
                  y="3.5"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#0C4A6E"
                  fontFamily="JetBrains Mono, monospace"
                >
                  k = 5
                </text>
              </motion.g>
            </g>
          )}
        </AnimatePresence>

        {/* Dual hybrid bundle traveling along the wire */}
        <AnimatePresence>
          {showDual && packetPos && (
            <motion.g
              key="hybrid-bundle"
              initial={{ x: packetPos.x, y: packetPos.y, scale: 0.88, opacity: 0 }}
              animate={{ x: packetPos.x, y: packetPos.y, scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 125, damping: 19 }}
            >
              {/* Top: Large symmetric data packet */}
              {state.showDataPacket && (
                <g transform="translate(0 -24)">
                  <rect
                    x="-62"
                    y="-20"
                    width="124"
                    height="38"
                    rx="9"
                    fill={state.dataEncrypted ? '#0F172A' : '#FFFFFF'}
                    stroke={state.dataEncrypted ? '#0284C7' : '#059669'}
                    strokeWidth="1.7"
                  />
                  <text
                    x="0"
                    y="-5"
                    textAnchor="middle"
                    fontSize="8"
                    fontWeight="600"
                    letterSpacing="0.06em"
                    fill={state.dataEncrypted ? '#7DD3FC' : '#059669'}
                    fontFamily="Inter, system-ui, sans-serif"
                  >
                    {state.dataEncrypted ? 'DATA · SYMMETRISCH' : 'DATA · GEOPEND'}
                  </text>
                  <text
                    x="0"
                    y="10"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fill={state.dataEncrypted ? '#F8FAFC' : '#0F172A'}
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {state.dataText ?? 'Foto_vakantie.jpg'}
                  </text>
                </g>
              )}

              {/* Bottom: Small asymmetrically wrapped session key */}
              {state.showWrappedKey && (
                <g transform="translate(0 24)">
                  <rect
                    x="-62"
                    y="-18"
                    width="124"
                    height="34"
                    rx="9"
                    fill={state.keyWrapped ? '#0F172A' : '#F0F9FF'}
                    stroke={state.keyUnlockedAtNoor ? '#059669' : state.keyWrapped ? '#059669' : '#0284C7'}
                    strokeWidth="1.6"
                  />
                  <text
                    x="0"
                    y="-4"
                    textAnchor="middle"
                    fontSize="7.8"
                    fontWeight="600"
                    letterSpacing="0.05em"
                    fill={state.keyWrapped ? '#6EE7B7' : '#0369A1'}
                    fontFamily="Inter, system-ui, sans-serif"
                  >
                    {state.keyWrapped ? 'SLEUTEL · ASYMMETRISCH' : 'SESSIESLEUTEL'}
                  </text>
                  <text
                    x="0"
                    y="9.5"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="600"
                    fill={state.keyWrapped ? '#F8FAFC' : '#0C4A6E'}
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {state.keyWrapped ? 'k=5 → 26' : 'k = 5'}
                  </text>
                  {state.keyWrapped && (
                    <PadlockInlineSvg variant="noor" locked x={54} y={-14} scale={0.38} />
                  )}
                </g>
              )}
            </motion.g>
          )}
        </AnimatePresence>

        {/* Noor's private key gliding to unlock the wrapped session key */}
        <AnimatePresence>
          {state.keyAtLock && (
            <motion.g
              initial={{ x: layout.vault.x - 38, y: layout.vault.y, scale: 0.6, opacity: 0 }}
              animate={{
                x: isMobile ? 256 : 548,
                y: isMobile ? 228 : 136,
                scale: 0.72,
                opacity: 1,
              }}
              exit={{ x: layout.vault.x - 38, y: layout.vault.y, scale: 0.6, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 140, damping: 18 }}
            >
              <KeyInlineSvg variant="gold" rotating={state.keyRotating} isSecret x={0} y={0} scale={0.85} />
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
            fill={state.interceptorStatus === 'success' ? '#047857' : '#475569'}
            fontFamily="Inter, system-ui, sans-serif"
          >
            {state.interceptorNote}
          </text>
        )}
      </svg>
    </div>
  );
}

import { motion } from 'framer-motion';
import { useIsMobile } from '../../hooks/useIsMobile';
import { hashToPaletteBlocks, simpleHashHex } from './hashHelper';

interface HashMachineStageSvgProps {
  input: string;
  compareInput?: string;
  showOneWay?: boolean;
  labelA?: string;
  labelB?: string;
}

function truncateLabel(text: string, maxLen = 18): string {
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1)}…`;
}

function DesktopRow({
  text,
  y,
  tag,
  showOneWay,
  highlightDiff,
}: {
  text: string;
  y: number;
  tag?: string;
  showOneWay?: boolean;
  highlightDiff?: boolean;
}) {
  const hash = simpleHashHex(text);
  const blocks = hashToPaletteBlocks(hash);

  return (
    <g transform={`translate(0 ${y})`}>
      <rect
        x="24"
        y="-30"
        width="196"
        height="60"
        rx="12"
        fill="#FFFFFF"
        stroke={highlightDiff ? '#0284C7' : '#CBD5E1'}
        strokeWidth="1.6"
      />
      <text
        x="38"
        y="-10"
        fontSize="9"
        fontWeight="600"
        letterSpacing="0.06em"
        fill="#64748B"
        fontFamily="Inter, system-ui, sans-serif"
      >
        {tag ? `${tag} · ` : ''}
        {text.length} TEKENS
      </text>
      <text
        x="38"
        y="12"
        fontSize="13"
        fontWeight="600"
        fill="#0F172A"
        fontFamily="Inter, system-ui, sans-serif"
      >
        {truncateLabel(text || ' ', 19)}
      </text>

      <motion.line
        x1="224"
        y1="0"
        x2="288"
        y2="0"
        stroke="#475569"
        strokeWidth="2"
        strokeDasharray="5 5"
        animate={{ strokeDashoffset: [0, -20] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
      />
      <path d="M282 -5 L290 0 L282 5" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="294" y="-34" width="136" height="68" rx="14" fill="#0F172A" />
      <g transform="translate(322 0)" stroke="#10B981" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M-9 8 C-9 -2 -5 -10 0 -10 C5 -10 9 -2 9 8" />
        <path d="M-5 10 C-5 1 -2.5 -5 0 -5 C2.5 -5 5 1 5 10" />
        <line x1="0" y1="0" x2="0" y2="11" />
      </g>
      <text
        x="379"
        y="-4"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        letterSpacing="0.06em"
        fill="#F8FAFC"
        fontFamily="Inter, system-ui, sans-serif"
      >
        HASH
      </text>
      <text
        x="379"
        y="10"
        textAnchor="middle"
        fontSize="9"
        fontWeight="500"
        fill="#94A3B8"
        fontFamily="Inter, system-ui, sans-serif"
      >
        vaste lengte
      </text>

      <motion.line
        x1="434"
        y1="0"
        x2="494"
        y2="0"
        stroke="#059669"
        strokeWidth="2"
        strokeDasharray="5 5"
        animate={{ strokeDashoffset: [0, -20] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
      />
      <path d="M488 -5 L496 0 L488 5" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {showOneWay && (
        <g transform="translate(362 58)">
          <line x1="120" y1="0" x2="-120" y2="0" stroke="#E11D48" strokeWidth="1.6" strokeDasharray="4 4" />
          <path d="M-114 -5 L-122 0 L-114 5" fill="none" stroke="#E11D48" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="-78" y="-12" width="156" height="24" rx="12" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="1.2" />
          <text
            x="0"
            y="4"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill="#9F1239"
            fontFamily="Inter, system-ui, sans-serif"
          >
            ✕ Niet terug te draaien
          </text>
        </g>
      )}

      <rect
        x="500"
        y="-34"
        width="206"
        height="68"
        rx="12"
        fill="#FFFFFF"
        stroke="#059669"
        strokeWidth="1.6"
      />
      <text
        x="516"
        y="-15"
        fontSize="8.8"
        fontWeight="600"
        letterSpacing="0.06em"
        fill="#047857"
        fontFamily="Inter, system-ui, sans-serif"
      >
        VINGERAFRUK · 8 TEKENS
      </text>
      <text
        x="516"
        y="6"
        fontSize="16"
        fontWeight="700"
        letterSpacing="0.08em"
        fill="#0F172A"
        fontFamily="JetBrains Mono, monospace"
      >
        {hash}
      </text>
      <g transform="translate(516 14)">
        {blocks.map((color, idx) => (
          <motion.rect
            key={`${hash}-${idx}`}
            x={idx * 22}
            y="0"
            width="18"
            height="10"
            rx="3"
            fill={color}
            initial={{ scaleY: 0.4, opacity: 0.4 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.25, delay: idx * 0.02 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
        ))}
      </g>
    </g>
  );
}

function MobileCard({
  text,
  tag,
  showOneWay,
  highlightDiff,
}: {
  text: string;
  tag?: string;
  showOneWay?: boolean;
  highlightDiff?: boolean;
}) {
  const hash = simpleHashHex(text);
  const blocks = hashToPaletteBlocks(hash);

  return (
    <div className="space-y-2">
      <div
        className={`rounded-xl bg-white border p-3 ${
          highlightDiff ? 'border-sky-300' : 'border-slate-200'
        }`}
      >
        <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
          {tag ? `${tag} · ` : ''}
          {text.length} tekens
        </div>
        <div className="text-sm font-semibold text-slate-900 truncate mt-0.5">{text || ' '}</div>
      </div>

      <div className="flex items-center justify-center gap-2 text-[11px] font-semibold text-slate-600">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 text-white px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          HASH → vaste lengte
        </span>
        {showOneWay && (
          <span className="inline-flex items-center rounded-full bg-rose-50 border border-rose-200 text-rose-800 px-2.5 py-1">
            ✕ Niet terug
          </span>
        )}
      </div>

      <div className="rounded-xl bg-white border border-emerald-400 p-3 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-emerald-700">
            Vingerafdruk · 8 tekens
          </span>
          <span className="font-mono text-sm font-bold tracking-wider text-slate-900">{hash}</span>
        </div>
        <div className="grid grid-cols-8 gap-1">
          {blocks.map((color, idx) => (
            <motion.div
              key={`${hash}-${idx}`}
              initial={{ scaleY: 0.4, opacity: 0.4 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ duration: 0.2, delay: idx * 0.02 }}
              className="h-2.5 rounded-xs"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function HashMachineStageSvg({
  input,
  compareInput,
  showOneWay = false,
  labelA,
  labelB,
}: HashMachineStageSvgProps) {
  const isMobile = useIsMobile(639);
  const isCompare = compareInput !== undefined;

  if (isMobile) {
    return (
      <div className="stage-dot-grid p-4 space-y-4">
        <MobileCard
          text={input}
          tag={labelA ?? (isCompare ? 'Invoer A' : 'Invoer')}
          showOneWay={showOneWay}
        />
        {isCompare && (
          <div className="pt-3 border-t border-slate-200/80">
            <MobileCard text={compareInput} tag={labelB ?? 'Invoer B'} highlightDiff />
          </div>
        )}
      </div>
    );
  }

  const viewBox = isCompare ? '0 0 730 220' : showOneWay ? '0 0 730 185' : '0 0 730 140';

  return (
    <div className="stage-dot-grid px-4 py-4">
      <svg
        viewBox={viewBox}
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Visuele hash-machine die invoer omzet in een vingerafdruk van vaste lengte"
      >
        {isCompare ? (
          <>
            <DesktopRow text={input} y={62} tag={labelA ?? 'INVOER A'} />
            <DesktopRow text={compareInput} y={158} tag={labelB ?? 'INVOER B'} highlightDiff />
          </>
        ) : (
          <DesktopRow text={input} y={70} tag={labelA} showOneWay={showOneWay} />
        )}
      </svg>
    </div>
  );
}

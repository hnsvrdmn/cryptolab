import type { CryptoModuleId } from '../../modules/types';

interface ModuleIconSvgProps {
  id: CryptoModuleId;
  size?: number;
  className?: string;
}

export function ModuleIconSvg({ id, size = 36, className }: ModuleIconSvgProps) {
  switch (id) {
    case 'asymmetric':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
          <path
            d="M12 22V15C12 10.582 15.582 7 20 7C24.418 7 28 10.582 28 15"
            stroke="#475569"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="8" y="21" width="24" height="19" rx="5" fill="#ECFDF5" stroke="#059669" strokeWidth="2.4" />
          <circle cx="20" cy="30.5" r="2.5" fill="#059669" />
          <g transform="translate(24 22) rotate(-32)">
            <circle cx="6" cy="11" r="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.2" />
            <line x1="11" y1="11" x2="21" y2="11" stroke="#D97706" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="17" y1="11" x2="17" y2="15.5" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'symmetric':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
          <circle cx="14" cy="18" r="5.5" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2.2" />
          <line x1="19.5" y1="18" x2="36" y2="18" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="30" y1="18" x2="30" y2="23" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="34" cy="31" r="5.5" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2.2" />
          <line x1="28.5" y1="31" x2="12" y2="31" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="18" y1="31" x2="18" y2="26" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'hybrid':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
          <rect x="7" y="12" width="16" height="24" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <circle cx="15" cy="21" r="2.2" fill="#059669" />
          <path d="M15 23.2V28" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M23 24H27" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="2 2" />
          <path
            d="M35 12L28 24H34L32 36L40 22H34L35 12Z"
            fill="#FEF3C7"
            stroke="#D97706"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'hashing':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#F8FAFC" stroke="#475569" strokeWidth="2.2" />
          <path d="M17 28C17 21.5 20.1 17 24 17C27.9 17 31 21.5 31 28" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M20.5 30.5C20.5 24 22.1 21 24 21C25.9 21 27.5 24 27.5 30.5" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="24" y1="24.5" x2="24" y2="32.5" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'signatures':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
          <rect x="9" y="7" width="28" height="34" rx="5" fill="#F8FAFC" stroke="#475569" strokeWidth="2.2" />
          <line x1="15" y1="15" x2="31" y2="15" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="15" y1="21" x2="27" y2="21" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M14 31 Q18 26 21 31 Q23 34 26 29 Q28 27 30 31" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
          <circle cx="35" cy="35" r="7" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <path d="M32 35L34 37L38 33" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

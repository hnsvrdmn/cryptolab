const FINGERPRINT_COLORS = [
  '#0F172A',
  '#334155',
  '#059669',
  '#10B981',
  '#0284C7',
  '#0EA5E9',
  '#4F46E5',
  '#6366F1',
  '#7C3AED',
  '#A855F7',
  '#D97706',
  '#F59E0B',
  '#E11D48',
  '#F43F5E',
  '#0D9488',
  '#14B8A6',
] as const;

/**
 * Deterministic 32-bit avalanche hash (FNV-1a + Murmur-style finalizer)
 * strictly for visual education. Returns 8 uppercase hex characters.
 * Changing even a single character produces a completely different output.
 */
export function simpleHashHex(input: string): string {
  let h = 0x811c9dc5;

  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }

  // Avalanche finalizer
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;

  return (h >>> 0).toString(16).toUpperCase().padStart(8, '0');
}

export function hashToPaletteBlocks(hex: string): string[] {
  return hex.split('').map((ch) => {
    const val = Number.parseInt(ch, 16);
    const idx = Number.isNaN(val) ? 0 : val % FINGERPRINT_COLORS.length;
    return FINGERPRINT_COLORS[idx];
  });
}

export function countHashDifferences(hexA: string, hexB: string): number {
  const len = Math.max(hexA.length, hexB.length);
  let diff = 0;
  for (let i = 0; i < len; i += 1) {
    if (hexA[i] !== hexB[i]) diff += 1;
  }
  return diff;
}

export interface MiniHashStep {
  letter: string;
  letterNum: number;
  prev: number;
  raw: number;
  remainder: number;
}

export interface MiniHashResult {
  cleanWord: string;
  steps: MiniHashStep[];
  rawFinalBeforeMod: number;
  finalHash: string;
}

/**
 * Transparent 2-digit educational hash on a clock of 100.
 * Lets a 12-year-old verify every multiplication and remainder by hand.
 */
export function computeMiniHashSteps(word: string): MiniHashResult {
  const cleanWord = word.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 8) || 'KAT';
  const steps: MiniHashStep[] = [];
  let prev = 0;

  for (let i = 0; i < cleanWord.length; i += 1) {
    const letter = cleanWord[i];
    const letterNum = letter.charCodeAt(0) - 64; // A=1 .. Z=26
    const raw = prev * 7 + letterNum;
    const remainder = raw % 100;
    steps.push({ letter, letterNum, prev, raw, remainder });
    prev = remainder;
  }

  const rawFinalBeforeMod = prev * 31 + 13;
  const finalValue = rawFinalBeforeMod % 100;

  return {
    cleanWord,
    steps,
    rawFinalBeforeMod,
    finalHash: String(finalValue).padStart(2, '0'),
  };
}

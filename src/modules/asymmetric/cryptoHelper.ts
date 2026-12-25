export type LockId = 'noor' | 'other';

const SCRAMBLE_ALPHABET =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*?+=-';

/**
 * Deterministic reversible visual scramble used solely for education.
 * Turns readable text into unreadable cipher symbols so learners immediately
 * see why a locked message cannot be read without the matching key.
 */
function charCodeShift(padlockId: LockId, index: number): number {
  const seed = padlockId === 'noor' ? 19 : 37;
  return (seed + index * 11) % SCRAMBLE_ALPHABET.length;
}

function encodeSegment(text: string, padlockId: LockId): string {
  const trimmed = text.trim() || 'Code 4829';
  const result: string[] = [];

  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    const alphaIndex = SCRAMBLE_ALPHABET.indexOf(ch);
    if (alphaIndex !== -1) {
      const shifted = (alphaIndex + charCodeShift(padlockId, i)) % SCRAMBLE_ALPHABET.length;
      result.push(SCRAMBLE_ALPHABET[shifted]);
    } else if (ch === ' ') {
      result.push(padlockId === 'noor' ? '§' : '¤');
    } else {
      result.push(ch);
    }
  }

  return result.join('');
}

function decodeSegment(cipher: string, padlockId: LockId): string {
  const result: string[] = [];

  for (let i = 0; i < cipher.length; i += 1) {
    const ch = cipher[i];
    if (ch === '§' && padlockId === 'noor') {
      result.push(' ');
      continue;
    }
    if (ch === '¤' && padlockId === 'other') {
      result.push(' ');
      continue;
    }
    const alphaIndex = SCRAMBLE_ALPHABET.indexOf(ch);
    if (alphaIndex !== -1) {
      const shifted =
        (alphaIndex - charCodeShift(padlockId, i) + SCRAMBLE_ALPHABET.length * 4) %
        SCRAMBLE_ALPHABET.length;
      result.push(SCRAMBLE_ALPHABET[shifted]);
    } else {
      result.push(ch);
    }
  }

  return result.join('');
}

export function lockMessage(plainText: string, padlockId: LockId): string {
  const clean = plainText.trim() || 'Code 4829';
  const encoded = encodeSegment(clean, padlockId);
  if (encoded === clean && clean.length > 0) {
    return `${encoded}#`;
  }
  return encoded;
}

export function unlockMessage(
  cipherText: string,
  keyId: LockId,
  originalPadlockId: LockId,
): { ok: boolean; text: string } {
  if (keyId !== originalPadlockId) {
    return { ok: false, text: cipherText };
  }
  return { ok: true, text: decodeSegment(cipherText, keyId) };
}

/**
 * Tiny RSA example with real math on small numbers:
 * p = 3, q = 11 => n = 33, phi(n) = 20, e = 3, d = 7 (3 * 7 = 21 ≡ 1 mod 20)
 * Works for every integer m in [0, 32].
 */
export const TOY_RSA = {
  p: 3,
  q: 11,
  n: 33,
  e: 3,
  d: 7,
} as const;

export const WRONG_RSA_KEY = 5;

export const FRIENDLY_RSA_NUMBERS = [2, 4, 5, 7, 8, 13, 14, 15, 17, 19, 25, 29] as const;

export interface ModStep {
  step: number;
  prev: number;
  base: number;
  product: number;
  remainder: number;
}

export function modPow(base: number, exp: number, mod: number): number {
  let result = 1;
  let b = ((base % mod) + mod) % mod;
  let e = exp;

  while (e > 0) {
    if (e % 2 === 1) {
      result = (result * b) % mod;
    }
    e = Math.floor(e / 2);
    b = (b * b) % mod;
  }

  return result;
}

/**
 * Returns every step of computing base^exp mod mod by repeated multiplication,
 * keeping intermediate products small so a 12-year-old can follow each jump.
 */
export function getModularPowerSteps(base: number, exp: number, mod: number): ModStep[] {
  const steps: ModStep[] = [];
  const normalizedBase = ((base % mod) + mod) % mod;
  let prev = 1;

  for (let step = 1; step <= exp; step += 1) {
    const product = step === 1 ? normalizedBase : prev * normalizedBase;
    const remainder = product % mod;
    steps.push({
      step,
      prev,
      base: normalizedBase,
      product,
      remainder,
    });
    prev = remainder;
  }

  return steps;
}

export function toyEncrypt(m: number): number {
  return modPow(m, TOY_RSA.e, TOY_RSA.n);
}

export function toyDecrypt(c: number): number {
  return modPow(c, TOY_RSA.d, TOY_RSA.n);
}

export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

/**
 * Simple educational Caesar shift on A-Z / a-z.
 * Spaces, digits, and punctuation stay unchanged so a 12-year-old
 * can verify every single letter by hand on the alphabet wheel.
 */
export function caesarShift(text: string, shift: number): string {
  const normalized = ((shift % 26) + 26) % 26;
  let out = '';

  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    if (code >= 65 && code <= 90) {
      out += String.fromCharCode(((code - 65 + normalized) % 26) + 65);
    } else if (code >= 97 && code <= 122) {
      out += String.fromCharCode(((code - 97 + normalized) % 26) + 97);
    } else {
      out += text[i];
    }
  }

  return out;
}

export function caesarUnshift(text: string, shift: number): string {
  return caesarShift(text, -shift);
}

export function symmetricEncrypt(text: string, key: number): string {
  const clean = text.trim() || 'HALLO NOOR';
  return caesarShift(clean, key);
}

export function symmetricDecrypt(
  cipher: string,
  key: number,
  originalKey: number,
): { ok: boolean; text: string } {
  const normalizedKey = ((key % 26) + 26) % 26;
  const normalizedOrig = ((originalKey % 26) + 26) % 26;
  const decoded = caesarUnshift(cipher, normalizedKey);
  return {
    ok: normalizedKey === normalizedOrig,
    text: decoded,
  };
}

/**
 * Maps an uppercase/lowercase letter to 1..26, or null if not A-Z.
 */
export function letterToNumber(ch: string): number | null {
  if (ch.length !== 1) return null;
  const code = ch.toUpperCase().charCodeAt(0);
  if (code >= 65 && code <= 90) return code - 64;
  return null;
}

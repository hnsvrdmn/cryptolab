import { TOY_RSA, modPow } from '../asymmetric/cryptoHelper.ts';
import { simpleHashHex } from '../hashing/hashHelper.ts';

/**
 * Valid clock-33 hash targets chosen to avoid RSA fixed points
 * {0, 1, 10, 11, 12, 21, 22, 23, 32} so signHash(h) is always distinct from h.
 */
export const SIGNATURE_HASH_VALUES = [
  2, 3, 4, 5, 6, 7, 8, 9, 13, 14, 15, 16, 17, 18, 19, 20, 24, 25, 26, 27, 28, 29, 30, 31,
] as const;

export function miniHash33(text: string): number {
  const hex = simpleHashHex(text);
  const num = Number.parseInt(hex, 16);
  return SIGNATURE_HASH_VALUES[num % SIGNATURE_HASH_VALUES.length];
}

/**
 * Sam signs the hash using his private key d = 7 on clock n = 33.
 */
export function signHash(h: number): number {
  return modPow(h, TOY_RSA.d, TOY_RSA.n);
}

/**
 * Noor checks the signature using Sam's public key e = 3 on clock n = 33.
 */
export function verifySignature(signature: number): number {
  return modPow(signature, TOY_RSA.e, TOY_RSA.n);
}

export function checkSignedMessage(
  receivedText: string,
  signature: number,
): { computedHash: number; signatureHash: number; valid: boolean } {
  const computedHash = miniHash33(receivedText);
  const signatureHash = verifySignature(signature);
  return {
    computedHash,
    signatureHash,
    valid: computedHash === signatureHash,
  };
}

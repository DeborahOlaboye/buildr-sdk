import {
  MAX_GITHUB_HANDLE_LENGTH,
  MAX_WALLET_ADDRESS_LENGTH,
  MIN_GITHUB_HANDLE_LENGTH,
  MIN_WALLET_ADDRESS_LENGTH,
} from './constants';

/** Convert micro-STX to STX (divide by 1,000,000). */
export function microToStx(ustx: number): number {
  return ustx / 1_000_000;
}

/** Convert STX to micro-STX (multiply by 1,000,000). */
export function stxToMicro(stx: number): number {
  return Math.round(stx * 1_000_000);
}

/**
 * Format a micro-STX amount as a human-readable STX string.
 * @example formatStx(10_000_000) → "10 STX"
 */
export function formatStx(ustx: number, decimals = 2): string {
  const stx = microToStx(ustx);
  const formatted =
    stx % 1 === 0 ? stx.toString() : stx.toFixed(decimals).replace(/\.?0+$/, '');
  return `${formatted} STX`;
}

/**
 * Shorten a Stacks address for display purposes.
 * @example truncateAddress("SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ") → "SP2J…V9EJ"
 */
export function truncateAddress(address: string, prefixLen = 4, suffixLen = 4): string {
  if (address.length <= prefixLen + suffixLen + 1) return address;
  return `${address.slice(0, prefixLen)}…${address.slice(-suffixLen)}`;
}

/**
 * Validate that a string looks like a Stacks principal address.
 * Checks prefix (SP/ST/SM/SN) and length range — does not verify the checksum.
 */
export function validateAddress(address: string): boolean {
  if (
    address.length < MIN_WALLET_ADDRESS_LENGTH ||
    address.length > MAX_WALLET_ADDRESS_LENGTH
  ) {
    return false;
  }
  return /^S[PTMN][0-9A-Z]+$/.test(address);
}

/**
 * Validate a GitHub handle against GitHub's own constraints.
 * Must be 1–39 chars, alphanumeric + hyphens, no leading/trailing hyphens,
 * no consecutive hyphens.
 */
export function validateGithubHandle(handle: string): boolean {
  if (
    handle.length < MIN_GITHUB_HANDLE_LENGTH ||
    handle.length > MAX_GITHUB_HANDLE_LENGTH
  ) {
    return false;
  }
  return /^[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?$/.test(handle) &&
    !handle.includes('--');
}

/**
 * Format a raw builder score for display.
 * @example formatScore(1240) → "1,240"
 */
export function formatScore(score: number): string {
  return score.toLocaleString('en-US');
}

/**
 * Return a human-readable block-time estimate.
 * Stacks blocks target ~10 minutes; this is an approximation.
 */
export function blocksToMinutes(blocks: number): number {
  return blocks * 10;
}

import { describe, expect, it } from 'vitest';
import {
  blocksToMinutes,
  formatScore,
  formatStx,
  microToStx,
  stxToMicro,
  truncateAddress,
  validateAddress,
  validateGithubHandle,
} from '../src/utils';

describe('microToStx', () => {
  it('converts 1_000_000 to 1', () => {
    expect(microToStx(1_000_000)).toBe(1);
  });
  it('converts 10_000_000 to 10', () => {
    expect(microToStx(10_000_000)).toBe(10);
  });
  it('handles 0', () => {
    expect(microToStx(0)).toBe(0);
  });
});

describe('stxToMicro', () => {
  it('converts 1 to 1_000_000', () => {
    expect(stxToMicro(1)).toBe(1_000_000);
  });
  it('rounds fractional micro-STX', () => {
    expect(stxToMicro(0.1)).toBe(100_000);
  });
});

describe('formatStx', () => {
  it('formats whole amounts without decimals', () => {
    expect(formatStx(10_000_000)).toBe('10 STX');
  });
  it('formats fractional amounts', () => {
    expect(formatStx(1_500_000)).toBe('1.5 STX');
  });
  it('formats 0', () => {
    expect(formatStx(0)).toBe('0 STX');
  });
  it('respects decimals param', () => {
    expect(formatStx(1_234_000, 3)).toBe('1.234 STX');
  });
});

describe('truncateAddress', () => {
  const addr = 'SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ';
  it('truncates a long address', () => {
    expect(truncateAddress(addr)).toBe('SP2J…V9EJ');
  });
  it('returns short addresses as-is', () => {
    expect(truncateAddress('SP2J')).toBe('SP2J');
  });
});

describe('validateAddress', () => {
  it('accepts a valid mainnet address', () => {
    expect(validateAddress('SP2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ')).toBe(true);
  });
  it('accepts a valid testnet address', () => {
    expect(validateAddress('ST2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKQVX40R')).toBe(true);
  });
  it('rejects a too-short string', () => {
    expect(validateAddress('SP123')).toBe(false);
  });
  it('rejects a string with wrong prefix', () => {
    expect(validateAddress('AB2J6ZY48GV1EZ5V2V5RB9MP66SW86PYKKNRV9EJ')).toBe(false);
  });
});

describe('validateGithubHandle', () => {
  it('accepts valid handles', () => {
    expect(validateGithubHandle('octocat')).toBe(true);
    expect(validateGithubHandle('my-handle')).toBe(true);
  });
  it('rejects handles with leading hyphens', () => {
    expect(validateGithubHandle('-octocat')).toBe(false);
  });
  it('rejects handles with trailing hyphens', () => {
    expect(validateGithubHandle('octocat-')).toBe(false);
  });
  it('rejects handles with consecutive hyphens', () => {
    expect(validateGithubHandle('octo--cat')).toBe(false);
  });
  it('rejects empty string', () => {
    expect(validateGithubHandle('')).toBe(false);
  });
  it('rejects handle longer than 39 chars', () => {
    expect(validateGithubHandle('a'.repeat(40))).toBe(false);
  });
});

describe('formatScore', () => {
  it('formats with thousands separator', () => {
    expect(formatScore(1240)).toBe('1,240');
  });
  it('formats 0', () => {
    expect(formatScore(0)).toBe('0');
  });
});

describe('blocksToMinutes', () => {
  it('converts blocks to minutes at 10min/block', () => {
    expect(blocksToMinutes(6)).toBe(60);
    expect(blocksToMinutes(144)).toBe(1440);
  });
});

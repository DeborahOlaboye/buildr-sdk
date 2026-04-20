import { describe, expect, it } from 'vitest';
import { computeScore } from '../src/contracts/scores';
import { SCORE_WEIGHT_GITHUB, SCORE_WEIGHT_ONCHAIN } from '../src/constants';

describe('computeScore', () => {
  it('computes weighted score correctly', () => {
    expect(computeScore(2, 3)).toBe(2 * SCORE_WEIGHT_ONCHAIN + 3 * SCORE_WEIGHT_GITHUB);
  });
  it('returns 0 when both inputs are 0', () => {
    expect(computeScore(0, 0)).toBe(0);
  });
  it('weights onchain activity higher than github', () => {
    const onchainOnly = computeScore(1, 0);
    const githubOnly = computeScore(0, 1);
    expect(onchainOnly).toBeGreaterThan(githubOnly);
  });
  it('handles large values without overflow', () => {
    const score = computeScore(1000, 1000);
    expect(score).toBe(100_000);
  });
});

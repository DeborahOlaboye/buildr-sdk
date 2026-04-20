import { describe, expect, it } from 'vitest';
import {
  CYCLE_ANNUAL,
  CYCLE_MONTHLY,
  MAX_REWARD_WINNERS,
  PRICE_PRO_ANNUAL_USTX,
  PRICE_PRO_MONTHLY_USTX,
  PROGRAM_STATE_CLOSED,
  PROGRAM_STATE_FINALISING,
  PROGRAM_STATE_OPEN,
  PROGRAM_STATE_PENDING,
  SCORE_WEIGHT_GITHUB,
  SCORE_WEIGHT_ONCHAIN,
  TIER_ENTERPRISE,
  TIER_FREE,
  TIER_PRO,
} from '../src/constants';

describe('score weights', () => {
  it('sum to 100', () => {
    expect(SCORE_WEIGHT_ONCHAIN + SCORE_WEIGHT_GITHUB).toBe(100);
  });
  it('onchain weight is 60', () => {
    expect(SCORE_WEIGHT_ONCHAIN).toBe(60);
  });
  it('github weight is 40', () => {
    expect(SCORE_WEIGHT_GITHUB).toBe(40);
  });
});

describe('subscription tiers', () => {
  it('free is 0', () => expect(TIER_FREE).toBe(0));
  it('pro is 1', () => expect(TIER_PRO).toBe(1));
  it('enterprise is 2', () => expect(TIER_ENTERPRISE).toBe(2));
});

describe('billing cycles', () => {
  it('monthly is 0', () => expect(CYCLE_MONTHLY).toBe(0));
  it('annual is 1', () => expect(CYCLE_ANNUAL).toBe(1));
});

describe('program states', () => {
  it('pending is 0', () => expect(PROGRAM_STATE_PENDING).toBe(0));
  it('open is 1', () => expect(PROGRAM_STATE_OPEN).toBe(1));
  it('finalising is 2', () => expect(PROGRAM_STATE_FINALISING).toBe(2));
  it('closed is 3', () => expect(PROGRAM_STATE_CLOSED).toBe(3));
});

describe('subscription prices', () => {
  it('pro monthly is 10 STX', () => {
    expect(PRICE_PRO_MONTHLY_USTX).toBe(10_000_000);
  });
  it('pro annual is 96 STX', () => {
    expect(PRICE_PRO_ANNUAL_USTX).toBe(96_000_000);
  });
  it('annual price is less than 12x monthly (discount)', () => {
    expect(PRICE_PRO_ANNUAL_USTX).toBeLessThan(PRICE_PRO_MONTHLY_USTX * 12);
  });
});

describe('reward winners cap', () => {
  it('max winners is 50', () => {
    expect(MAX_REWARD_WINNERS).toBe(50);
  });
});

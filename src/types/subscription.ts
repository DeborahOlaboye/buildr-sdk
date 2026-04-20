export type SubscriptionTierName = 'free' | 'pro' | 'enterprise';
export type BillingCycle = 'monthly' | 'annual';

export interface Subscription {
  /** Stacks principal address */
  address: string;
  /** Numeric tier ID (0=free, 1=pro, 2=enterprise) */
  tierId: number;
  /** Human-readable tier name */
  tier: SubscriptionTierName;
  /** Billing cycle, or null for free tier */
  cycle: BillingCycle | null;
  /** Block height when the subscription expires, or null if free/perpetual */
  expiresAtBlock: number | null;
  /** Whether the subscription is currently active */
  isActive: boolean;
}

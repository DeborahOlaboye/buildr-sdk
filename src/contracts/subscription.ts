import { callReadOnlyFunction, cvToJSON, stringAsciiCV } from '@stacks/transactions';
import type { ResolvedBuildrConfig } from '../config';
import type { BillingCycle, Subscription, SubscriptionTierName } from '../types/subscription';
import {
  CYCLE_ANNUAL,
  CYCLE_MONTHLY,
  TIER_ENTERPRISE,
  TIER_FREE,
  TIER_PRO,
} from '../constants';

function toTierName(tierId: number): SubscriptionTierName {
  if (tierId === TIER_PRO) return 'pro';
  if (tierId === TIER_ENTERPRISE) return 'enterprise';
  return 'free';
}

function toBillingCycle(cycleId: number | null): BillingCycle | null {
  if (cycleId === CYCLE_MONTHLY) return 'monthly';
  if (cycleId === CYCLE_ANNUAL) return 'annual';
  return null;
}

/**
 * Fetch the current subscription for a Stacks address.
 * Returns null if the address has no subscription record.
 */
export async function fetchSubscription(
  config: ResolvedBuildrConfig,
  address: string,
): Promise<Subscription | null> {
  try {
    const result = await callReadOnlyFunction({
      network: config.network,
      contractAddress: config.contractAddress,
      contractName: config.subscriptionContractName,
      functionName: 'get-subscription',
      functionArgs: [stringAsciiCV(address)],
      senderAddress: config.contractAddress,
    });

    const json = cvToJSON(result);
    if (!json.value) return null;
    const v = json.value;

    const tierId = Number(v['tier-id']?.value ?? TIER_FREE);
    const rawCycle = v['cycle']?.value != null ? Number(v['cycle'].value) : null;
    const rawExpiry = v['expires-at']?.value != null ? Number(v['expires-at'].value) : null;

    return {
      address,
      tierId,
      tier: toTierName(tierId),
      cycle: toBillingCycle(rawCycle),
      expiresAtBlock: rawExpiry,
      isActive: v['is-active']?.value === true,
    };
  } catch {
    return null;
  }
}

/**
 * Returns true if the address has an active non-free subscription.
 */
export async function isSubscriptionActive(
  config: ResolvedBuildrConfig,
  address: string,
): Promise<boolean> {
  const sub = await fetchSubscription(config, address);
  return sub !== null && sub.isActive && sub.tierId !== TIER_FREE;
}

/**
 * Returns the subscription tier name for an address, defaulting to 'free'.
 */
export async function fetchSubscriptionTier(
  config: ResolvedBuildrConfig,
  address: string,
): Promise<SubscriptionTierName> {
  const sub = await fetchSubscription(config, address);
  return sub?.tier ?? 'free';
}

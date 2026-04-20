import { callReadOnlyFunction, cvToJSON, stringAsciiCV } from '@stacks/transactions';
import type { ResolvedBuildrConfig } from '../config';
import type { BuilderProfile } from '../types/builder';

/**
 * Fetch a builder's on-chain profile by Stacks address.
 * Returns null if the builder is not registered.
 */
export async function fetchBuilderProfile(
  config: ResolvedBuildrConfig,
  address: string,
): Promise<BuilderProfile | null> {
  try {
    const result = await callReadOnlyFunction({
      network: config.network,
      contractAddress: config.contractAddress,
      contractName: config.registryContractName,
      functionName: 'get-builder',
      functionArgs: [stringAsciiCV(address)],
      senderAddress: config.contractAddress,
    });

    const json = cvToJSON(result);
    if (!json.value) return null;
    const v = json.value;

    return {
      address,
      githubHandle: v['github-handle']?.value ?? null,
      isVerified:   v['is-verified']?.value === true,
      isActive:     v['is-active']?.value === true,
      registeredAt: Number(v['registered-at']?.value ?? 0),
    };
  } catch {
    return null;
  }
}

/**
 * Check whether a GitHub handle is already linked to a registered builder.
 */
export async function isGithubHandleTaken(
  config: ResolvedBuildrConfig,
  githubHandle: string,
): Promise<boolean> {
  try {
    const result = await callReadOnlyFunction({
      network: config.network,
      contractAddress: config.contractAddress,
      contractName: config.registryContractName,
      functionName: 'is-handle-taken',
      functionArgs: [stringAsciiCV(githubHandle)],
      senderAddress: config.contractAddress,
    });

    const json = cvToJSON(result);
    return json.value === true;
  } catch {
    return false;
  }
}

/**
 * Check whether an address is currently registered and active.
 */
export async function isBuilderRegistered(
  config: ResolvedBuildrConfig,
  address: string,
): Promise<boolean> {
  const profile = await fetchBuilderProfile(config, address);
  return profile !== null && profile.isActive;
}

/**
 * Get the total count of registered builders on the contract.
 */
export async function fetchBuilderCount(config: ResolvedBuildrConfig): Promise<number> {
  try {
    const result = await callReadOnlyFunction({
      network: config.network,
      contractAddress: config.contractAddress,
      contractName: config.registryContractName,
      functionName: 'get-builder-count',
      functionArgs: [],
      senderAddress: config.contractAddress,
    });

    const json = cvToJSON(result);
    return Number(json.value ?? 0);
  } catch {
    return 0;
  }
}

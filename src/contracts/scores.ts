import { callReadOnlyFunction, cvToJSON, stringAsciiCV, uintCV } from '@stacks/transactions';
import type { ResolvedBuildrConfig } from '../config';
import type { BuilderScore } from '../types/builder';
import { SCORE_WEIGHT_GITHUB, SCORE_WEIGHT_ONCHAIN } from '../constants';

/**
 * Fetch a builder's score for a specific reward program.
 * Returns null if no score has been submitted.
 */
export async function fetchBuilderScore(
  config: ResolvedBuildrConfig,
  address: string,
  programId: number,
): Promise<BuilderScore | null> {
  try {
    const result = await callReadOnlyFunction({
      network: config.network,
      contractAddress: config.contractAddress,
      contractName: config.scoresContractName,
      functionName: 'get-score',
      functionArgs: [stringAsciiCV(address), uintCV(programId)],
      senderAddress: config.contractAddress,
    });

    const json = cvToJSON(result);
    if (!json.value) return null;
    const v = json.value;

    const contractsDeployed = Number(v['contracts-deployed']?.value ?? 0);
    const githubContributions = Number(v['github-contributions']?.value ?? 0);

    return {
      address,
      programId,
      contractsDeployed,
      githubContributions,
      score: computeScore(contractsDeployed, githubContributions),
    };
  } catch {
    return null;
  }
}

/**
 * Compute the weighted builder score from raw activity metrics.
 * Formula: (contractsDeployed × 60) + (githubContributions × 40)
 */
export function computeScore(contractsDeployed: number, githubContributions: number): number {
  return contractsDeployed * SCORE_WEIGHT_ONCHAIN + githubContributions * SCORE_WEIGHT_GITHUB;
}

/**
 * Fetch all scores for a given program, up to `limit` entries.
 */
export async function fetchProgramScores(
  config: ResolvedBuildrConfig,
  programId: number,
  limit = 50,
): Promise<BuilderScore[]> {
  try {
    const result = await callReadOnlyFunction({
      network: config.network,
      contractAddress: config.contractAddress,
      contractName: config.scoresContractName,
      functionName: 'get-program-scores',
      functionArgs: [uintCV(programId), uintCV(limit)],
      senderAddress: config.contractAddress,
    });

    const json = cvToJSON(result);
    if (!Array.isArray(json.value)) return [];

    return json.value
      .map((entry: { value: Record<string, { value: unknown }> }) => {
        const v = entry.value;
        const addr = String(v['address']?.value ?? '');
        const contractsDeployed = Number(v['contracts-deployed']?.value ?? 0);
        const githubContributions = Number(v['github-contributions']?.value ?? 0);
        return {
          address: addr,
          programId,
          contractsDeployed,
          githubContributions,
          score: computeScore(contractsDeployed, githubContributions),
        };
      })
      .filter((s: BuilderScore) => s.address !== '');
  } catch {
    return [];
  }
}

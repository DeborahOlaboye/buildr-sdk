import { callReadOnlyFunction, cvToJSON, uintCV } from '@stacks/transactions';
import type { ResolvedBuildrConfig } from '../config';
import type { RewardDistribution, RewardProgram } from '../types/program';
import {
  PROGRAM_STATE_CLOSED,
  PROGRAM_STATE_FINALISING,
  PROGRAM_STATE_OPEN,
} from '../constants';
import type { ProgramState } from '../types/program';

function toProgramState(raw: number): ProgramState {
  if (raw === PROGRAM_STATE_OPEN) return 'open';
  if (raw === PROGRAM_STATE_FINALISING) return 'finalising';
  if (raw === PROGRAM_STATE_CLOSED) return 'closed';
  return 'pending';
}

/**
 * Fetch the on-chain details for a reward program by ID.
 */
export async function fetchRewardProgram(
  config: ResolvedBuildrConfig,
  programId: number,
): Promise<RewardProgram | null> {
  try {
    const result = await callReadOnlyFunction({
      network: config.network,
      contractAddress: config.contractAddress,
      contractName: config.programContractName,
      functionName: 'get-program',
      functionArgs: [uintCV(programId)],
      senderAddress: config.contractAddress,
    });

    const json = cvToJSON(result);
    if (!json.value) return null;
    const v = json.value;

    return {
      id: programId,
      startBlock: Number(v['start-block']?.value ?? 0),
      endBlock: Number(v['end-block']?.value ?? 0),
      totalPrizeUstx: Number(v['total-prize']?.value ?? 0),
      state: toProgramState(Number(v['state']?.value ?? 0)),
      participantCount: Number(v['participant-count']?.value ?? 0),
    };
  } catch {
    return null;
  }
}

/**
 * Returns the current state string of a program without fetching the full record.
 */
export async function fetchProgramStatus(
  config: ResolvedBuildrConfig,
  programId: number,
): Promise<ProgramState | null> {
  const program = await fetchRewardProgram(config, programId);
  return program?.state ?? null;
}

/**
 * Fetch the reward distribution list for a finalised or closed program.
 */
export async function fetchRewardDistributions(
  config: ResolvedBuildrConfig,
  programId: number,
): Promise<RewardDistribution[]> {
  try {
    const result = await callReadOnlyFunction({
      network: config.network,
      contractAddress: config.contractAddress,
      contractName: config.programContractName,
      functionName: 'get-distributions',
      functionArgs: [uintCV(programId)],
      senderAddress: config.contractAddress,
    });

    const json = cvToJSON(result);
    if (!Array.isArray(json.value)) return [];

    return json.value.map(
      (entry: { value: Record<string, { value: unknown }> }, index: number) => {
        const v = entry.value;
        return {
          address: String(v['address']?.value ?? ''),
          rank: index + 1,
          amountUstx: Number(v['amount']?.value ?? 0),
        };
      },
    );
  } catch {
    return [];
  }
}

/**
 * Get the ID of the most recent reward program.
 */
export async function fetchLatestProgramId(config: ResolvedBuildrConfig): Promise<number | null> {
  try {
    const result = await callReadOnlyFunction({
      network: config.network,
      contractAddress: config.contractAddress,
      contractName: config.programContractName,
      functionName: 'get-latest-program-id',
      functionArgs: [],
      senderAddress: config.contractAddress,
    });

    const json = cvToJSON(result);
    const id = Number(json.value ?? 0);
    return id > 0 ? id : null;
  } catch {
    return null;
  }
}

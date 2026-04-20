export type ProgramState = 'pending' | 'open' | 'finalising' | 'closed';

export interface RewardProgram {
  /** Unique program ID */
  id: number;
  /** Block height when the program opens for submissions */
  startBlock: number;
  /** Block height when submissions close */
  endBlock: number;
  /** Total prize pool in micro-STX */
  totalPrizeUstx: number;
  /** Current lifecycle state */
  state: ProgramState;
  /** Number of builders who have submitted scores */
  participantCount: number;
}

export interface RewardDistribution {
  /** Builder principal */
  address: string;
  /** Final rank for this program */
  rank: number;
  /** Amount awarded in micro-STX */
  amountUstx: number;
}

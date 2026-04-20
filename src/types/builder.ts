export interface BuilderProfile {
  /** Stacks principal address */
  address: string;
  /** GitHub handle, or null if not linked */
  githubHandle: string | null;
  /** Whether the builder has been admin-verified */
  isVerified: boolean;
  /** Whether the builder registration is active */
  isActive: boolean;
  /** Block height at which the builder registered */
  registeredAt: number;
}

export interface BuilderScore {
  /** Stacks principal address */
  address: string;
  /** Reward program ID this score belongs to */
  programId: number;
  /** Number of Clarity contracts deployed during the program period */
  contractsDeployed: number;
  /** Number of GitHub contributions during the program period */
  githubContributions: number;
  /**
   * Computed score using the weighted formula:
   *   (contractsDeployed × 60) + (githubContributions × 40)
   */
  score: number;
}

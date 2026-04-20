/** Default contract names matching the deployed Buildr contracts */
export const CONTRACT_REGISTRY     = 'buildr-registry';
export const CONTRACT_SCORES       = 'builder-scores';
export const CONTRACT_PROGRAM      = 'reward-program';
export const CONTRACT_SUBSCRIPTION = 'subscription';

/** Score formula weights (must sum to 100) */
export const SCORE_WEIGHT_ONCHAIN = 60;
export const SCORE_WEIGHT_GITHUB  = 40;

/** Subscription tier IDs as stored on-chain */
export const TIER_FREE       = 0;
export const TIER_PRO        = 1;
export const TIER_ENTERPRISE = 2;

/** Subscription billing cycle IDs */
export const CYCLE_MONTHLY = 0;
export const CYCLE_ANNUAL  = 1;

/** Pro subscription prices in micro-STX */
export const PRICE_PRO_MONTHLY_USTX = 10_000_000;  // 10 STX
export const PRICE_PRO_ANNUAL_USTX  = 96_000_000;  // 96 STX

/** Reward program state IDs */
export const PROGRAM_STATE_PENDING    = 0;
export const PROGRAM_STATE_OPEN       = 1;
export const PROGRAM_STATE_FINALISING = 2;
export const PROGRAM_STATE_CLOSED     = 3;

/** Maximum number of reward winners per program cycle */
export const MAX_REWARD_WINNERS = 50;

/** Reward tier payouts in micro-STX (rank 1-10, 11-25, 26-40, 41-50) */
export const REWARD_TIER_1_USTX  = 750_000_000;  // 750 STX
export const REWARD_TIER_2_USTX  = 300_000_000;  // 300 STX
export const REWARD_TIER_3_USTX  = 200_000_000;  // 200 STX
export const REWARD_TIER_4_USTX  = 150_000_000;  // 150 STX

/** Minimum Stacks wallet address length */
export const MIN_WALLET_ADDRESS_LENGTH = 40;
/** Maximum Stacks wallet address length */
export const MAX_WALLET_ADDRESS_LENGTH = 42;

/** GitHub handle constraints */
export const MIN_GITHUB_HANDLE_LENGTH = 1;
export const MAX_GITHUB_HANDLE_LENGTH = 39;

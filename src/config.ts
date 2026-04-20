export type NetworkName = 'mainnet' | 'testnet';

export interface BuildrConfig {
  network: NetworkName;
  /** Deployer principal — the SP/ST address that deployed the contracts */
  contractAddress: string;
  stacksApiUrl?: string;
  /** Override individual contract names if you deployed under different names */
  registryContractName?: string;
  scoresContractName?: string;
  programContractName?: string;
  subscriptionContractName?: string;
}

const MAINNET_API = 'https://api.hiro.so';
const TESTNET_API = 'https://api.testnet.hiro.so';

const DEFAULT_REGISTRY     = 'buildr-registry';
const DEFAULT_SCORES       = 'builder-scores';
const DEFAULT_PROGRAM      = 'reward-program';
const DEFAULT_SUBSCRIPTION = 'subscription';

/**
 * Create a resolved Buildr config object from user-supplied options.
 * Pass the returned object into any SDK function that requires a config.
 */
export function createBuildrConfig(config: BuildrConfig) {
  const registryContractName     = config.registryContractName     ?? DEFAULT_REGISTRY;
  const scoresContractName       = config.scoresContractName       ?? DEFAULT_SCORES;
  const programContractName      = config.programContractName      ?? DEFAULT_PROGRAM;
  const subscriptionContractName = config.subscriptionContractName ?? DEFAULT_SUBSCRIPTION;
  const stacksApiUrl =
    config.stacksApiUrl ?? (config.network === 'mainnet' ? MAINNET_API : TESTNET_API);

  return {
    network: config.network as NetworkName,
    contractAddress: config.contractAddress,
    stacksApiUrl,
    registryContractName,
    scoresContractName,
    programContractName,
    subscriptionContractName,
    registryContractId:     `${config.contractAddress}.${registryContractName}`,
    scoresContractId:       `${config.contractAddress}.${scoresContractName}`,
    programContractId:      `${config.contractAddress}.${programContractName}`,
    subscriptionContractId: `${config.contractAddress}.${subscriptionContractName}`,
  };
}

export type ResolvedBuildrConfig = ReturnType<typeof createBuildrConfig>;

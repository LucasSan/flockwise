/**
 * When a feature is DISABLED, also disable these dependent features.
 */
export const FEATURE_DEPENDENTS: Record<string, string[]> = {
  'Reward Marketplace': ['Reward Redemptions', 'Reward Products', 'User Points'],
  'Reward Redemptions': ['User Points'],
  'User Points': ['Referrals'],
};

/**
 * When a feature is ENABLED, also enable these prerequisite features.
 */
export const FEATURE_PREREQUISITES: Record<string, string[]> = {
  'Reward Redemptions': ['Reward Marketplace'],
  'Reward Products': ['Reward Marketplace'],
  'User Points': ['Reward Marketplace', 'Reward Redemptions'],
  'Referrals': ['User Points'],
};

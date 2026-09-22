export const servicesList = [
  'consulting',
  'market-studies',
  'business-matching',
  'commercial-representation'
] as const;

export type ServiceSlug = typeof servicesList[number];

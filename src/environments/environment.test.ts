import { Environment } from './environment';

// Testing environment
export const environment: Environment = {
  production: false,
  envName: 'testing',
  apiUrl: 'http://localhost:3001/api',
  apiVersion: 'v1',
  enableLogging: true,
  enableDebugMode: true,
  configUrl: '/assets/config/config.test.json',
  features: {
    enableNewFeatureA: false,
    enableBetaFeatures: false,
    enableAnalytics: false,
  },
  thirdPartyServices: {
    googleAnalyticsId: undefined,
    sentryDsn: undefined,
    stripePublicKey: 'pk_test_...',
  },
  cache: {
    ttl: 1,
    enableCache: false,
  },
};

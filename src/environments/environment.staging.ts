import { Environment } from './environment';

// Staging environment
export const environment: Environment = {
  production: false,
  envName: 'staging',
  apiUrl: 'https://staging-api.yourapp.com/api',
  apiVersion: 'v1',
  enableLogging: true,
  enableDebugMode: true,
  configUrl: '/assets/config/config.staging.json',
  features: {
    enableNewFeatureA: true,
    enableBetaFeatures: true,
    enableAnalytics: true,
  },
  thirdPartyServices: {
    googleAnalyticsId: 'GA_STAGING_ID',
    sentryDsn: 'https://your-staging-sentry-dsn@sentry.io/project-id',
    stripePublicKey: 'pk_test_...',
  },
  cache: {
    ttl: 30,
    enableCache: true,
  },
};

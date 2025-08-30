import { Environment } from './environment';

// Production environment
export const environment: Environment = {
  production: true,
  envName: 'production',
  apiUrl: 'https://api.yourapp.com/api',
  apiVersion: 'v1',
  enableLogging: false,
  enableDebugMode: false,
  configUrl: '/assets/config/config.prod.json',
  features: {
    enableNewFeatureA: true,
    enableBetaFeatures: false,
    enableAnalytics: true,
  },
  thirdPartyServices: {
    googleAnalyticsId: 'GA_PROD_ID',
    sentryDsn: 'https://your-sentry-dsn@sentry.io/project-id',
    stripePublicKey: 'pk_live_...',
  },
  cache: {
    ttl: 60,
    enableCache: true,
  },
};

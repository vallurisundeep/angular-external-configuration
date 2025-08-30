// Base environment interface
export interface Environment {
  production: boolean;
  envName: string;
  apiUrl: string;
  apiVersion: string;
  enableLogging: boolean;
  enableDebugMode: boolean;
  configUrl: string;
  features: {
    enableNewFeatureA: boolean;
    enableBetaFeatures: boolean;
    enableAnalytics: boolean;
  };
  thirdPartyServices: {
    googleAnalyticsId?: string;
    sentryDsn?: string;
    stripePublicKey?: string;
  };
  cache: {
    ttl: number; // in minutes
    enableCache: boolean;
  };
}

// Default development environment
export const environment: Environment = {
  production: false,
  envName: 'development',
  apiUrl: 'http://localhost:3000/api',
  apiVersion: 'v1',
  enableLogging: true,
  enableDebugMode: true,
  configUrl: '/assets/config/config.dev.json',
  features: {
    enableNewFeatureA: true,
    enableBetaFeatures: true,
    enableAnalytics: false,
  },
  thirdPartyServices: {
    googleAnalyticsId: undefined,
    sentryDsn: undefined,
    stripePublicKey: 'pk_test_...',
  },
  cache: {
    ttl: 5,
    enableCache: false,
  },
};

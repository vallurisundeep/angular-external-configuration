export interface AppConfig {
  apiUrl: string;
  featureFlagX: boolean;
  googleAnalyticsId: string;
  environment: string;
  enableDebugMode: boolean;
  maxRetryAttempts: number;
  timeout: number;
}

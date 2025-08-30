import { Injectable, inject } from '@angular/core';
import { ConfigService } from './config.service';

@Injectable({
  providedIn: 'root',
})
export class FeatureFlagService {
  private configService = inject(ConfigService);

  /**
   * Check if a specific feature flag is enabled
   */
  isFeatureEnabled(featureName: keyof Pick<any, 'featureFlagX'>): boolean {
    try {
      const config = this.configService.getConfig();
      return config[featureName] || false;
    } catch (error) {
      console.warn(
        `Feature flag '${featureName}' not available, defaulting to false`
      );
      return false;
    }
  }

  /**
   * Get all feature flags status
   */
  getAllFeatureFlags(): Record<string, boolean> {
    try {
      const config = this.configService.getConfig();
      return {
        featureFlagX: config.featureFlagX || false,
        // Add more feature flags here as needed
      };
    } catch (error) {
      console.warn('Feature flags not available, returning default values');
      return {
        featureFlagX: false,
      };
    }
  }

  /**
   * Check if Feature X is enabled
   */
  isFeatureXEnabled(): boolean {
    return this.isFeatureEnabled('featureFlagX');
  }

  /**
   * Execute a function only if a feature is enabled
   */
  executeIfFeatureEnabled<T>(
    featureName: keyof Pick<any, 'featureFlagX'>,
    callback: () => T,
    fallback?: () => T
  ): T | undefined {
    if (this.isFeatureEnabled(featureName)) {
      return callback();
    } else if (fallback) {
      return fallback();
    }
    return undefined;
  }
}

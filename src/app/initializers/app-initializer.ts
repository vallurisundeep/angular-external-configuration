import { APP_INITIALIZER } from '@angular/core';
import { ConfigService } from '../services/config.service';

/**
 * Factory function to initialize app configuration
 */
export function appInitializerFactory(configService: ConfigService) {
  return (): Promise<any> => {
    return new Promise((resolve, reject) => {
      // You can determine which config file to load based on:
      // 1. Environment variable
      // 2. URL parameter
      // 3. Hostname
      // 4. Local storage value

      const configFileName = getConfigFileName();

      configService.loadConfig(configFileName).subscribe({
        next: (config) => {
          console.log('App initialization completed with config:', config);
          resolve(config);
        },
        error: (error) => {
          console.error('App initialization failed:', error);
          // Still resolve to allow app to start with default config
          resolve(null);
        },
      });
    });
  };
}

/**
 * Determine which config file to load based on various factors
 */
function getConfigFileName(): string | undefined {
  // Option 1: Check URL parameter
  const urlParams = new URLSearchParams(window.location.search);
  const envParam = urlParams.get('env');
  if (envParam) {
    return `config.${envParam}.json`;
  }

  // Option 2: Check hostname
  const hostname = window.location.hostname;
  if (hostname.includes('staging')) {
    return 'config.staging.json';
  }
  if (hostname.includes('prod') || hostname === 'yourdomain.com') {
    return 'config.production.json';
  }

  // Option 3: Check local storage
  const localEnv = localStorage.getItem('environment');
  if (localEnv && localEnv !== 'development') {
    return `config.${localEnv}.json`;
  }

  // Default to main config file (development)
  return undefined;
}

/**
 * Provider for APP_INITIALIZER
 */
export const APP_INITIALIZER_PROVIDER = {
  provide: APP_INITIALIZER,
  useFactory: appInitializerFactory,
  deps: [ConfigService],
  multi: true,
};

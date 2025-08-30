import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { AppConfig } from '../models/app-config.interface';

@Injectable({
  providedIn: 'root',
})
export class ConfigService {
  private config: AppConfig | null = null;
  private configUrl = '/config/config.json'; // Default config file

  constructor(private http: HttpClient) {}

  /**
   * Load configuration from external JSON file
   * @param configFileName Optional config file name (e.g., 'config.staging.json')
   */
  loadConfig(configFileName?: string): Observable<AppConfig> {
    const url = configFileName ? `/config/${configFileName}` : this.configUrl;

    return this.http.get<AppConfig>(url).pipe(
      tap((config) => {
        this.setConfig(config);
        console.log('Configuration loaded successfully:', config);
      }),
      catchError((error) => {
        console.error('Failed to load configuration:', error);
        // Return default configuration as fallback
        const defaultConfig: AppConfig = {
          apiUrl: 'https://api.example.com',
          featureFlagX: false,
          googleAnalyticsId: 'UA-DEFAULT-X',
          environment: 'development',
          enableDebugMode: true,
          maxRetryAttempts: 3,
          timeout: 30000,
        };
        this.setConfig(defaultConfig);
        return of(defaultConfig);
      })
    );
  }

  /**
   * Get the loaded configuration
   */
  getConfig(): AppConfig {
    if (!this.config) {
      throw new Error(
        'Configuration not loaded yet! Make sure to call loadConfig() first.'
      );
    }
    return this.config;
  }

  /**
   * Set the configuration
   */
  setConfig(config: AppConfig): void {
    this.config = config;
  }

  /**
   * Get a specific configuration value
   */
  get<K extends keyof AppConfig>(key: K): AppConfig[K] {
    const config = this.getConfig();
    return config[key];
  }

  /**
   * Check if configuration is loaded
   */
  isConfigLoaded(): boolean {
    return this.config !== null;
  }

  /**
   * Reload configuration
   */
  reloadConfig(configFileName?: string): Observable<AppConfig> {
    this.config = null;
    return this.loadConfig(configFileName);
  }
}

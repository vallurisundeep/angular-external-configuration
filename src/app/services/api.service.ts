import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { retry, timeout, catchError } from 'rxjs/operators';
import { ConfigService } from './config.service';

export interface ApiResponse<T = any> {
  data: T;
  message: string;
  success: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private http = inject(HttpClient);
  private configService = inject(ConfigService);

  /**
   * Get the base API URL from configuration
   */
  private getApiUrl(): string {
    try {
      return this.configService.get('apiUrl');
    } catch (error) {
      console.warn('Configuration not loaded, using fallback API URL');
      return 'https://api.example.com';
    }
  }

  /**
   * Get timeout value from configuration
   */
  private getTimeout(): number {
    try {
      return this.configService.get('timeout');
    } catch (error) {
      return 30000; // Default timeout
    }
  }

  /**
   * Get max retry attempts from configuration
   */
  private getMaxRetryAttempts(): number {
    try {
      return this.configService.get('maxRetryAttempts');
    } catch (error) {
      return 3; // Default retry attempts
    }
  }

  /**
   * Check if debug mode is enabled
   */
  private isDebugMode(): boolean {
    try {
      return this.configService.get('enableDebugMode');
    } catch (error) {
      return false;
    }
  }

  /**
   * Generic GET request with configuration-based settings
   */
  get<T>(endpoint: string): Observable<ApiResponse<T>> {
    const url = `${this.getApiUrl()}${endpoint}`;

    if (this.isDebugMode()) {
      console.log(`[ApiService] GET request to: ${url}`);
    }

    return this.http.get<ApiResponse<T>>(url).pipe(
      timeout(this.getTimeout()),
      retry(this.getMaxRetryAttempts()),
      catchError((error) => {
        if (this.isDebugMode()) {
          console.error(`[ApiService] GET request failed:`, error);
        }
        return throwError(() => error);
      })
    );
  }

  /**
   * Generic POST request with configuration-based settings
   */
  post<T>(endpoint: string, data: any): Observable<ApiResponse<T>> {
    const url = `${this.getApiUrl()}${endpoint}`;

    if (this.isDebugMode()) {
      console.log(`[ApiService] POST request to: ${url}`, data);
    }

    return this.http.post<ApiResponse<T>>(url, data).pipe(
      timeout(this.getTimeout()),
      retry(this.getMaxRetryAttempts()),
      catchError((error) => {
        if (this.isDebugMode()) {
          console.error(`[ApiService] POST request failed:`, error);
        }
        return throwError(() => error);
      })
    );
  }

  /**
   * Example method demonstrating configuration usage
   */
  getUsers(): Observable<ApiResponse<any[]>> {
    return this.get<any[]>('/users');
  }

  /**
   * Another example method
   */
  getUserById(id: number): Observable<ApiResponse<any>> {
    return this.get<any>(`/users/${id}`);
  }

  /**
   * Health check endpoint
   */
  healthCheck(): Observable<ApiResponse<any>> {
    return this.get<any>('/health');
  }

  /**
   * Get current configuration summary
   */
  getConfigurationSummary(): any {
    try {
      const config = this.configService.getConfig();
      return {
        apiUrl: this.getApiUrl(),
        timeout: this.getTimeout(),
        maxRetryAttempts: this.getMaxRetryAttempts(),
        debugMode: this.isDebugMode(),
        environment: config.environment,
        featureFlags: {
          featureFlagX: config.featureFlagX,
        },
      };
    } catch (error) {
      return {
        error: 'Configuration not available',
        fallbackValues: {
          apiUrl: 'https://api.example.com',
          timeout: 30000,
          maxRetryAttempts: 3,
          debugMode: false,
        },
      };
    }
  }
}

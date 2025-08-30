import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ConfigService } from './services/config.service';
import { AppConfig } from './models/app-config.interface';
import { FeatureDemoComponent } from './components/feature-demo.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FeatureDemoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  title = 'angular-env-example';
  config: AppConfig | null = null;

  private configService = inject(ConfigService);

  ngOnInit() {
    try {
      this.config = this.configService.getConfig();
      console.log('Current configuration:', this.config);
    } catch (error) {
      console.error('Configuration not available:', error);
    }
  }

  // Helper methods to access specific config values
  get apiUrl(): string {
    return this.config?.apiUrl || 'Not configured';
  }

  get environment(): string {
    return this.config?.environment || 'Unknown';
  }

  get isDebugMode(): boolean {
    return this.config?.enableDebugMode || false;
  }

  get featureXEnabled(): boolean {
    return this.config?.featureFlagX || false;
  }

  // Method to reload configuration (useful for testing)
  reloadConfig(envName?: string) {
    const fileName = envName ? `config.${envName}.json` : undefined;
    this.configService.reloadConfig(fileName).subscribe({
      next: (config) => {
        this.config = config;
        console.log('Configuration reloaded:', config);
      },
      error: (error) => {
        console.error('Failed to reload configuration:', error);
      },
    });
  }
}

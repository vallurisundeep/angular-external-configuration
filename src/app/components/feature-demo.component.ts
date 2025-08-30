import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeatureFlagService } from '../services/feature-flag.service';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-feature-demo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="feature-demo">
      <h3>🚩 Feature Flag Demo</h3>

      <div class="feature-status">
        <div class="status-item">
          <span class="label">Feature X Status:</span>
          <span
            class="status"
            [class.enabled]="isFeatureXEnabled"
            [class.disabled]="!isFeatureXEnabled"
          >
            {{ isFeatureXEnabled ? 'Enabled' : 'Disabled' }}
          </span>
        </div>
      </div>

      <div *ngIf="isFeatureXEnabled" class="feature-content">
        <h4>🎉 Feature X is Active!</h4>
        <p>
          This content is only visible when Feature X is enabled in the
          configuration.
        </p>
        <button (click)="executeFeatureXAction()" class="btn btn-primary">
          Execute Feature X Action
        </button>
      </div>

      <div *ngIf="!isFeatureXEnabled" class="feature-disabled">
        <h4>⚠️ Feature X is Disabled</h4>
        <p>
          Feature X is currently disabled. Enable it in the configuration to see
          the feature content.
        </p>
      </div>

      <div class="api-config">
        <h4>🔧 Current API Configuration</h4>
        <pre>{{ apiConfigSummary | json }}</pre>
      </div>
    </div>
  `,
  styles: [
    `
      .feature-demo {
        background: var(--card-bg, #ffffff);
        border-radius: 1rem;
        padding: 2rem;
        margin-top: 2rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        border: 1px solid var(--border-color, #dee2e6);
      }

      h3 {
        color: var(--primary-color, #007bff);
        margin-bottom: 1.5rem;
        font-size: 1.5rem;
        font-weight: 600;
      }

      h4 {
        color: var(--dark-color, #343a40);
        margin-bottom: 1rem;
        font-size: 1.2rem;
        font-weight: 600;
      }

      .feature-status {
        margin-bottom: 2rem;
      }

      .status-item {
        display: flex;
        align-items: center;
        gap: 1rem;
      }

      .label {
        font-weight: 600;
        color: var(--text-muted, #6c757d);
      }

      .status {
        padding: 0.25rem 0.75rem;
        border-radius: 0.5rem;
        font-weight: 600;
        font-size: 0.9rem;

        &.enabled {
          background: rgba(40, 167, 69, 0.1);
          color: var(--success-color, #28a745);
          border: 1px solid rgba(40, 167, 69, 0.3);
        }

        &.disabled {
          background: rgba(108, 117, 125, 0.1);
          color: var(--text-muted, #6c757d);
          border: 1px solid rgba(108, 117, 125, 0.3);
        }
      }

      .feature-content {
        background: rgba(40, 167, 69, 0.05);
        border: 1px solid rgba(40, 167, 69, 0.2);
        border-radius: 0.5rem;
        padding: 1.5rem;
        margin-bottom: 2rem;

        p {
          color: var(--text-color, #212529);
          margin-bottom: 1rem;
        }
      }

      .feature-disabled {
        background: rgba(108, 117, 125, 0.05);
        border: 1px solid rgba(108, 117, 125, 0.2);
        border-radius: 0.5rem;
        padding: 1.5rem;
        margin-bottom: 2rem;

        p {
          color: var(--text-muted, #6c757d);
          margin-bottom: 0;
        }
      }

      .api-config {
        background: var(--light-color, #f8f9fa);
        border-radius: 0.5rem;
        padding: 1.5rem;
        border: 1px solid var(--border-color, #dee2e6);

        pre {
          background: var(--dark-color, #343a40);
          color: white;
          padding: 1rem;
          border-radius: 0.25rem;
          overflow-x: auto;
          font-size: 0.9rem;
          margin: 0;
        }
      }

      .btn {
        padding: 0.75rem 1.5rem;
        border: none;
        border-radius: 0.5rem;
        font-size: 1rem;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s ease;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;

        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        &.btn-primary {
          background: var(--primary-color, #007bff);
          color: white;
        }
      }
    `,
  ],
})
export class FeatureDemoComponent implements OnInit {
  private featureFlagService = inject(FeatureFlagService);
  private apiService = inject(ApiService);

  isFeatureXEnabled = false;
  apiConfigSummary: any = {};

  ngOnInit() {
    this.isFeatureXEnabled = this.featureFlagService.isFeatureXEnabled();
    this.apiConfigSummary = this.apiService.getConfigurationSummary();
  }

  executeFeatureXAction() {
    this.featureFlagService.executeIfFeatureEnabled(
      'featureFlagX',
      () => {
        alert('Feature X action executed successfully! 🎉');
        console.log('Feature X action executed');
      },
      () => {
        alert('Feature X is disabled');
        console.log('Feature X is disabled');
      }
    );
  }
}

import { Component, Input, ChangeDetectionStrategy } from '@angular/core';


@Component({
  selector: 'app-loading-overlay',
  standalone: true,
  imports: [],
  template: `
    @if (isVisible) {
      <div class="loading-overlay-card" [class.transparent]="transparent">
        <div class="loading-content">
          <div class="spinner-border" [class]="spinnerClass" role="status">
            <span class="sr-only">{{ message }}</span>
          </div>
          @if (showMessage) {
            <p class="loading-text mt-2">{{ message }}</p>
          }
        </div>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./loading-overlay.component.scss']
})
export class LoadingOverlayComponent {
  @Input() isVisible = false;
  @Input() message = 'Loading...';
  @Input() showMessage = true;
  @Input() transparent = false;
  @Input() spinnerClass = '';
}
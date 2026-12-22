import { Component, Output, EventEmitter, Input, HostBinding, ChangeDetectionStrategy } from '@angular/core';

import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent {
  @Input() collapsed = false;
  @Output() menuItemClicked = new EventEmitter<void>();
  @Output() collapsedChange = new EventEmitter<boolean>();

  @HostBinding('class.collapsed') get isCollapsed() {
    return this.collapsed;
  }

  onMenuItemClick(): void {
    if (globalThis.innerWidth < 768) {
      this.menuItemClicked.emit();
    }
  }

  toggleCollapse(): void {
    this.collapsedChange.emit(!this.collapsed);
  }
}

import { Component, OnInit, OnDestroy, HostListener, ViewChild, ElementRef, AfterViewInit, ChangeDetectionStrategy } from '@angular/core';

import { Router, RouterOutlet } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { HeaderComponent } from './header.component';
import { SidebarComponent } from './sidebar.component';
import { ApplicantService } from '../../core/services/applicant.service';
import { AuthService } from '../../core/services/auth.service';
import { WorkspaceService } from '../../core/services/workspace.service';
import { ApplicantInfo } from '../../shared/models/applicant.interface';
import { UserDropdownComponent } from '../../shared/components/user-dropdown/user-dropdown.component';
import { NotificationsDropdownComponent } from '../../shared/components/notifications-dropdown/notifications-dropdown.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    SidebarComponent,
    UserDropdownComponent,
    NotificationsDropdownComponent
],
  templateUrl: './layout.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./layout.component.scss'],
})
export class LayoutComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('mobileHeaderRef') mobileHeaderRef!: ElementRef<HTMLElement>;
  applicantInfo: ApplicantInfo | null = null;
  sidebarOpen = false;
  sidebarCollapsed = false;
  hasMultipleOrgs = false;
  tenantEmail: string | null = null;
  multipleIdentitiesMessageHtml: string | null = null;

  private readonly lgBreakpoint = 992;
  private resizeObserver: ResizeObserver | null = null;
  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly applicantService: ApplicantService,
    private readonly authService: AuthService,
    private readonly workspaceService: WorkspaceService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.applicantService
      .getApplicantInfo()
      .subscribe((data: ApplicantInfo) => {
        this.applicantInfo = data;
      });

    this.workspaceService.currentWorkspaceState$
      .pipe(takeUntil(this.destroy$))
      .subscribe(state => {
        this.hasMultipleOrgs = state.hasMultipleOrgs;
        this.tenantEmail = state.tenantEmail;
        this.multipleIdentitiesMessageHtml = state.multipleIdentitiesMessageHtml ?? null;
      });
  }

  ngAfterViewInit(): void {
    if (this.mobileHeaderRef?.nativeElement) {
      this.updateMobileHeaderHeight();
      this.resizeObserver = new ResizeObserver(() => this.updateMobileHeaderHeight());
      this.resizeObserver.observe(this.mobileHeaderRef.nativeElement);
    }
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    this.destroy$.next();
    this.destroy$.complete();
  }

  private updateMobileHeaderHeight(): void {
    const height = this.mobileHeaderRef?.nativeElement?.offsetHeight ?? 70;
    document.documentElement.style.setProperty('--mobile-header-height', `${height}px`);
  }

  @HostListener('window:resize')
  onResize(): void {
    if (globalThis.innerWidth < this.lgBreakpoint && this.sidebarCollapsed) {
      this.sidebarCollapsed = false;
    }
    if (globalThis.innerWidth >= this.lgBreakpoint && this.sidebarOpen) {
      this.sidebarOpen = false;
    }
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar(): void {
    this.sidebarOpen = false;
  }

  onMobileLogout(event: Event): void {
    event.preventDefault();
    this.authService.logout();
  }

  // Close sidebar when clicking on main content on mobile
  onMainContentClick(): void {
    if (globalThis.innerWidth < 768) {
      this.closeSidebar();
    }
  }

  private clearSession(): void {
    try {
      // Clear sessionStorage
      sessionStorage.clear();
      // Redirect to login page
      void this.router.navigate(['/login']);
    } catch (error) {
      console.error('Error clearing session:', error);
      void this.router.navigate(['/login']);
    }
  }
}

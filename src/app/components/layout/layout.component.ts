import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router, RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    MatToolbarModule,
    MatButtonModule
  ],
  template: `
    <mat-toolbar color="primary" class="navbar">
      <span class="logo">🌿 GreenLedger</span>
      <span class="spacer"></span>
      <button mat-button routerLink="/dashboard" class="nav-link">📊 Dashboard</button>
      <button mat-button routerLink="/expenses" class="nav-link">💰 Expenses</button>
      <button mat-button routerLink="/summary" class="nav-link">📈 Summary</button>
      <button mat-button (click)="logout()" class="logout-btn">🚪 Logout</button>
    </mat-toolbar>

    <div class="content">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .navbar {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
      font-family: 'Poppins', sans-serif;
    }

    .logo {
      font-size: 1.4rem;
      font-weight: 700;
      letter-spacing: 0.5px;
    }

    .spacer {
      flex: 1 1 auto;
    }

    .nav-link {
      color: white !important;
      font-weight: 600;
      margin: 0 0.5rem;
      transition: all 0.3s ease;
    }

    .nav-link:hover {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 8px;
    }

    .logout-btn {
      color: white !important;
      font-weight: 600;
      margin-left: 1rem;
      background: rgba(255, 0, 0, 0.2) !important;
      transition: all 0.3s ease;
    }

    .logout-btn:hover {
      background: rgba(255, 0, 0, 0.4) !important;
    }

    .content {
      min-height: calc(100vh - 64px);
    }
  `]
})
export class LayoutComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  async logout() {
    try {
      await this.authService.logout();
      localStorage.removeItem('gl_loggedIn');
      localStorage.removeItem('gl_sessionExpiry');
      this.router.navigate(['/login']);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  }
}
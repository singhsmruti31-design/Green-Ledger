import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    RouterLink
  ],
  template: `
    <div class="login-container">
      <div class="background">
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
        <div class="blob blob-3"></div>
      </div>

      <div class="login-wrapper">
        <div class="header">
          <div class="logo-container">
            <span class="logo-icon">🌿</span>
          </div>
          <h1>GreenLedger</h1>
          <p class="subtitle">Smart Expense Management</p>
        </div>

        <div class="login-card">
          <div class="welcome-section">
            <h2>Welcome Back</h2>
            <p>Track your expenses and achieve your financial goals</p>
          </div>

          <form [formGroup]="loginForm" (ngSubmit)="onLogin()">
            <div class="form-group">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Email Address</mat-label>
                <input matInput type="email" formControlName="email" placeholder="name@example.com">
              </mat-form-field>
            </div>

            <div class="form-group">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Password</mat-label>
                <input matInput [type]="showPassword ? 'text' : 'password'" formControlName="password" placeholder="Enter your password">
                <button mat-icon-button matSuffix (click)="togglePassword()" type="button" class="toggle-btn">
                  {{ showPassword ? '👁️' : '👁️‍🗨️' }}
                </button>
              </mat-form-field>
            </div>

            <div *ngIf="error" class="error-message">
              <span>⚠️ {{ error }}</span>
            </div>

            <button mat-raised-button color="primary" type="submit" class="login-btn" [disabled]="loading">
              {{ loading ? '⏳ Signing in...' : '✓ Sign In' }}
            </button>

            <div class="divider">New here?</div>

            <button mat-stroked-button type="button" class="signup-btn" routerLink="/signup">
              + Create Free Account
            </button>

            <div class="features-list">
              <div class="feature-item">✓ Easy Expense Tracking</div>
              <div class="feature-item">✓ Smart Budget Management</div>
              <div class="feature-item">✓ Real-time Analytics</div>
            </div>
          </form>
        </div>

        <div class="footer">
          <p>Made with 💚 for better financial health</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      --primary: #667eea;
      --primary-dark: #764ba2;
      --danger: #f44336;
    }

    * {
      box-sizing: border-box;
    }

    .login-container {
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
      font-family: 'Poppins', 'Segoe UI', sans-serif;
      padding: 20px;
      position: relative;
      overflow: hidden;
    }

    .background {
      position: absolute;
      width: 100%;
      height: 100%;
      top: 0;
      left: 0;
      z-index: 0;
    }

    .blob {
      position: absolute;
      border-radius: 50%;
      opacity: 0.1;
      filter: blur(40px);
      background: white;
    }

    .blob-1 {
      width: 300px;
      height: 300px;
      top: -50px;
      right: -50px;
      animation: float 6s ease-in-out infinite;
    }

    .blob-2 {
      width: 200px;
      height: 200px;
      bottom: -30px;
      left: 50px;
      animation: float 8s ease-in-out infinite reverse;
    }

    .blob-3 {
      width: 250px;
      height: 250px;
      top: 50%;
      left: -100px;
      animation: float 7s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(30px); }
    }

    .login-wrapper {
      width: 100%;
      max-width: 450px;
      z-index: 1;
      animation: slideUp 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(50px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .header {
      text-align: center;
      margin-bottom: 2.5rem;
      color: white;
    }

    .logo-container {
      display: inline-flex;
      justify-content: center;
      align-items: center;
      width: 80px;
      height: 80px;
      background: rgba(255, 255, 255, 0.15);
      border-radius: 50%;
      margin-bottom: 1rem;
      backdrop-filter: blur(10px);
      border: 2px solid rgba(255, 255, 255, 0.2);
      animation: pulse 2s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }

    .logo-icon {
      font-size: 2.5rem;
    }

    .header h1 {
      font-size: 2.8rem;
      margin: 0;
      font-weight: 800;
      letter-spacing: -1px;
      text-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    }

    .subtitle {
      margin: 0.8rem 0 0 0;
      font-size: 1.05rem;
      opacity: 0.95;
      letter-spacing: 0.5px;
      font-weight: 300;
    }

    .login-card {
      border-radius: 20px;
      box-shadow: 0 25px 80px rgba(0, 0, 0, 0.25);
      padding: 2.5rem;
      background: white;
      animation: fadeIn 0.8s ease-out 0.2s backwards;
      position: relative;
      overflow: hidden;
    }

    .login-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, var(--primary), var(--primary-dark));
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .welcome-section {
      margin-bottom: 2rem;
      text-align: center;
      animation: fadeIn 1s ease-out 0.4s backwards;
    }

    .welcome-section h2 {
      font-size: 1.8rem;
      color: #2c3e50;
      margin: 0;
      font-weight: 700;
    }

    .welcome-section p {
      color: #7f8c8d;
      margin: 0.5rem 0 0 0;
      font-size: 0.95rem;
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 1.2rem;
    }

    .form-group {
      animation: slideUp 0.5s ease-out backwards;
    }

    .form-group:nth-child(1) {
      animation-delay: 0.5s;
    }

    .form-group:nth-child(2) {
      animation-delay: 0.6s;
    }

    .full-width {
      width: 100%;
    }

    ::ng-deep .mat-mdc-form-field {
      width: 100%;
    }

    ::ng-deep .mat-mdc-text-field-wrapper {
      padding-bottom: 0 !important;
    }

    .toggle-btn {
      font-size: 1.2rem;
      width: auto;
      height: auto;
    }

    .error-message {
      background: #ffebee;
      color: var(--danger);
      padding: 1rem;
      border-radius: 12px;
      font-size: 0.9rem;
      border-left: 4px solid var(--danger);
      animation: shake 0.5s ease-in-out;
    }

    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      75% { transform: translateX(5px); }
    }

    .login-btn {
      height: 52px;
      font-size: 1rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      border-radius: 12px;
      background: linear-gradient(135deg, var(--primary), var(--primary-dark)) !important;
      color: white !important;
      transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      margin-top: 1rem;
      box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
    }

    .login-btn:hover:not(:disabled) {
      transform: translateY(-4px);
      box-shadow: 0 15px 40px rgba(102, 126, 234, 0.5);
    }

    .login-btn:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .divider {
      text-align: center;
      margin: 2rem 0 1.5rem;
      font-size: 0.85rem;
      color: #bdc3c7;
      font-weight: 600;
      letter-spacing: 0.5px;
    }

    .signup-btn {
      height: 48px;
      font-size: 0.95rem;
      font-weight: 600;
      border-radius: 12px;
      border: 2px solid var(--primary) !important;
      color: var(--primary) !important;
      transition: all 0.3s ease;
    }

    .signup-btn:hover {
      background: var(--primary) !important;
      color: white !important;
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
    }

    .features-list {
      display: flex;
      flex-direction: column;
      gap: 0.8rem;
      margin-top: 2rem;
      padding-top: 2rem;
      border-top: 1px solid #ecf0f1;
    }

    .feature-item {
      color: #555;
      font-size: 0.9rem;
      animation: slideRight 0.5s ease-out backwards;
    }

    .feature-item:nth-child(1) {
      animation-delay: 0.7s;
    }

    .feature-item:nth-child(2) {
      animation-delay: 0.8s;
    }

    .feature-item:nth-child(3) {
      animation-delay: 0.9s;
    }

    @keyframes slideRight {
      from {
        opacity: 0;
        transform: translateX(-20px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .footer {
      text-align: center;
      margin-top: 2.5rem;
      color: rgba(255, 255, 255, 0.8);
      font-size: 0.9rem;
      animation: fadeIn 1.2s ease-out 1s backwards;
    }

    .footer p {
      margin: 0;
    }

    @media (max-width: 480px) {
      .login-wrapper {
        max-width: 100%;
      }

      .header h1 {
        font-size: 2rem;
      }

      .login-card {
        padding: 2rem;
      }
    }
  `]
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;
  error: string | null = null;
  showPassword = false;

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  async onLogin() {
    if (this.loginForm.invalid) return;

    this.loading = true;
    this.error = null;

    try {
      const { email, password } = this.loginForm.value;
      await this.authService.login(email, password);

      localStorage.setItem('gl_loggedIn', 'true');
      const expiryTime = new Date();
      expiryTime.setHours(expiryTime.getHours() + 24);
      localStorage.setItem('gl_sessionExpiry', expiryTime.toISOString());

      this.router.navigate(['/dashboard']);
    } catch (err: any) {
      this.error = err.message || 'Login failed. Please try again.';
    } finally {
      this.loading = false;
    }
  }
}
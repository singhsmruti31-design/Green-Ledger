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
  selector: 'app-signup',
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
    <div class="signup-container">
      <div class="background">
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
        <div class="blob blob-3"></div>
      </div>

      <div class="signup-wrapper">
        <div class="header">
          <div class="logo-container">
            <span class="logo-icon">🌿</span>
          </div>
          <h1>GreenLedger</h1>
          <p class="subtitle">Create Your Account</p>
        </div>

        <div class="signup-card">
          <div class="welcome-section">
            <h2>Join Us</h2>
            <p>Start managing your expenses smartly</p>
          </div>

          <form [formGroup]="signupForm" (ngSubmit)="onSignup()">
            <div class="form-group">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Email Address</mat-label>
                <input matInput type="email" formControlName="email" placeholder="name@example.com">
              </mat-form-field>
            </div>

            <div class="form-group">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Password</mat-label>
                <input matInput [type]="showPassword ? 'text' : 'password'" formControlName="password" placeholder="Min 6 characters">
                <button mat-icon-button matSuffix (click)="togglePassword()" type="button" class="toggle-btn">
                  {{ showPassword ? '👁️' : '👁️‍🗨️' }}
                </button>
              </mat-form-field>
            </div>

            <div class="form-group">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Confirm Password</mat-label>
                <input matInput [type]="showPassword ? 'text' : 'password'" formControlName="confirmPassword" placeholder="Re-enter password">
              </mat-form-field>
            </div>

            <div *ngIf="error" class="error-message">
              <span>⚠️ {{ error }}</span>
            </div>

            <button mat-raised-button color="primary" type="submit" class="signup-btn" [disabled]="loading">
              {{ loading ? '⏳ Creating Account...' : '✓ Create Account' }}
            </button>

            <div class="divider">Already have account?</div>

            <button mat-stroked-button type="button" class="login-btn" routerLink="/login">
              🔐 Login here
            </button>
          </form>
        </div>

        <div class="footer">
          <p>Your data is secure with us 🔒</p>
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

    .signup-container {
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

    .signup-wrapper {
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

    .signup-card {
      border-radius: 20px;
      box-shadow: 0 25px 80px rgba(0, 0, 0, 0.25);
      padding: 2.5rem;
      background: white;
      animation: fadeIn 0.8s ease-out 0.2s backwards;
      position: relative;
      overflow: hidden;
    }

    .signup-card::before {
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

    .form-group:nth-child(3) {
      animation-delay: 0.7s;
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
    }

    .signup-btn {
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

    .signup-btn:hover:not(:disabled) {
      transform: translateY(-4px);
      box-shadow: 0 15px 40px rgba(102, 126, 234, 0.5);
    }

    .signup-btn:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .divider {
      text-align: center;
      margin: 2rem 0 1.5rem;
      font-size: 0.85rem;
      color: #bdc3c7;
      font-weight: 600;
    }

    .login-btn {
      height: 48px;
      font-size: 0.95rem;
      font-weight: 600;
      border-radius: 12px;
      border: 2px solid var(--primary) !important;
      color: var(--primary) !important;
      transition: all 0.3s ease;
    }

    .login-btn:hover {
      background: var(--primary) !important;
      color: white !important;
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
    }

    .footer {
      text-align: center;
      margin-top: 2.5rem;
      color: rgba(255, 255, 255, 0.8);
      font-size: 0.9rem;
    }

    .footer p {
      margin: 0;
    }

    @media (max-width: 480px) {
      .signup-wrapper {
        max-width: 100%;
      }

      .header h1 {
        font-size: 2rem;
      }

      .signup-card {
        padding: 2rem;
      }
    }
  `]
})
export class SignupComponent {
  signupForm: FormGroup;
  loading = false;
  error: string | null = null;
  showPassword = false;

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    this.signupForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  passwordMatchValidator(group: FormGroup) {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  async onSignup() {
    if (this.signupForm.invalid) return;

    this.loading = true;
    this.error = null;

    try {
      const { email, password } = this.signupForm.value;
      await this.authService.signup(email, password);

      localStorage.setItem('gl_loggedIn', 'true');
      const expiryTime = new Date();
      expiryTime.setHours(expiryTime.getHours() + 24);
      localStorage.setItem('gl_sessionExpiry', expiryTime.toISOString());

      this.router.navigate(['/dashboard']);
    } catch (err: any) {
      this.error = err.message || 'Signup failed. Please try again.';
    } finally {
      this.loading = false;
    }
  }
}